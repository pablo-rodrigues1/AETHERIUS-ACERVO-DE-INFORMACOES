'use strict';

// SkyMP copies the entry point to a temporary file before loading it.
// Keep this script self-contained. Only literal, reviewed code goes to clients.
const request = `
  let attempts = 0;
  const ready = () => {
    if (ctx.getMyFormIdInServerFormat()) ctx.sendEvent();
    else if (++attempts < 300) ctx.sp.once("update", ready);
  };
  ctx.sp.once("update", ready);
`;

const notice = /^\[lab [1-9][0-9]{0,5}\] (?!\s*$)[^\x00-\x1f\x7f]{1,150}$/;
const render = `
  const line = ctx.value;
  if (typeof line === "string" && ${notice}.test(line) &&
      line.length <= 170 && ctx.state.labLastNotice !== line) {
    ctx.sp.printConsole(line);
    ctx.state.labLastNotice = line;
  }
`;

function install(mp, { revision = 1, message = 'Welcome to the local workshop.' } = {}) {
  for (const method of ['get', 'set', 'makeProperty', 'makeEventSource']) {
    if (typeof mp?.[method] !== 'function') throw new TypeError('Missing mp.' + method);
  }
  if (!Number.isSafeInteger(revision) || revision < 1 || revision > 999999) {
    throw new RangeError('revision must be an integer from 1 through 999999');
  }
  if (typeof message !== 'string' || !message.trim() || message.length > 150 ||
      /[\x00-\x1f\x7f]/u.test(message)) {
    throw new TypeError('Expected a single line of 1 to 150 characters');
  }

  const line = '[lab ' + revision + '] ' + message;
  mp.makeProperty('labWelcome', {
    isVisibleByOwner: true, isVisibleByNeighbors: false,
    updateOwner: render, updateNeighbor: ''
  });
  function handle(actorId, ...payload) {
    // SkyMP prepends the actor id. The client supplies no arguments.
    if (payload.length || !Number.isInteger(actorId) || actorId < 1 || actorId > 0xffffffff) {
      return 'rejected';
    }
    try {
      if (mp.get(actorId, 'type') !== 'MpActor' || mp.get(actorId, 'isOnline') !== true) {
        return 'inactive';
      }
      const previous = mp.get(actorId, 'labWelcome');
      if (previous === line) return 'unchanged';
      if (previous != null && (typeof previous !== 'string' || !notice.test(previous))) {
        return 'conflict';
      }
      mp.set(actorId, 'labWelcome', line);
      return 'written';
    } catch {
      // An actor may disappear before a native read. Never retry a failed write blindly.
      return 'unavailable';
    }
  }
  // Native listeners expect a boolean or undefined, never a diagnostic string.
  mp._labWelcome = (actorId, ...payload) => {
    const result = handle(actorId, ...payload);
    return result === 'written' || result === 'unchanged';
  };
  mp.makeEventSource('_labWelcome', request);
  return handle;
}

module.exports = { install };
if (globalThis.mp) {
  install(globalThis.mp);
  console.log('[lab] labWelcome registered');
}
