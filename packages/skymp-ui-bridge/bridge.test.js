// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import { createChannel, MAX_UNITS, EVENT_NAME, browserScript } from './index.js';

const channel = () => createChannel('road.view', n => Number.isInteger(n) && n >= 0 && n <= 4);
const pack = delta => JSON.stringify({ v: 1, channel: 'road.view', seq: 1, data: 3, ...delta });

test('gap-tolerant snapshots maintain isolated receive cursors', () => {
  const a = channel();
  const b = channel();
  assert.deepEqual(a.receive(a.encode(2, 1)), { ok: true, seq: 2, data: 1 });
  assert.equal(a.receive(a.encode(5, 0)).seq, 5);
  assert.deepEqual(a.receive(pack({ seq: 5 })), { ok: false, reason: 'stale' });
  assert.equal(a.receive(pack()).reason, 'stale');
  assert.ok(b.receive(pack()).ok);
});

test('invalid snapshots never advance a cursor', () => {
  const c = channel();
  for (const [wire, reason] of [
    [null, 'type'], [{}, 'type'], ['[', 'json'], ['null', 'shape'], ['[0,1,2,3]', 'shape'],
    ['x'.repeat(MAX_UNITS + 1), 'size'], [pack({ channel: 'other' }), 'channel'],
    [pack({ extra: 42 }), 'shape'], [pack({ seq: 0 }), 'shape'], [pack({ seq: 1.5 }), 'shape'],
    [pack({ v: 2 }), 'version'], [pack({ seq: 20, data: 5 }), 'payload'],
    [pack({ seq: Number.MAX_SAFE_INTEGER + 1 }), 'shape']
  ]) assert.deepEqual(c.receive(wire), { ok: false, reason });
  assert.ok(c.receive(pack()).ok);
});

test('literal true required and exceptions from malformed input are contained', () => {
  for (const guard of [() => 1, () => { throw new Error('bad field'); }]) {
    const c = createChannel('road.view', guard);
    assert.equal(c.receive(pack()).reason, 'payload');
    assert.throws(() => c.encode(2, 2), TypeError);
  }
});

test('bad configuration, sequences, non-JSON input and oversized text fail locally', () => {
  assert.throws(() => createChannel('bad name', () => true), TypeError);
  assert.throws(() => createChannel('valid', null), TypeError);
  assert.throws(() => channel().encode(-1, 1), RangeError);
  assert.throws(() => channel().encode(2, 5), TypeError);
  const raw = createChannel('raw', () => true);
  const cyclic = {}; cyclic.self = cyclic;
  for (const x of [cyclic, new Map(), 1n, Infinity, NaN, undefined, { fn() {} }]) {
    assert.throws(() => raw.encode(1, x), TypeError);
  }
  const full = 'a'.repeat(MAX_UNITS - raw.encode(1, '').length);
  assert.ok(raw.receive(raw.encode(1, full)).ok);
  assert.throws(() => raw.encode(1, full + 'a'), RangeError);
  assert.throws(() => browserScript(undefined), TypeError);
  assert.throws(() => browserScript('a'.repeat(MAX_UNITS + 1)), RangeError);
});

test('fixed event name and a single quoted JS string literal round-trip punctuation', () => {
  const text = '🍃 "\\é\n\u2028\u2029<>&';
  const c = createChannel('notes', value => typeof value === 'string');
  const script = browserScript(c.encode(1, text));
  const prefix = 'window.dispatchEvent(new CustomEvent("' + EVENT_NAME + '",{detail:';
  assert.ok(script.startsWith(prefix) && script.endsWith('}));'));
  assert.doesNotMatch(script, /[<>&\u2028\u2029]/);
  assert.equal(c.receive(JSON.parse(script.slice(prefix.length, -4))).data, text);
});

test('wire number overflow is rejected even with a permissive guard', () => {
  const c = createChannel('road.view', n => typeof n === 'number');
  assert.equal(c.receive(pack().replace('"data":3', '"data":1e309')).reason, 'json');
  assert.equal(c.receive(pack()).ok, true);
});
