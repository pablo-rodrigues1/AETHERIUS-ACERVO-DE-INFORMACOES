'use strict';

const { readFileSync, statSync } = require('node:fs');
const { join } = require('node:path');
const { isDeepStrictEqual } = require('node:util');
const expected = require('./server-settings.lab.json');

// Compare against a closed lab profile. Never follow paths supplied by a config.
function inspect(dir) {
  const errors = [];
  let settings;
  try {
    settings = JSON.parse(readFileSync(join(dir, 'server-settings.json'), 'utf8'));
  } catch {
    return ['Missing or invalid server-settings.json (UTF-8, no BOM)'];
  }
  if (!settings || typeof settings !== 'object' || Array.isArray(settings)) {
    return ['Expected a JSON object'];
  }

  for (const [key, value] of Object.entries(expected)) {
    if (!isDeepStrictEqual(settings[key], value)) errors.push('Lab profile mismatch: ' + key);
  }
  if (Object.keys(settings).some(k => !Object.hasOwn(expected, k))) {
    errors.push('Unexpected settings outside lab profile');
  }

  const files = ['scam_native.node', 'dist_back/skymp5-server.js', 'gamemode.js',
    ...expected.loadOrder.map(name => 'data/' + name)];
  for (const file of files) {
    try {
      const stat = statSync(join(dir, file));
      if (!stat.isFile() || !stat.size) errors.push('Not a nonempty file: ' + file);
    } catch {
      errors.push('Unavailable: ' + file);
    }
  }
  return errors;
}

module.exports = { inspect };
if (require.main === module) {
  const dir = process.argv[2];
  const errors = dir ? inspect(dir) : ['Usage: node preflight.cjs <server-directory>'];
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Lab profile and files OK. Native startup and gameplay still require manual checks.');
  }
}
