'use strict';
const { install } = require('./gamemode.js');

function createLab() {
  const actor = { type: 'MpActor', isOnline: true };
  const actorId = 0xff000001;
  const writes = [];
  const props = new Map();
  const sources = new Map();
  const host = {
    makeProperty(key, options) { props.set(key, options); },
    makeEventSource(name, source) { sources.set(name, source); },
    get(id, key) { return id === actorId ? actor[key] : undefined; },
    set(id, key, value) {
      if (id !== actorId || !props.has(key)) throw new Error('Unknown actor or property');
      writes.push({ id, key, value });
      actor[key] = value;
    }
  };
  return { actor, actorId, host, props, sources, writes };
}

module.exports = { createLab };
if (require.main === module) {
  const { actorId, host, writes } = createLab();
  const handle = install(host);
  const outcomes = [handle(actorId), handle(actorId), handle(actorId, 'unexpected')];
  console.log(JSON.stringify({ outcomes, writes }, null, 2));
}
