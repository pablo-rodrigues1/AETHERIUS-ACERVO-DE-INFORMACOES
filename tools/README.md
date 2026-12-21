# Take the development kit into your own project

[Português](README.pt-BR.md) · [Guides](../08-getting-started/README.md) · [Modules](../packages/README.md) · [Reuse terms](../LICENSING.md)

## Export a clean copy

From the root of a trusted Git checkout with Node.js 22.14+ and Git installed, choose a **new sibling directory**. Check the current commit before exporting.

```sh
git rev-parse HEAD
node tools/export-kit.mjs ../my-kit
cd ../my-kit
npm run verify
node templates/skymp-server-starter/demo.cjs
```

The [exporter](export-kit.mjs) reads committed blobs at HEAD. It takes guides 08–20, software directories, package and compiler manifests and licensing notices. It leaves out server records, staff files, workflows, Git history and local edits. It never contacts the game or creates a remote repository. Open `tools/README.md` inside the result. Review its contents, change names and settings, and keep the license notices.

Use a local parent directory you trust, with no symlinks. Git links, special entries, ambiguous names and a combined Git batch above 64 MiB are rejected. A write failure may leave a partial export. Inspect it and choose a fresh destination. An archive download lacks Git history. To export it again, start from a Git clone.

## Verification

- `npm run verify` runs [the consistency check](check.mjs) and `node --test`. The checker covers file formats, archive metadata, translation partners, package entries and local paths of inline Markdown links outside code and templates. It ignores URL availability, heading fragments and Markdown reference definitions.
- `npm run pack:check` uses [the package checker](check-pack.mjs) to pack each module, compare its file list, install the archives offline in a fresh consumer and import every package. It runs no installation hooks and publishes nothing.
- With TypeScript 5.9.3 available, run `tsc -p tsconfig.json` to check declaration files and the [typed consumer](../tests/consumer.ts). The workflow can fetch the pinned compiler for this step. JavaScript runs directly in Node.
- Native builds, game connectivity and interactions between two real players require the [manual run](../08-getting-started/README.md).

## Run offline examples

`npm run labs -- --list` displays the [catalog](../examples/README.md). Use `npm run labs -- patrol ruins` to select two or `npm run labs` to run them all. The [runner](run-labs.mjs) accepts only listed names. Each exercise runs in a local Node process with a 30-second timeout. Unknown names exit with code 2 before running anything. Execution failures exit with code 1. The HUD uses a DOM test without a browser. See the [additional integration contracts](../tests/world.ts).
