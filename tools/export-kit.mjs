// Export a reviewable snapshot from a trusted full checkout. No staging, Git
// checkout filters, archive attributes, workspace files or recursive deletion.
import { execFileSync } from 'node:child_process'
import { lstatSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)))
const folders = new Set([
  '08-getting-started', '09-server-development', '10-client-development',
  '11-networking', '12-gameplay-engineering', '13-database', '14-ui-development',
  '15-modding', '16-security', '17-performance', '18-devops', '19-testing',
  '20-architecture', 'packages', 'tools', 'tests', 'templates', 'examples'
])
const documents = new Set(['LICENSE', 'LICENSING.md', 'package.json', 'tsconfig.json'])
const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)))
env.GIT_NO_LAZY_FETCH = '1'

function git(args, input) {
  return execFileSync('git', ['--no-replace-objects', ...args], {
    cwd: root, env, input, maxBuffer: 64 * 1024 * 1024
  })
}

function snapshot(commit) {
  const raw = git(['ls-tree', '-r', '-z', '--full-tree', commit])
  const entries = []
  const names = new Map()
  for (const line of new TextDecoder('utf-8', { fatal: true }).decode(raw).split('\0')) {
    if (!line) continue
    const [mode, type, hash] = line.slice(0, line.indexOf('\t')).split(' ')
    const path = line.slice(line.indexOf('\t') + 1)
    const parts = path.split('/')
    if (!documents.has(path) && !folders.has(parts[0])) continue
    if (type !== 'blob' || !['100644', '100755'].includes(mode)) {
      throw Error('Refusing symlink, submodule or special entry in kit')
    }
    if (folders.has(path)) throw Error('Expected a kit directory')
    // Fail on hidden paths, platform aliases and collisions before creating output.
    let prefix = ''
    for (const part of parts) {
      if (!part || part.startsWith('.') || /[<>:"\\|?*\x00-\x1f]|[. ]$/.test(part) ||
          /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part) ||
          /^(?:node_modules$|0[0-7]-)/i.test(part)) throw Error('Unexpected kit path')
      prefix = prefix ? prefix + '/' + part : part
      const key = prefix.normalize('NFC').toLowerCase()
      if (names.has(key) && names.get(key) !== prefix) throw Error('Ambiguous kit path')
      names.set(key, prefix)
    }
    entries.push({ mode, hash, path })
  }
  for (const required of ['LICENSE', 'LICENSING.md']) {
    if (!entries.some(entry => entry.path === required)) throw Error('Missing ' + required)
  }

  // Read only selected object IDs. Parse the binary payload by byte count.
  const blobs = git(['cat-file', '--batch'], entries.map(entry => entry.hash + '\n').join(''))
  let cursor = 0
  for (const entry of entries) {
    const end = blobs.indexOf(10, cursor)
    if (end < cursor) throw Error('Truncated Git response')
    const [hash, type, size] = blobs.toString('ascii', cursor, end).split(' ')
    if (hash !== entry.hash || type !== 'blob' || !/^\d+$/.test(size)) throw Error('Missing Git blob')
    cursor = end + 1 + Number(size)
    if (blobs[cursor] !== 10) throw Error('Truncated Git blob')
    entry.bytes = blobs.subarray(end + 1, cursor)
    cursor++
  }
  return entries
}

function run() {
  if (process.argv.length !== 3 || !process.argv[2].trim()) {
    throw Error('Usage: node tools/export-kit.mjs ../my-kit')
  }
  const destination = resolve(process.argv[2])
  const parent = dirname(destination)
  if (!lstatSync(parent).isDirectory() || realpathSync(parent) !== parent) {
    throw Error('Use an existing parent directory without symlinks')
  }
  const rel = relative(root, destination)
  if (rel === '..' || (!isAbsolute(rel) && !rel.startsWith('..' + sep))) {
    throw Error('Choose a new directory outside the source checkout')
  }
  const checkout = git(['rev-parse', '--show-toplevel']).toString().trimEnd()
  if (realpathSync(checkout) !== root) throw Error('Run from a standalone checkout')
  const commit = git(['rev-parse', '--verify', 'HEAD^{commit}']).toString().trim()
  const entries = snapshot(commit)
  mkdirSync(destination) // Exclusive creation. Never merge with an existing tree.
  const made = new Set([destination])
  for (const entry of entries) {
    const parts = entry.path.split('/')
    const name = parts.pop()
    let dir = destination
    for (const part of parts) {
      dir = join(dir, part)
      if (!made.has(dir)) {
        mkdirSync(dir)
        made.add(dir)
      }
    }
    writeFileSync(join(dir, name), entry.bytes, {
      flag: 'wx', mode: entry.mode === '100755' ? 0o755 : 0o644
    })
  }
  console.log('Exported ' + entries.length + ' files from ' + commit + ' to ' + destination)
}

try {
  run()
} catch (error) {
  console.error('Export failed:', error.message)
  process.exitCode = 1
}
