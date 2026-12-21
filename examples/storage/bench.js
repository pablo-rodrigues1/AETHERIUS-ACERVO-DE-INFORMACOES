import { performance, monitorEventLoopDelay } from 'node:perf_hooks';
import { setTimeout as pause, setImmediate as yieldToLoop } from 'node:timers/promises';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { openLedger } from './ledger.js';

const size = Number(process.argv[2] ?? 200);
const batch = Number(process.argv[3] ?? 10);
if (![size, batch].every(x => Number.isSafeInteger(x) && x >= 1 && x <= 10000)) {
  throw new RangeError('Use integer sizes from 1 to 10000');
}
const dir = mkdtempSync(join(tmpdir(), 'ledger-bench-'));
try {
  const db = openLedger(join(dir, 'synthetic.sqlite'));
  const lag = monitorEventLoopDelay({ resolution: 5 });
  try {
    const samples = [];
    lag.enable();
    await pause(30);
    const start = performance.now();
    for (let i = 0; i < size; i++) {
      const time = performance.now();
      db.apply({ owner: 'demo', request: String(i), expected: i, delta: 1 });
      samples.push(performance.now() - time);
      if ((i + 1) % batch === 0) await yieldToLoop();
    }
    const elapsed = performance.now() - start;
    await pause(30);
    lag.disable();
    samples.sort((a, b) => a - b);
    const percentile = p => Number(samples[Math.ceil(p * size) - 1].toFixed(3));
    console.log(JSON.stringify({
      node: process.version, platform: process.platform, size, batch,
      writeMs: { p50: percentile(0.50), p95: percentile(0.95), p99: percentile(0.99) },
      loopMaxMs: Number((lag.max / 1e6).toFixed(3)), writesPerSecond: Math.round(size * 1000 / elapsed),
    }));
  } finally {
    lag.disable();
    db.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
