import assert from 'node:assert/strict'
import * as C from '../calculator.js'
import {Pantry,parsePairs,assemble,observeChanges} from '../assimilation.js'
import {readFileSync} from 'node:fs'
import {addressOf} from '../address.js'
const a=C.unit('self','Sun',10.1),target=C.plan(a).survivors[0]
const b=C.unit('other','Moon',0,1,{gate:target.gate})
const contact={peer:b.witness(),direct:true,offer:C.kinds,accept:C.kinds}
for(const changes of [{direct:false},{accept:[]},{offer:[]},{peer:{...b.witness(),ref:'other/3'}}]){
 assert(C.encounter(a,[{...contact,...changes}],{rule:'origin'}).unresolved)
 assert.equal(a.events.length,0)
}
assert(C.encounter(a,[contact,contact],{rule:'origin'}).unresolved)
assert.equal(C.encounter(a,[contact],{rule:'origin'}).echo.rule,'endpoint')
assert(C.encounter(a,[contact],{rule:'origin'}).unresolved)
const p=new Pantry()
p.consume('words',parsePairs('boxes → box\ndishes => dish\nfoxes → fox'),a.witness())
assert.equal(p.run('words','wishes').output,'wish')
assert(p.run('words','dream').unresolved)
p.consume('add',parsePairs('1=>5\n3=>11\n4=>14'),a.witness())
assert.equal(p.run('add','9999999999999999999').output,'29999999999999999999')
p.consume('bits',parsePairs('000000=>100001\n000011=>100010\n111111=>011110'),a.witness())
for(let i=0;i<64;i++){
 const x=i.toString(2).padStart(6,'0'),r=p.run('bits',x)
 assert.equal(parseInt(r.output,2),i^33);assert.deepEqual(r.lines,[1,6])
 assert.equal(assemble(r.parts,true),x)
}
const old=p.save()
for(const pairs of ['a=>b\na=>c\nd=>e','1=>3\n2=>5\n3=>9','a=>b'])assert.throws(()=>p.consume('bad',parsePairs(pairs),a.witness()))
assert.throws(()=>p.consume('words',[],a.witness()))
assert.equal(old,p.save())
const q=new Pantry(old);assert.equal(q.run('words','reaches').output,'reach')
assert.equal(q.run('add','-5').output,'-13')
assert.deepEqual(q.items,p.items)
q.release('words');assert.throws(()=>q.run('words','foxes'))
assert.equal(p.run('words','foxes').output,'fox')
console.log('PASS first contact, negative cases, exact arithmetic, all 64 predictions, rejection, storage and tool release')
for(const outer of C.reading)for(const inner of C.reading){
 const [x,y]=C.inside(a.occupied.state,[outer,inner],[7,14,22,60],'Movement')
 assert(y.ids.every(i=>x.ids.includes(i)))
 for(const z of [x,y])if(z.d==='Space')assert(z.edges.every(e=>e.field!=='Space'))
}
console.log('PASS 25 nested field paths')
const lons=JSON.parse(readFileSync('check_chart.json')).lons
function trial(){
 const group=lons.map((l,i)=>{const ad=addressOf(i,l,100);return C.unit('p'+i,ad.planetary,l,1,ad)})
 for(let round=0;round<30;round++){
  const peers=group.map(m=>m.witness())
  for(const m of group)C.encounter(m,peers.filter(w=>w.owner!==m.owner).map(peer=>({...contact,peer})),{rule:'origin'})
 }
 const all=group.flatMap(m=>m.events)
 for(const e of all.filter(e=>e.echo.rule==='delta'))assert(e.echo.binding.needs.includes(e.echo.peer.via))
 assert(all.some(e=>e.echo.rule==='delta'))
 return group.map(m=>m.save())
}
const one=trial();assert.deepEqual(one,trial())
console.log('PASS deterministic replay and post-birth changes',one.flatMap(x=>C.PathMemory.restore(x).events).length)
