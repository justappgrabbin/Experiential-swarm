import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as K from '../src/01_core/native/klein4.js'
import * as W from '../src/01_core/native/kingwen.js'
import {describe,changeLine} from '../src/01_core/native/hexagram.js'
import {schemas,parse,serialize,mask,compile,record,replay,op} from '../src/01_core/core.mjs'
import {P,call,check,reducibility,UNRESOLVED_MUSIC} from '../src/01_core/primitives.mjs'
import {term,requireRule} from '../src/01_core/policy.mjs'
import {RULES} from '../src/01_core/bantu-spacetime-rules.js'
import {asciiImage,pictureTargets} from '../src/01_core/sobel.js'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
assert.deepEqual(schemas,read('schemas/fields.json'))
for(const [id,keys] of Object.entries(schemas)){
 const parts=keys.split(' ').map(()=>'?')
 for(const v of ['?', '','01','64']){
   parts[keys.split(' ').indexOf('gate')]=v
   const raw=parts.join('.'),a=parse(id,raw)
   assert.equal(serialize(a),raw)
   assert.equal(a.fields.gate, v==='?'||!v ? null : +v)
 }
 assert.throws(()=>parse(id,parts.join('.')+'.'))
 for(const [field,value] of Object.entries({gate:65,base:6,minute:60,line:0,degree:30,tone:7,color:7,second:60,arcSecond:100})){
   const i=keys.split(' ').indexOf(field)
   if(i>=0)assert.throws(()=>parse(id,parts.with(i,value).join('.')))
 }
}
assert.throws(()=>parse('unknown',''))
for(const x of [-1,64,1.5,'3'])assert.throws(()=>mask(x))
assert.deepEqual(RULES.filter(x=>x.status==='OPEN').map(x=>x.id),['template','hierarchy','locatives','boundaries'])
for(const r of RULES)if(r.status!=='PASSED')assert.throws(()=>requireRule(r.id))
assert.equal(requireRule('concord').status,'PASSED')
assert.equal(term('DIMENSIONS','Space','glyph'),null)
assert.equal(term('DIMENSIONS','missing'),null)
assert.throws(()=>term('TONES_SECONDARY'))
assert.ok(UNRESOLVED_MUSIC[0].startsWith('M.DependencyParser'))
assert.throws(()=>call('M.DependencyParser',[]))
assert.deepEqual(K.k4table(),K.PRINTED_TABLE3)
assert.deepEqual(Array.from({length:16},(_,i)=>i).filter(K.invertible),[6,9])
assert.equal(new Set(W.KW_MASK).size,64)
const req={...read('tests/example.json'),mode:'ring'},tool=compile(req)
assert.equal(tool.log.consensusAt,3)
assert.equal(tool.log.messages,70)
assert.equal(compile({...req,mode:'isolated'}).status,'incomplete')
assert.equal(compile({...req,pairs:[[0,2]]}).status,'ambiguous')
assert.throws(()=>compile({...req,pairs:[[1,2],[1,3]]}))
assert.equal(compile({...req,raw:req.raw.replace('.3.','.?.')}).status,'unresolved')
for(let m=0;m<64;m++){
 const d=describe(m),a=K.toBits(m,6)
 assert.equal(W.maskFromKingWen(d.kingWen),m)
 assert.deepEqual(d.lines,a.toReversed())
 for(let l=1;l<=6;l++)assert.equal(changeLine(m,l),m^(1<<(l-1)))
 for(let n=0;n<64;n++){
  const b=K.toBits(n,6)
  for(const name of ['AND','OR','XOR','XNOR','NAND','NOR'])assert.equal(op(name,m,n),K.fromBits(K.gate(name)(a,b)))
  assert.deepEqual(K.xorFromNand(a,b),K.xor(a,b))
  assert.deepEqual(K.xnorFromNand(a,b),K.xnor(a,b))
  assert.equal(call('ATO',[K.str(a),K.str(b)]),K.str(K.xnor(a,b)))
  for(const op of ['xor','xnor'])assert.deepEqual(K.analogy(a,b,a,op),b)
 }
 const out=tool.run(m).output
 assert.equal(out,parseInt([4,3,2,3,2,1].map(i=>K.str(a)[i]).join(""),2)^4)
 assert.equal(out,compile({...req,mode:undefined}).run(m).output)
}
for(const [x,y] of req.pairs)assert.equal(tool.run(x).output,y)
const event=read('evidence/replay.json')
assert.deepEqual(record(req,13),replay(event))
assert.equal(event.result.output,26)
event.result.output=27
assert.throws(()=>replay(event))
const image=asciiImage([0,1,0,1],2,2)
assert.deepEqual(image.layers.map(l=>l[0]),[1,1,1,1,1])
assert.deepEqual(image.layers.map(l=>l[1]),[1,0,0,0,0])
assert.equal(image.edges[0],4)
assert.equal(pictureTargets(image,[{id:1,address:{dimension:'Movement'}}]).size,1)
const checks=await check()
assert.equal(checks.length,46)
assert.deepEqual(checks.filter(c=>!c.ok),[])
const reductions=reducibility()
assert.equal(reductions.length,44)
assert.deepEqual(reductions,read('evidence/reductions.json'))
console.log('PASS 3 schemas, OPEN fences, K4, 16 functions, 24576 binary cases on 4096 operand pairs, 64/64 masks and ring vs local outputs, replay + tamper, Sobel, '+P.size+' probesets, '+reductions.length+' reduction records')
