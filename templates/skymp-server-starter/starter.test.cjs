'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const { tmpdir } = require('node:os');
const { runInNewContext } = require('node:vm');
const { createLab } = require('./demo.cjs');
const { install } = require('./gamemode.js');
const { inspect } = require('./preflight.cjs');
const settings = require('./server-settings.lab.json');

test('standalone loader, native event, owner-only delivery and client redraw', () => {
  const { host, actor, actorId, props, sources, writes } = createLab();
  // Exercise the actual entry script without a relative require or any game data.
  runInNewContext(readFileSync(join(__dirname, 'gamemode.js'), 'utf8'), {
    module: { exports: {} }, mp: host, console: { log() {} }
  });
  const options = props.get('labWelcome');
  assert.equal(options.isVisibleByOwner, true);
  assert.equal(options.isVisibleByNeighbors, false);
  assert.equal(options.updateNeighbor, '');
  let next, ready = false;
  const lines = [];
  const ctx = {
    sp: {
      once(name, handler) { assert.equal(name, 'update'); next = handler; },
      printConsole(line) { lines.push(line); }
    },
    getMyFormIdInServerFormat() { return ready ? actorId : 0; },
    sendEvent(...args) { assert.equal(host._labWelcome(actorId, ...args), true); },
    state: {}
  };
  // Only run this repository's literal callbacks, never remote or user-provided code.
  runInNewContext(sources.get('_labWelcome'), { ctx });
  next();
  assert.equal(writes.length, 0);
  ready = true;
  next();
  assert.equal(host._labWelcome(actorId), true);
  assert.equal(host._labWelcome(actorId, actorId), false);
  assert.equal(writes.length, 1);
  ctx.value = actor.labWelcome;
  for (let frame = 0; frame < 3; frame++) runInNewContext(options.updateOwner, { ctx });
  assert.deepEqual(lines, ['[lab 1] Welcome to the local workshop.']);
});

test('source gives up after a bounded wait when the player is absent', () => {
  const { host, sources } = createLab();
  install(host);
  let queued, frames = 0;
  const ctx = {
    sp: { once(_, fn) { queued = fn; } },
    getMyFormIdInServerFormat: () => 0,
    sendEvent: () => assert.fail('premature request')
  };
  runInNewContext(sources.get('_labWelcome'), { ctx });
  while (queued && frames < 301) {
    const run = queued;
    queued = undefined;
    run();
    frames++;
  }
  assert.equal(frames, 300);
  assert.equal(queued, undefined);
});

test('invalid IDs, payloads, unrelated objects and disconnected actors are ignored', () => {
  const { host, actor, actorId, writes } = createLab();
  const send = install(host);
  for (const invalid of [0, -1, 0x100000000, 1.2, NaN, null, [], '7']) {
    assert.equal(send(invalid), 'rejected');
  }
  assert.equal(send(actorId, 'my own notice'), 'rejected');
  assert.equal(send(42), 'inactive');
  actor.isOnline = false;
  assert.equal(send(actorId), 'inactive');
  actor.isOnline = true;
  actor.type = 'MpObjectReference';
  assert.equal(send(actorId), 'inactive');
  assert.equal(writes.length, 0);
});

test('validate before registering anything and avoid embedding text in source', () => {
  const { host, props, actorId, actor } = createLab();
  assert.throws(() => install({}), /Missing/);
  for (const invalid of [{ revision: 0 }, { message: '' }, { message: 'two\nlines' }, { message: 'x'.repeat(151) }]) {
    assert.throws(() => install(host, invalid));
  }
  assert.equal(props.size, 0);
  const message = 'Read "Town rules" when ready';
  const send = install(host, { revision: 2, message });
  actor.labWelcome = '[lab 1] Old notice';
  assert.equal(send(actorId), 'written');
  assert.equal(actor.labWelcome, '[lab 2] ' + message);
  assert.ok(!props.get('labWelcome').updateOwner.includes(message));
  assert.equal(send(actorId), 'unchanged');
});

test('foreign state and native failures do not trigger additional writes', () => {
  const { host, actor, actorId, writes } = createLab();
  const handle = install(host);
  for (const foreign of ['[lab unexpected', '[lab 0] Other', '[lab 2]   ', '[lab 3] ' + 'a'.repeat(151)]) {
    actor.labWelcome = foreign;
    assert.equal(handle(actorId), 'conflict');
    assert.equal(actor.labWelcome, foreign);
  }
  actor.labWelcome = { foreign: true };
  assert.equal(handle(actorId), 'conflict');
  actor.labWelcome = null;
  host.set = () => { throw new Error('storage unavailable'); };
  assert.equal(handle(actorId), 'unavailable');
  host.get = () => { throw new Error('actor gone'); };
  assert.equal(handle(actorId), 'unavailable');
  assert.equal(writes.length, 0);
});

test('closed lab profile accepts the local fixture and rejects drift without printing values', t => {
  const dir = mkdtempSync(join(tmpdir(), 'skymp-lab-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'data'));
  mkdirSync(join(dir, 'dist_back'));
  const config = join(dir, 'server-settings.json');
  writeFileSync(config, '{');
  assert.match(inspect(dir)[0], /invalid/);
  writeFileSync(config, JSON.stringify(settings));
  assert.equal(inspect(dir).length, 8);
  for (const file of ['scam_native.node', 'gamemode.js', 'dist_back/skymp5-server.js',
    ...settings.loadOrder.map(name => 'data/' + name)]) {
    writeFileSync(join(dir, file), 'fixture');
  }
  assert.deepEqual(inspect(dir), []);
  writeFileSync(config, JSON.stringify({ ...settings, uiListenHost: '0.0.0.0', extra: 'hidden' }));
  assert.deepEqual(inspect(dir), ['Lab profile mismatch: uiListenHost', 'Unexpected settings outside lab profile']);
});
