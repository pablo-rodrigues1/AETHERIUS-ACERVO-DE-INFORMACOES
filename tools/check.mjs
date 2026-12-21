import { readFileSync, readdirSync, lstatSync } from 'node:fs'
import { relative, resolve, dirname, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../',import.meta.url))
const files = new Set()
const dirs = new Set([''])
const problems = []
let links = 0
function visit(dir='') {
  for (const entry of readdirSync(resolve(root,dir))) {
    if (['.git','node_modules','coverage','.DS_Store'].includes(entry)) continue
    const path = dir ? dir + '/' + entry : entry
    const stat = lstatSync(resolve(root,path))
    if (stat.isDirectory()) { dirs.add(path); visit(path) }
    else if (stat.isFile()) files.add(path)
    else problems.push('Unsupported link or device: ' + path)
  }
}
visit()
const get = path => readFileSync(resolve(root,path),'utf8')
const allowedRoot = new Set(['package.json','tsconfig.json','LICENSE','.editorconfig','.gitignore','.gitattributes'])
const source = new Set(['.js','.mjs','.cjs','.ts','.json','.css','.html','.md'])
for (const path of files) {
  const archive = /^(?:0[0-7]-|_modelos\/)/.test(path)
  const community = /^(?:0[89]-|1\d-|20-|packages\/|templates\/|examples\/|tools\/|tests\/)/.test(path)
  const ext = extname(path)
  const allowed = ext === '.md' || allowedRoot.has(path) ||
    path === '.github/rulesets/proteger-main.json' ||
    (/^\.github\//.test(path) && ['.yml','.yaml'].includes(ext)) ||
    (archive && /\/assets\/[^/]+\.(?:png|svg)$/.test(path)) ||
    (/^(?:packages|templates|examples|tools|tests)\//.test(path) &&
      (source.has(ext) || path.endsWith('/LICENSE')))
  if (!allowed) problems.push('Unexpected format: '+path)
  if (ext === '.json') JSON.parse(get(path))
  if (ext !== '.md' || path.startsWith('_modelos/')) continue
  const md = get(path)
  if (archive && !path.endsWith('/README.md')) {
    const front = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1]
    for (const field of ['titulo','tipo','status','atualizado']) {
      if (!front || !new RegExp('^'+field+':','m').test(front)) problems.push(path+' missing '+field)
    }
  }
  if (community) {
    const peer = path.endsWith('.pt-BR.md') ? path.replace(/\.pt-BR\.md$/,'.md') : path.slice(0,-3)+'.pt-BR.md'
    if (!files.has(peer)) problems.push('Missing translation: '+peer)
  }
  // Inline Markdown links. Source blocks and sample paths inside code spans are not links.
  const prose = md.replace(/^`{3}[^\n]*\n[\s\S]*?^`{3}[^\n]*$/gm,'').replace(/`[^`\n]*`/g,'X')
  for (const match of prose.matchAll(/\]\(([^)\n]+)\)/g)) {
    const raw = match[1].trim().split(/[?#]/)[0]
    if (!raw || /^(?:https?:|mailto:)/i.test(raw)) continue
    const target = relative(root, resolve(root,dirname(path),decodeURIComponent(raw))).replaceAll('\\','/')
    if (!files.has(target) && !dirs.has(target)) problems.push(path+' -> '+raw)
    links++
  }
}
for (const d of [...dirs].filter(p=>/^(?:packages|templates)\/[^/]+$/.test(p))) {
  const pkg = JSON.parse(get(d+'/package.json'))
  if (pkg.license !== 'MIT' || !get(d+'/LICENSE').includes('Permission is hereby granted') ||
      pkg.name !== '@aetherius-labs/'+d.split('/')[1]) problems.push(d+' missing license or wrong name')
  for (const name of ['README.md','README.pt-BR.md', pkg.types, pkg.main, ...pkg.files]) {
    if (!files.has(d+'/'+name.replace(/^\.\//,''))) problems.push(d+' missing '+name)
  }
}
console.log(files.size+' files, '+links+' local Markdown paths, '+problems.length+' problems')
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1 }
