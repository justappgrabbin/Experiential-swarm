import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {parse} from 'acorn'
import {full} from 'acorn-walk'
const read=f=>fs.readFileSync(f,'utf8')
const lock=JSON.parse(read('schemas/lock.json'))
function verify(file,data){
 assert.equal(createHash('sha256').update(data).digest('hex'),lock[file].sha256,'Changed contract '+file)
}
for(const file in lock)verify(file,fs.readFileSync(file))
const rank=f=>lock[f]?.rank??(f.startsWith('src/')?Number(f.match(/^src\/(\d\d)_/)?.[1])*10:1000)
const protectedNames=new Set(['KW_MASK','kingWenFromMask','maskFromKingWen','compile','xnor','xorFromNand','K4','contacts','schemas','DIMENSIONS','COLORS_SECONDARY','TONES_SECONDARY','RULES','replay','asciiImage'])
function inspect(file,code){
 const pinned=Object.hasOwn(lock,file)
 if(file.endsWith('.html')){
  assert(!/\son\w+\s*=|javascript:/i.test(code),'Inline handler')
  const tags=[...code.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  assert(tags.length && tags.length===(code.match(/<script\b/gi)||[]).length,'Missing external module')
  for(const [,attr,body] of tags){
   const src=attr.match(/\bsrc=["']([^"']+)["']/i)?.[1]
   assert(src && !body.trim() && /\btype=["']module["']/i.test(attr),'Inline script')
   const dest=path.posix.normalize(path.posix.join(path.dirname(file),src))
   assert(/^src\/.*\.m?js$/.test(dest)&&fs.existsSync(dest),'Use src module')
  }
  return
 }
 assert(Number.isFinite(rank(file)) && rank(file)>0,'Numbered source folder required')
 let uses=false
 full(parse(code,{ecmaVersion:'latest',sourceType:'module'}),n=>{
  if(!pinned){
   if(['FunctionDeclaration','ClassDeclaration','VariableDeclarator'].includes(n.type))
    assert(!protectedNames.has(n.id?.name),'Duplicate contract '+n.id?.name)
   if(n.type==='ArrayExpression'&&n.elements.length===64)
    assert(!n.elements.every(e=>Number.isInteger(e?.value)),'Inline lookup array')
   assert(n.type!=='ImportExpression' && !['eval','Function','require'].includes(n.callee?.name),'Dynamic code')
  }
  if(!['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration'].includes(n.type)||!n.source)return
  const name=n.source.value
  if(name.startsWith('node:')&&file.startsWith('tests/'))return
  if(pinned&&['acorn','acorn-walk'].includes(name))return
  assert(name.startsWith('.'),'External import '+name)
  const dest=path.posix.normalize(path.posix.join(path.dirname(file),name))
  assert(dest.startsWith('src/')&&fs.existsSync(dest)&&rank(dest)<rank(file),'Layer violation '+file+' -> '+dest)
  if(!pinned && !file.startsWith('tests/'))assert(!/(black-book-lexicon|bantu-spacetime-rules|vendor_|primitives\.mjs)/.test(dest),'Use reviewed facade')
  uses=true
 })
 if(!file.startsWith('src/'))assert(uses,'Import src')
}
for(const folder of ['src','apps','tests']){
 if(!fs.existsSync(folder))continue
 for(const part of fs.readdirSync(folder,{recursive:true})){
  const f=folder+'/'+part
  assert(!fs.lstatSync(f).isSymbolicLink())
  if(fs.statSync(f).isDirectory())continue
  if(f.startsWith('src/01_core/'))assert(Object.hasOwn(lock,f),'Unpinned foundation')
  if(/\.(m?js|html)$/.test(f))inspect(f,read(f))
  else assert(/\.(json|css|md|png|jpg|webp)$/.test(f),'Unreviewed format '+f)
 }
}
assert.throws(()=>verify('src/01_core/core.mjs','changed'),/Changed contract/)
assert.throws(()=>inspect('apps/bad.html','<script>1<\/script>'),/Inline script/)
assert.throws(()=>inspect('tests/bad.mjs','function compile(){}'),/Duplicate contract/)
assert.throws(()=>inspect('src/02_bad/test.js',"import '../../tests/contracts.mjs'"),/Layer violation/)
console.log('PASS lock, static dependencies, AST checks and four negative controls')
