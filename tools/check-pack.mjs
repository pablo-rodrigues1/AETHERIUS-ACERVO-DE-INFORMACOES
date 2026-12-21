import { readdirSync, mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
const root = fileURLToPath(new URL('../',import.meta.url))
const temp = mkdtempSync(join(tmpdir(),'skymp-pack-'))
const npm = process.env.npm_execpath
if (!npm) throw Error('Use npm run pack:check from the repository root')
function run(cwd, args) {
  return execFileSync(process.execPath, [npm, ...args, '--offline','--ignore-scripts','--no-audit','--no-fund'],
    {cwd,encoding:'utf8',stdio:['ignore','pipe','inherit']})
}
try {
  const archives = [], names = []
  for (const base of ['packages','templates']) {
    for (const child of readdirSync(join(root,base)).filter(x=>x.startsWith('skymp-')).sort()) {
      const dir = resolve(root,base,child)
      const pkg = JSON.parse(readFileSync(join(dir,'package.json'),'utf8'))
      const [report] = JSON.parse(run(dir,['pack','--json','--pack-destination',temp]))
      const entries = report.files.map(x => x.path).sort()
      const expected = new Set(['README.md','LICENSE','package.json', ...pkg.files.map(f=>f.replace(/^\.\//,''))])
      assert.deepEqual(entries,[...expected].sort(),pkg.name)
      archives.push(join(temp,report.filename))
      names.push(pkg.name)
    }
  }
  assert.ok(names.length)
  run(temp, ['install','--prefix',temp,'--no-save','--package-lock=false',...archives])
  // Resolve by module name from an isolated consumer. A relative import could hide missing files.
  for (const name of names) {
    const script = 'const m = await import('+JSON.stringify(name)+'); if (!Object.keys(m).length) throw Error("empty module")'
    execFileSync(process.execPath,['--input-type=module','--eval',script], {cwd:temp})
    console.log('import OK', name)
  }
} finally {
  rmSync(temp,{ recursive:true, force:true })
}
