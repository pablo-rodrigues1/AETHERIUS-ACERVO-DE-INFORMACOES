// SPDX-License-Identifier: MIT
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Exercise the actual controls and message path with a small DOM test double.
// This checks behavior, not CSS layout, native CEF or hardware acceleration.
test('local HUD keeps the last valid state and can start a fresh session', async t => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const ids = new Map([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => [
    id, { dataset: {}, setAttribute() {}, append() {} }
  ]));
  const el = id => ids.get(id);
  const doc = {
    getElementById: el,
    createElementNS: () => ({ setAttribute() {} }),
    documentElement: {}
  };
  const mockGlobals = { document: doc, window: new EventTarget(), navigator: { language: 'en' } };
  for (const [name, value] of Object.entries(mockGlobals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, name, original);
      else delete globalThis[name];
    });
  }
  await import('./app.js');
  assert.equal(el('name').textContent, 'River camp');
  el('duplicate').onclick();
  el('invalid').onclick();
  assert.equal(el('dropped').textContent, 2);
  assert.equal(el('seq').textContent, 1);
  el('lang').onclick();
  for (let i = 0; i < 4; i++) el('next').onclick();
  assert.equal(el('name').textContent, 'Cume');
  assert.equal(el('next').disabled, true);
  el('reset').onclick();
  assert.equal(el('seq').textContent, 1);
  assert.equal(el('dropped').textContent, 0);
  assert.equal(el('next').disabled, false);
});
