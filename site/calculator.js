import {arrange} from "./fields/dimensions.mjs"
import {formatAddress,parseAddress} from './address.js'
import {next,start,DEFAULT_CONFIG,dimensionOf} from './transition.js'
import {maskFromKingWen as mask, kingWenFromMask as gate} from './kingwen.js'
import {orderFor,positionIn,relationsIn,DIM_NAMES,readLines} from './dimensions.js'
import {DIMENSION_CIRCLE,ORDER_BY_LEADER} from './fourfold.js'
import {ato} from './klein_local.js'
import {PathMemory} from './knowing.js'
import {exact} from './maya.js'
export * as maya from './maya.js'
export * as boolean from './vendor/boolean-ato.js'
export {MapReader,bind,adjacency,adjacentPath} from './binding.js'
export {formatAddress,parseAddress,mask,gate,DIM_NAMES as reading,DIMENSION_CIRCLE as birth,PathMemory}
function check(n,max=63){if(!Number.isInteger(n)||n<0||n>max)throw RangeError('field');return n}
export const pair=m=>[check(m)&7,m>>3]
export const mixed=m=>[check(m)&7,(m>>3)&3,m>>5]
export const join=(a,b,c)=>check(a,7)+8*check(b,c===undefined?7:3)+(c===undefined?0:32*check(c,1))
export function edit(m,i,v){let p=mixed(m);p[check(i,2)]=v;return join(...p)}
export function pack(registers){
 if(!registers.length)throw RangeError()
 return {depth:registers.length,bits:registers.reduce((x,m)=>64n*x+BigInt(check(m)),0n)}
}
export function resolve({depth,bits},i){
 check(depth,Number.MAX_SAFE_INTEGER);check(i,depth-1)
 let x=exact(bits);if(x<0n||x>>BigInt(depth)*6n)throw RangeError()
 return Number(x>>BigInt(depth-1-i)*6n&63n)
}
const bits=m=>Array.from({length:6},(_,i)=>check(m)>>i&1)
export const klein=(a,b,c)=>ato(bits(a),bits(b),bits(c)).reduce((n,v,i)=>n+(v<<i),0)
export const changed=(a,b)=>bits(check(a)^check(b)).flatMap((v,i)=>v?[i+1]:[])
export function project(state,path,near=[]){
 let lead=state.dimension==='Space'?null:state.dimension
 const m=mask(state.gate),trail=[]
 for(const dim of path){
  if(!DIM_NAMES.includes(dim))throw RangeError()
  if(dim!=='Space')lead=dim
  if(!lead)throw Error('origin required')
  const ord=orderFor(dim,lead),local=[m,...near.map(x=>check(x))]
  const fields=()=>ORDER_BY_LEADER[lead].map(d=>({d,edges:relationsIn(d,local,lead)}))
  trail.push({arrangement:arrange(state,dim),dim,lead,order:ord,position:positionIn(ord,m),lines:readLines(dim,m),
    activation:[state.line,state.color,state.tone,state.base],
    relations:relationsIn(dim,local,lead),space:dim==='Space'?fields():undefined})
 }
 return trail
}
export function unit(owner,planet,lon,seed=1,address){
 const init=start(planet,lon,seed)
 if(address){
  init.state={...init.state,...address,lon,dimension:dimensionOf(address.gate)}
  Object.assign(init.context,{history:[mask(address.gate)],dimsSeen:new Set([init.state.dimension]),gatesSeen:new Set([address.gate])})
 }
 return new PathMemory(owner,init)
}
export const kinds=['transit','line','klein','diagonal']
export function plan(memory,event,options={}){
 const {state,context}=memory.occupied
 return next(state,context,{...DEFAULT_CONFIG,diagonal:true,damping:'bars',selection:'trace',...options,event})
}
export function encounter(memory,contacts,options={}){
 const self=memory.witness(),valid=[],issues=[]
 for(const contact of contacts){
  const r=plan(memory,{...contact,self},options)
  if(r.fired!=='hold')valid.push(r)
  else issues.push(r.echo)
 }
 if(valid.length!==1||issues.some(e=>e?.matches?.length))return {unresolved:valid.length?'competing bindings':'no unique overlap',issues}
 return memory.complete(valid[0])
}
export function returnKind(m,i=m.events.length){
 const e=m.events[i-1],p=m.events[i-2]
 if(!e||!p||e.after.gate!==p.before.gate)return 'not return'
 if(!e.echo)return 'unclassified'
 if(e.echo.peer.ref!==p.echo?.peer.ref)return 'new evidence'
 return e.after.address===p.before.address?'repeated position and witness':'different activation or coordinates'
}
export function recognise(features,addresses){
 return addresses.filter(a=>{
  const m=mask(a.gate)
  return (features.lower==null||pair(m)[0]===features.lower)&&
    (features.upper==null||pair(m)[1]===features.upper)&&
    (!features.lines||features.lines.every(([i,v])=>bits(m)[check(i-1,5)]===v))&&
    (!features.activation||Object.entries(features.activation).every(([k,v])=>a[k]===v))
 })
}
// Read an existing register as one proposed 4×4×4 coordinate. No new gate numbers.
export const primitive=m=>({field:DIM_NAMES[check(m)>>4],rung:(m>>2)&3,item:m&3})
export const fromPrimitive=({field,rung,item})=>16*check(DIM_NAMES.indexOf(field),3)+4*check(rung,3)+check(item,3)

// Experimental recursive observation. Each inner field operates on the outer
// field's incident edges. Keep occurrence indices even when gates coincide.
export function inside(state,path,near=[],origin=state.dimension){
 if(!DIM_NAMES.slice(0,4).includes(origin))throw Error('four-field origin required')
 const all=[mask(state.gate),...near.map(x=>check(x))]
 let ids=all.map((_,i)=>i),lead=origin
 const trace=[]
 for(const d of path){
  if(!DIM_NAMES.includes(d))throw Error('unknown field')
  if(d!=='Space')lead=d
  const local=ids.map(i=>all[i])
  const read=field=>relationsIn(field,local,lead).filter(e=>!e.from||!e.to)
   .map(e=>({...e,field,from:ids[e.from],to:ids[e.to]}))
  const edges=d==='Space'?ORDER_BY_LEADER[lead].flatMap(read):read(d)
  const active=new Set([0])
  for(const e of edges){active.add(e.from);active.add(e.to)}
  ids=ids.filter(i=>active.has(i))
  trace.push({d,lead,ids,edges,layout:arrange(state,d),activation:[state.line,state.color,state.tone,state.base]})
 }
 return trace
}
