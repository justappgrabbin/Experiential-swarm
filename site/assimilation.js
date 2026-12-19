import {bind,MapReader,mask,gate} from './calculator.js'
import {learn,split,assemble,parsePairs,apply as infer} from './learning-core.js'
export {learn,split,assemble,parsePairs}
const bits=x=>x.toString(2).padStart(6,'0')
export function apply(model,input){
 const r=infer(model,input)
 return r.lines?{...r,from:gate(parseInt(input,2)),to:gate(parseInt(r.output,2))}:r
}
export const storageKey='hex.capabilities.1'
export class Pantry{
 constructor(raw='[]'){
  this.items=new Map()
  for(const {name,examples,witness} of JSON.parse(raw))this.consume(name,examples.map(e=>[assemble(e,true),assemble(e)]),witness)
 }
 consume(name,rows,witness){
  if(typeof name!=="string"||!name.trim()||name.length>60||this.items.has(name))throw Error('Give this tool a new name')
  if(typeof witness?.ref!=='string'||typeof witness.address!=='string'||typeof witness.owner!=='string'||!witness.ref||!witness.address||!witness.owner)throw Error('Meet the Swarm first')
  const model=learn(rows)
  const reader=new MapReader(witness.owner).read(rows.map(p=>p.join(' → ')).join('\n'))
  const ref='examples/'+JSON.stringify([witness.ref,name]),body=model.rules.map(r=>r.op)
  const binding=bind({from:ref,to:witness.owner,body,type:'EXPRESSES',sign:'+',needs:[ref]},
    {from:witness.owner,to:ref,body:['ato','edit','affine'],type:'EXPRESSES',sign:'-',needs:[witness.ref]},new Set([ref,witness.ref]))
  if(!binding)throw Error('No compatible operation')
  const item={...model,name,witness,binding,topics:reader.nodes.size}
  this.items.set(name,item);return item
 }
 save(){return JSON.stringify([...this.items.values()].map(({name,examples,witness})=>({name,examples,witness})))}
 run(name,x){const item=this.items.get(name);if(!item)throw Error('Unknown tool');return apply(item,x)}
 release(name){this.items.delete(name)}
}
export function observeChanges(path){
 const byChange=new Map()
 for(const e of path.events){
  if(!e.echo?.binding)continue
  const a=mask(e.before.gate),b=mask(e.after.gate),k=a^b
  if(!k)continue
  if(!byChange.has(k))byChange.set(k,new Map())
  byChange.get(k).set(a,{pair:[bits(a),bits(b)],ref:e.ref})
 }
 return [...byChange].filter(([,v])=>v.size>=3).map(([key,v])=>({key,rows:[...v.values()].map(e=>e.pair),refs:[...v.values()].map(e=>e.ref)}))
}
