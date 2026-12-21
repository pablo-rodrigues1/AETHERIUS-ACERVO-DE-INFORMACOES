# 17 · Measuring latency under load

[English](README.md) · [Português](README.pt-BR.md)

A long database call on a shared thread delays unrelated players. Measure the duration of the write and the time other work spends waiting. Average host CPU alone can hide a saturated thread on a multi-vCPU machine.

## Experiment with a local writer

From the repository root on Node.js 22.14+ with SQLite, run the [benchmark](../examples/storage/bench.js) below. Arguments are number of writes and writes between opportunities for the event loop to handle other work. Each command creates an isolated temporary database, performs one transaction per write and cleans up.

```sh
node examples/storage/bench.js 1000 1000
node examples/storage/bench.js 1000 10
node examples/storage/bench.js 1000 1
```

1. Record Node version, operating system, CPU, volume type, available space and whether the temporary directory is memory-backed. First run each configuration once to warm caches.
2. Alternate their order over at least five measured trials. Keep raw output. Compare median throughput, most delayed loop sample and p95 per-write time across trials. Keep each trial’s p99 separate.
3. `writeMs` uses nearest rank over elapsed time inside `apply`. `writesPerSecond` includes yields. `loopMaxMs` converts nanoseconds to milliseconds from a 5 ms sampling interval, including short idle periods before and after writes. It includes scheduler noise. A value near 5 ms can be the sampling baseline.
4. If shorter batches improve loop delay while reducing throughput, measure queue depth in an isolated staging workload. Yielding between writes cannot interrupt one long write. A bounded worker queue can isolate blocking work when measurements justify it.

This is a closed-loop, single-writer microbenchmark without clients or replication. Its results cannot predict simultaneous player capacity. A temporary RAM volume can give radically different durability and timing from a VPS disk.

## Design a staging run

Define a target before starting. For example, choose a maximum age for pending actions, an acceptable p95 from server receipt to confirmed reply, and zero duplicated commits. Use synthetic events in an isolated harness. Increase offered events per second independently of replies. Hold each step until queues stabilize or a stop condition fires. Record offered, completed, refused and timed-out counts to avoid hiding slow requests.

| Symptom | Measure next | Controlled comparison |
|---|---|---|
| One busy core and growing queue | Handler time by command type | Run pure calculations separately, keeping state writes serialized. |
| Spikes during saves | Commit time, disk latency, lock waits | Change only storage location in a copy. |
| Slow scenes with many observers | Bytes per update, recipients, updates per second | Compare dispersed and co-located users at equal population. |
| Memory grows across reconnects | Live sessions, listeners, queued tasks and heap after cooldown | Repeat connect/disconnect cycles with a fixed population. |

For a rough outbound payload estimate, multiply updates/s × bytes/update × recipients/update. At 20 × 160 × 15 this is 48,000 bytes/s per source before headers, retransmissions and compression. Validate actual interface counters before sizing. Stop on sustained queue growth, integrity failures or resource exhaustion.

[Node performance hooks](https://nodejs.org/download/release/v22.14.0/docs/api/perf_hooks.html) · [Event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Google SRE](https://sre.google/sre-book/monitoring-distributed-systems/)
