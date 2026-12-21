import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync,
  rmSync, symlinkSync, writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

function fixture(t) {
  const temp = mkdtempSync(join(realpathSync(tmpdir()), 'kit-export-'))
  t.after(() => rmSync(temp, { force: true, recursive: true }))
  const repo = join(temp, 'source')
  const out = join(temp, 'output')
  mkdirSync(repo)
  const put = (path, data) => {
    const file = join(repo, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, data)
  }
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)))
  env.GIT_CONFIG_NOSYSTEM = '1'
  env.GIT_CONFIG_GLOBAL = join(temp, 'empty-config')
  writeFileSync(env.GIT_CONFIG_GLOBAL, '')
  const git = (...args) => execFileSync('git', [
    '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
    '-c', 'core.autocrlf=false', ...args
  ], { cwd: repo, env, encoding: 'utf8' }).trim()
  git('init', '-q')
  for (const path of [
    'LICENSE', 'LICENSING.md', 'package.json', 'tsconfig.json', '08-getting-started/README.md',
    '20-architecture/operations.md', 'templates/demo/index.js', 'tests/probe.test.js',
    'examples/demo.js', 'tools/README.md', 'tools/README.pt-BR.md', 'packages/demo/index.js',
    'README.md', 'INDICE.md', '00-guia/a.md', '04-historico/a.md', '07-guia-da-staff/a.md',
    '.github/workflows/demo.yml', '08-other/a.md', 'packages-other/data.txt'
  ]) put(path, path)
  copyFileSync(new URL('../tools/export-kit.mjs', import.meta.url), join(repo, 'tools/export-kit.mjs'))
  put('examples/with space.js', Buffer.from([65, 10, 0, 255, 13]))
  git('add', '.')
  git('commit', '-qm', 'fixture')
  const run = (target = out) => spawnSync(process.execPath, ['tools/export-kit.mjs', target], {
    cwd: repo, env, encoding: 'utf8'
  })
  return { git, run, put, repo, out, temp }
}

test('exports a pinned HEAD and leaves staged, dirty, untracked and staff data behind', t => {
  const { git, run, put, out } = fixture(t)
  put('packages/demo/index.js', 'staged')
  put('tools/local.js', 'index only')
  git('add', '.')
  put('packages/demo/index.js', 'modified')
  put('examples/debug.js', 'untracked')
  const result = run('../output')
  assert.equal(result.status, 0, result.stderr)
  assert.ok(result.stdout.includes(git('rev-parse', 'HEAD')))
  assert.deepEqual(readdirSync(out).sort(), [
    '08-getting-started', '20-architecture', 'LICENSE', 'LICENSING.md', 'examples', 'package.json',
    'packages', 'templates', 'tests', 'tools', 'tsconfig.json'
  ].sort())
  assert.equal(readFileSync(join(out, 'packages/demo/index.js'), 'utf8'), 'packages/demo/index.js')
  assert.deepEqual(readFileSync(join(out, 'examples/with space.js')), Buffer.from([65, 10, 0, 255, 13]))
  assert.equal(existsSync(join(out, 'tools/local.js')), false)
  assert.equal(existsSync(join(out, 'examples/debug.js')), false)
})

test('a tracked symbolic link aborts before creating the target, even on Windows', t => {
  const { git, run, out } = fixture(t)
  const blob = git('rev-parse', 'HEAD:LICENSE')
  git('update-index', '--add', '--cacheinfo', '120000,' + blob + ',tools/linked')
  git('commit', '-qm', 'link fixture')
  const result = run()
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /symlink/)
  assert.equal(existsSync(out), false)
})

test('an existing directory and its contents are never overwritten', t => {
  const { run, out, repo } = fixture(t)
  mkdirSync(out)
  assert.notEqual(run().status, 0)
  writeFileSync(join(out, 'LICENSE'), 'keep')
  assert.notEqual(run().status, 0)
  assert.deepEqual(readdirSync(out), ['LICENSE'])
  assert.equal(readFileSync(join(out, 'LICENSE'), 'utf8'), 'keep')
  assert.notEqual(run(join(repo, 'inside')).status, 0)
  assert.equal(existsSync(join(repo, 'inside')), false)
})

test('a linked destination or parent cannot redirect output', t => {
  const { run, temp, out } = fixture(t)
  const actual = join(temp, 'actual')
  mkdirSync(actual)
  symlinkSync(actual, out, process.platform === 'win32' ? 'junction' : 'dir')
  assert.notEqual(run().status, 0)
  assert.notEqual(run(join(out, 'child')).status, 0)
  assert.deepEqual(readdirSync(actual), [])
})
