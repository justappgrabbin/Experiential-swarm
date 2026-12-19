import assert from 'node:assert/strict'
import fs from 'node:fs'
import {make,meet,restore,snapshot,inspect,deform,recipe,profile} from '../pocket.js'
import {Pantry} from '../assimilation.js'
const g=make(JSON.parse(fs.readFileSync('check_chart.json')).lons),p=new Pantry()
let done=0
for(let i=0;i<100;i++)done+=meet(g,i,p).length
const x=restore(snapshot(g,100,p))
for(let i=100;i<200;i++){
 const steps=meet(g,i,p)
 assert.deepEqual(steps,meet(x.group,i,x.pantry))
 done+=steps.length
}
assert.equal(done,67);assert.equal(p.items.size,4)
assert.equal(snapshot(g,200,p),snapshot(x.group,200,x.pantry))
const other=new Pantry(p.save())
for(const [name,item] of other.items){
 assert(item.witness.dependencies.length>=3)
 const inputs=new Set(item.examples.map(e=>e.prefix+e.removed+e.suffix))
 for(let m=0;m<64;m++){
  const s=m.toString(2).padStart(6,'0'),result=other.run(name,s)
  assert.equal(parseInt(result.output,2),m^parseInt(name.split(' ')[1],2))
 }
}
console.log('PASS 200 rounds /',done,'completions /',p.items.size,'observed tools / 256 predictions / checkpoint replay')
for(const mode of ['flow','pulse','grow','respond']){
 const r=recipe({version:17,current:{version:17,mode,strength:.16,frequency:1.4}})
 assert(deform(1,1,1,r,1).every(Number.isFinite))
}
assert.throws(()=>recipe({version:17,mode:'grow',strength:9,frequency:1}))
assert.throws(()=>profile({heart:1}))
assert.throws(()=>make([1,400]))
const result=inspect('button.onclick=()=>{localStorage.setItem("a","1"); document.body.innerHTML=""; throw Error("not executed")}','input.js')
assert(result.relationships.some(e=>e.type==='CAUSAL_TRIGGER'))
assert(result.relationships.some(e=>e.type==='DATA_STREAM'))
console.log('PASS v17 recipe projections, malformed imports and static MorphOS relationship extraction')
import vm from 'node:vm'
const module=fs.readFileSync('../HexaSwarm-Operator.js','utf8')
const host={children:[],appendChild(v){this.children.push(v)}}
const op=vm.runInNewContext(module+';runtimeOperator',{document:{createElement:()=>({style:{},setAttribute(){},remove(){host.children=host.children.filter(v=>v!==this)}})}})
op.init(host,{})
op.init(host,{})
assert.equal(host.children.length,1)
assert.equal(host.children[0].srcdoc,fs.readFileSync('../HexaSwarm-Pocket.html','utf8'))
op.destroy();assert.equal(host.children.length,0)
console.log('PASS runtimeOperator init, replace, payload equality and destroy with stub host')
const hostSource=fs.readFileSync('tests/mrnn-host.txt','utf8')
const messages=[],elements=[],tray={appendChild:e=>elements.push(e)}
let close
const world={showToast:x=>messages.push(x),document:{getElementById:()=>tray,createElement:()=>({style:{},setAttribute(){},remove(){elements.splice(elements.indexOf(this),1)},querySelector:()=>({addEventListener:(_,f)=>close=f})})}}
world.window=world
await vm.runInNewContext(hostSource+'\nwindow.memorySubstrate=new PureMemorySubstrate();routeCodeFile({name:"HexaSwarm-Operator.js"},raw)',Object.assign(world,{raw:module}))
assert.equal(world.memorySubstrate.registeredOperators.size,1,messages.join(' '))
assert.equal(elements.length,2)
close()
assert.equal(elements.length,0)
assert.equal(world.memorySubstrate.registeredOperators.size,0)
console.log('PASS supplied MRNN dispatcher and operator registration, close and cleanup in a DOM harness')
