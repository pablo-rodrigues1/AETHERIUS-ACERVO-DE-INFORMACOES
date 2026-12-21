import assert from 'node:assert/strict'
import test from 'node:test'
import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const run = (...args) => spawnSync(process.execPath,[
  fileURLToPath(new URL('../tools/run-labs.mjs',import.meta.url)), ...args
],{ cwd:new URL('../tools/',import.meta.url), encoding:'utf8',timeout:60000 })
test('lab menu covers the full catalog and runs every exercise from another directory',()=>{
  const menu=run('--list')
  assert.equal(menu.status,0,menu.stderr)
  const dirs=readdirSync(new URL('../examples/',import.meta.url),{withFileTypes:true})
    .filter(f=>f.isDirectory()).map(f=>f.name)
  const names=menu.stdout.trim().split('\n').map(line=>line.split(' ')[0])
  assert.deepEqual([...names].sort(),[...dirs,'welcome','patrol'].sort())
  const labs=run()
  assert.equal(labs.status,0,labs.stderr)
  assert.deepEqual([...labs.stdout.matchAll(/^\[([a-z-]+)\]$/gm)].map(m=>m[1]),names)
  assert.match(labs.stdout,/"pending":0/)
  assert.match(labs.stdout,/"letters":1/)
})
test('invalid selections run nothing, while duplicates launch only once',()=>{
  const bad=run('patrol','../examples/operations/index.js')
  assert.equal(bad.status,2)
  assert.equal(bad.stdout,'')
  const two=run('harbor','patrol','harbor')
  assert.equal(two.status,0,two.stderr)
  assert.deepEqual([...two.stdout.matchAll(/^\[([a-z-]+)\]$/gm)].map(m=>m[1]),['harbor','patrol'])
})
