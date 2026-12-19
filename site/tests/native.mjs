import assert from 'node:assert/strict'
import * as C from '../calculator.js'
import {material,Stage,reverseShape,remember} from '../realization.js'
import {start,DEFAULT_CONFIG,next,dimensionOf} from '../transition.js'
import {addressOf} from '../address.js'
import {LivingSwarm} from '../living.js'
import {install} from '../native-panel.js'
import fs from 'node:fs'
const M=C.maya
for(let i=0;i<64;i++){
 assert.equal(C.join(...C.pair(i)),i);assert.equal(C.join(...C.mixed(i)),i)
 assert.equal(C.mask(C.gate(i)),i)
 for(let j=0;j<64;j++){assert.equal(C.klein(i,j,33),i^j^33);assert.equal(C.changed(i,j).length,(i^j).toString(2).split('1').length-1)}
}
assert.equal(C.boolean.BINARY_BOOLEAN_FUNCTIONS.length,16)
for(let depth of [6,12,80]){
 const v=Array.from({length:depth},(_,i)=>63-i%64),p=C.pack(v)
 v.forEach((x,i)=>assert.equal(C.resolve(p,i),x))
}
assert.equal(C.pack(Array(6).fill(63)).bits,68719476735n)
assert.throws(()=>C.resolve({bits:2**55,depth:12},0))
console.log('PASS registers, 4096 Klein pairs, depth 6/12/80')
const pairs=new Set
for(let i=0;i<260;i++){
 pairs.add(String(M.cycle(i)))
 for(let j=0;j<260;j++)assert.equal(M.jump(M.cycle(i),M.cycle(j)),(260+j-i)%260)
}
assert.equal(pairs.size,260)
for(let tun of [true,false])for(let n=0;n<1000;n++){
 const a=M.places(n,tun),b=M.places(389,tun),c=M.add(a,b,tun)
 assert.equal(M.total(c,tun),BigInt(n+389));assert.deepEqual(M.subtract(c,b,tun),a)
}
assert.deepEqual(M.longCount(360),[1,0,0]);assert.deepEqual(M.longCount(1872000),[13,0,0,0,0])
assert.equal(M.venus(236+90+250+8).completed,1n)
assert.equal(M.total(M.settle(M.places(5),0,'marks')),0n)
assert.equal(M.total(M.settle(M.places(5),0,'bars')),4n)
assert.equal(M.total(M.settle(M.places(19),1+1,'bars')),20n)
console.log('PASS CRT 67600 jumps and 2000 place arithmetic round trips')
let a=C.unit('A','Sun',10.1),b=C.unit('B','Moon',0),dial=C.plan(a).survivors[0]
const peer=C.unit('witness','Moon',0,1,{gate:dial.gate})
const contact={direct:true,peer:peer.witness(),offer:C.kinds,accept:C.kinds}
for(const bad of [{accept:[]},{offer:[]},{direct:false},{requires:['absent']}]){
 assert(C.encounter(a,[{...contact,...bad}]).unresolved);assert.equal(M.total(a.count),0n)
}
assert(C.encounter(a,[contact,{...contact,peer:{...contact.peer,owner:'another',ref:'another/0'}}]).unresolved)
const r=C.plan(a,{...contact,self:a.witness()})
assert.deepEqual(r,C.plan(a,{...contact,self:a.witness()}))
assert.equal(C.plan(a,{...contact,self:a.witness()},{rule:'delta'}).fired,'hold')
assert.equal(C.encounter(a,[contact]).after.gate,dial.gate)
assert.throws(()=>a.complete(r))
assert.equal(a.channel(1).dependencies.length,2)
const twin=C.unit('branch','Sun',10.1)
C.encounter(twin,[contact])
assert.equal(twin.occupied.address,a.occupied.address);assert.notEqual(twin.occupied.ref,a.occupied.ref)
for(let i=0;i<65;i++){
 const candidates=C.plan(a).survivors;if(!candidates.length)break
 const {gate,kind}=candidates[0]
 C.encounter(a,[{...contact,peer:C.unit('p'+i,'Moon',0,1,{gate}).witness(),offer:[kind]}])
}
const saved=C.PathMemory.restore(a.save())
assert.deepEqual([...saved.trace()],[...a.trace()])
assert.equal([...saved.trace()].at(-1).before.ref,a.zero.ref)
assert.equal(M.total(saved.count),BigInt(saved.events.length))
assert.throws(()=>saved.seek(1000))
console.log('PASS binding, ambiguity, provenance, persistence, reverse',saved.events.length)
const g=new C.MapReader('reader').read('red red\nred flows')
const seen=new Set(g.nodes.keys()),ids=g.index.get('red')
assert.equal(ids.length,3);assert.equal(g.walk(ids[0],['REPEATS','REPEATS'],seen)[0][2],ids[2])
assert.equal(g.view(ids[0],new Set()).access,'unknown')
assert.equal(g.view(ids[0],new Set([ids[0]]),new Set([ids[1]])).context[0].access,'reported')
assert(!g.walk(ids[0],['NEXT'],seen).some(p=>p.at(-1)===ids[2]))
assert.equal(g.walk(ids[1],['INSIDE','INSIDE'],seen)[0].at(-1),'document')
assert.equal(g.walk(ids[1],['LEADS TO'],seen).length,0)
const s=start('Sun',10.1).state
for(const d of C.reading)for(const other of C.reading)assert.equal(C.project(s,[d,other],[1,2]).length,2)
assert.equal(C.parseAddress(C.formatAddress(s)).gate,s.gate)
assert.deepEqual(C.birth,['Being','Movement','Space','Design','Evolution'])
console.log('PASS traversal and 25 dimensional paths')
const p=material(s),q=material({...s,gate:C.gate(C.mask(s.gate)^1)},[1,1,1],p)
assert.equal(p.vertices.filter((v,i)=>q.vertices[i]===v).length,5)
assert.equal(reverseShape(p.vertices,[s,{...s,tone:1},q.state]).length,2)
for(const law of ['elastic','rigid','articulated','branching']){
 const replay=async()=>{const stage=new Stage(p,law);stage.change(q);stage.seek(.08);return stage.form.mech.w.hash()}
 assert.equal(await replay(),await replay())
}
const storage=new Map
globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)}
remember([p,q]);const revisit=remember([p,q]);assert(revisit.known);assert.equal(revisit.lineChanges,0)
console.log('PASS geometry, ambiguous reverse, Kin replay and immediate revisit',revisit)
const lons=JSON.parse(fs.readFileSync(new URL('../check_chart.json',import.meta.url))).lons
const S=new LivingSwarm()
lons.forEach((l,i)=>S.add(addressOf(i,l,100),'person',i*.002,.5))
S.link(.12)
globalThis.window=globalThis;globalThis.requestAnimationFrame=()=>{}
const els={}
globalThis.document={getElementById:id=>els[id]??={options:[],value:id==='choice'?'channel':'bars',getContext:()=>({})}}
const runtime=install(S,new URLSearchParams())
let hits=0
for(let i=0;i<10;i++){hits+=runtime.advance();S.link(.12)}
console.log('LivingSwarm chart, 10 forced proximity rounds',hits,'completed')
assert(hits>0);assert.equal(hits,[...runtime.mem.values()].reduce((n,m)=>n+m.events.length,0))
assert.deepEqual(M.longCount(2776),[7,12,16])
assert.deepEqual(M.longCount(11960),[1,13,4,0])
assert.deepEqual(M.longCount(2392),[6,11,12])
assert.equal(M.epochOffset([1,13,4,0],[6,11,12]),9568n)
assert.equal(M.eclipseTable(11960).subdivision.completed,5n)
console.log('PASS Teeple duration examples')
for(let i=0;i<64;i++)assert.equal(C.fromPrimitive(C.primitive(i)),i)
const {videoFromFrames}=await import('../fields/hexcodec.mjs')
const grid=(m)=>Array.from({length:8},(_,i)=>Array.from({length:16},(_,j)=>j<8?m*i:45))
const vid=videoFromFrames([grid(1),grid(11),grid(1)],16,8)
vid.forward();vid.forward();vid.back()
assert.deepEqual(vid.back(),vid.keyframe)
console.log('PASS reversible HexCodec video',vid.stats())
const {DualTrial}=await import('../adaptation.js')
function adapt(){
 const pop=new DualTrial([p,q,material({...s,gate:5})].map(v=>({mask:C.mask(v.state.gate),rgb:v.rgb.map(x=>x/255)})))
 const step=()=>pop.step(p.rgb,(m,rgb)=>material({...s,gate:C.gate(m)},rgb).rgb)
 const first=step()
 for(let i=0;i<20;i++)step()
 const end=step();assert(end.every((x,i)=>x.loss<=first[i].loss));return end
}
assert.deepEqual(adapt(),adapt());console.log('PASS seeded dual projection experiment',adapt().map(x=>x.loss))
const observer=C.unit('observer','Sun',10.1)
const transferred=C.encounter(observer,[{...contact,peer:twin.witness()}],{rule:'delta'})
assert.equal(transferred.after.gate,twin.occupied.gate)
assert.equal(transferred.echo.peer.via,twin.zero.ref)
console.log('PASS delta activated by observed transition',transferred.ref)
let control=start('Sun',10.1,4),n=0,returns=0
while(n<26){
 const old=control.context.hold,prev=control.context.prevGate
 control=next(control.state,control.context,{...DEFAULT_CONFIG,damping:'tzolkin'})
 if(control.fired==='hold')continue
 n++;returns+=Number(control.state.gate===prev)
 if(n%13===0){assert.equal(M.total(control.context.hold),BigInt(returns));returns=0}
 else assert.deepEqual(control.context.hold,old)
}
console.log('PASS corrections only after completed cycles')
const {adjacency,adjacentPath}=await import('../binding.js')
function bond(a,b){
 const plus={from:a,to:b,type:'NEAR',sign:'+',body:['east']}
 const minus={from:b,to:a,type:'NEAR',sign:'-',body:['east']}
 assert.equal(adjacency(plus,minus),null)
 return adjacency(plus,minus,{...minus,sign:'+',body:['west']},{...plus,sign:'-',body:['west']})
}
assert.deepEqual(adjacentPath([bond('A','B'),bond('B','C')],'A','east'),{route:['A','B','C'],direct:false})
assert.equal(adjacentPath([bond('A','B')],'A','north').boundary,'A')
console.log('PASS reciprocal adjacency, directed continuity and boundary')
