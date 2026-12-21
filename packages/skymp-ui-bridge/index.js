// SPDX-License-Identifier: MIT
export const EVENT_NAME = 'skymp-lab:snapshot';
export const MAX_UNITS = 8192;

const reject = reason => ({ ok: false, reason });
const isSequence = n => Number.isSafeInteger(n) && n > 0;

function jsonValue(_, value) {
  if (value === null || ['string', 'boolean'].includes(typeof value)) return value;
  if (Number.isFinite(value) || Array.isArray(value)) return value;
  if (typeof value === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    return value;
  }
  throw new TypeError('Use JSON values and finite numbers');
}

/** One receiving cursor per channel, direction and session. Send full snapshots. */
export function createChannel(channel, guard) {
  if (typeof channel !== 'string' || !/^[a-z][a-z0-9.-]{0,47}$/.test(channel)) {
    throw new TypeError('Invalid channel name');
  }
  if (typeof guard !== 'function') throw new TypeError('Expected a payload guard');
  let last = 0;

  function valid(data) {
    try { return guard(data) === true; } catch { return false; }
  }

  function encode(seq, data) {
    if (!isSequence(seq)) throw new RangeError('Expected a positive safe integer');
    const wire = JSON.stringify({ v: 1, channel, seq, data }, jsonValue);
    if (wire.length > MAX_UNITS) throw new RangeError('Snapshot exceeds the wire limit');
    // Check the actual JSON representation, including any toJSON conversions.
    if (!valid(JSON.parse(wire).data)) throw new TypeError('Invalid snapshot');
    return wire;
  }

  function receive(wire) {
    if (typeof wire !== 'string') return reject('type');
    if (wire.length > MAX_UNITS) return reject('size');
    let frame;
    try { frame = JSON.parse(wire, jsonValue); } catch { return reject('json'); }
    if (frame === null || typeof frame !== 'object' || Array.isArray(frame) ||
        Object.keys(frame).length !== 4 || !['v', 'channel', 'seq', 'data'].every(k => Object.prototype.hasOwnProperty.call(frame, k)) ||
        !isSequence(frame.seq)) return reject('shape');
    if (frame.v !== 1) return reject('version');
    if (frame.channel !== channel) return reject('channel');
    if (frame.seq <= last) return reject('stale');
    if (!valid(frame.data)) return reject('payload');
    last = frame.seq;
    return { ok: true, seq: last, data: frame.data };
  }

  return { encode, receive };
}

/** Use with browser.executeJavaScript only on a trusted, local overlay. */
export function browserScript(wire) {
  if (typeof wire !== 'string') throw new TypeError('Expected a string');
  if (wire.length > MAX_UNITS) throw new RangeError('Snapshot exceeds the wire limit');
  const literal = JSON.stringify(wire).replace(/[<>&\u2028\u2029]/g,
    char => '\\u' + char.charCodeAt(0).toString(16).padStart(4, '0'));
  return 'window.dispatchEvent(new CustomEvent("' + EVENT_NAME + '",{detail:' + literal + '}));';
}
