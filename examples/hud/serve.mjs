// SPDX-License-Identifier: MIT
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ['/examples/hud/', ['index.html', 'text/html']],
  ['/examples/hud/map.css', ['map.css', 'text/css']],
  ['/examples/hud/app.js', ['app.js', 'text/javascript']],
  ['/packages/skymp-ui-bridge/index.js', ['../../packages/skymp-ui-bridge/index.js', 'text/javascript']]
]);
const server = createServer(async (req, res) => {
  const asset = assets.get(req.url);
  if (req.method !== 'GET' || !asset) {
    res.writeHead(404).end();
    return;
  }
  try {
    const data = await readFile(new URL(asset[0], import.meta.url));
    res.writeHead(200, {
      'Content-Type': asset[1] + '; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "frame-ancestors 'none'"
    }).end(data);
  } catch {
    res.writeHead(500).end('Missing demo asset');
  }
});
server.listen(7865, '127.0.0.1', () => console.log('http://127.0.0.1:7865/examples/hud/'));
