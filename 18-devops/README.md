# 18 · Releasing and recovering a server

[English](README.md) · [Português](README.pt-BR.md)

Treat the server binary, game mode, compatible client, mod order, configuration schema and data migration as one tested release. This procedure covers a generic operator-managed environment. Check the [installation guide](../08-getting-started/README.md) for supported upstream artifacts. Run the Node.js exercises independently of any embedded runtime.

## Build a release record

Use the same immutable artifact for staging and production. Keep a versioned manifest alongside it. The entries below describe the local exercise only. Replace every example value before approval and record the actual build identifier and digest for each file.

```json
{
  "release": "storage-drill-1",
  "entry": "examples/storage/demo.js",
  "inputs": ["examples/storage/ledger.js"],
  "schema": { "from": [0, 1], "to": 1 },
  "smoke": "node examples/storage/demo.js"
}
```

From the root on Linux, compare each digest with a trusted build record.

```sh
sha256sum examples/storage/demo.js examples/storage/ledger.js
```

On Windows use PowerShell. Letter case does not change the hexadecimal value. A matching checksum alone does not establish who produced the release.

```powershell
Get-FileHash -Algorithm SHA256 -Path examples/storage/demo.js,examples/storage/ledger.js
```

## Rollout checklist

1. In CI, use a supported Node.js build, run the repository checks and package reviewed files only. Keep release credentials out of pull request jobs. Record the tested OS, runtime, mod order, binary versions and dependency locks.
2. Stage executable files in a new versioned directory. Keep data, secrets, logs and backups outside it. Pin the working directory, absolute entry path and service account in the host supervisor. Confirm file name case on Linux and quote paths with spaces on Windows. Verify service permissions under the actual service identity.
3. Start an isolated instance with synthetic identities and a separate state directory. Check process liveness, dependency readiness, schema compatibility, first connection and persistence after restart. Distinguish a running process from one ready to accept commands.
4. During the announced window, stop admitting work, drain pending operations and take a verified recovery copy. Stop the old writer before enabling the new writer. Apply migrations once. Start the candidate with restricted admission and run the checks again.
5. Reopen gradually. Follow rejection rates, command latency, queue age, disk space and reconnects against the [baseline](../17-performance/README.md). On a failed invariant or incompatible client, close admission and record the last confirmed revision.

For compatible containerized services, use a named volume for mutable data, explicit health checks and readiness dependencies. Keep backups outside the volume and deployment host. A stopped container does not prove the data can be restored. Validate native binaries on the intended OS and architecture before choosing a container image.

## Restore drill and rollback decision

```sh
node examples/storage/demo.js
node --test examples/storage/storage.test.js
```

The drill restores total 7 while the original progressed to 5. The two-unit change demonstrates the exposure between backup and interruption. Choose an acceptable maximum lost interval (RPO) and a target service recovery time (RTO). Record backup age at interruption, elapsed time until verified reads and writes, and any missing operations. Check both objectives after a timed rehearsal.

When the old executable still supports the new schema, roll back code while retaining the latest compatible state. Otherwise preserve the current files, restore a verified copy into a fresh directory, reconcile later writes, then switch the stopped service to that directory. Never run both writers against the same recovery copy. Check [database integrity](../13-database/README.md), permissions and a reconnect before reopening.

[Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash) · [Docker volumes](https://docs.docker.com/engine/storage/volumes/) · [Compose readiness](https://docs.docker.com/compose/how-tos/startup-order/) · [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use) · [SQLite snapshots](https://sqlite.org/lang_vacuum.html)
