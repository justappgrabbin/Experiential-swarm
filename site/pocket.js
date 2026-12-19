import * as C from './calculator.js'
import {addressOf} from './address.js'
import {RelationshipEngine} from './relationship-v35.js'
import {Pantry,observeChanges} from './assimilation.js'
export const fields=['mind','heart','body','will','soul','shadow']
export function profile(data){
 const a=data.fields||data
 if(!fields.every(k=>Number.isFinite(a[k])&&a[k]>=0&&a[k]<=100))throw Error('Expected six field values from 0 to 100')
 return Object.fromEntries(fields.map(k=>[k,a[k]]))
}
export function recipe(data){
 const r=data.current??data
 if(r.version!==17||!['flow','grow','pulse','respond'].includes(r.mode)||!Number.isFinite(r.strength)||r.strength<0||r.strength>.65||!Number.isFinite(r.frequency)||r.frequency<.3||r.frequency>5)throw Error('Invalid v17 recipe')
 return {version:17,mode:r.mode,strength:r.strength,frequency:r.frequency}
}
// CPU adaptation of the supplied v17 vertex shader in the z=0 plane.
export function deform(x,y,t,r,near){
 const p=t+(x+.45*y)*r.frequency,w=Math.sin(p)*.6+Math.sin(p*.61+1.7)*.4
 const n=Math.hypot(x,y)||1
 const [dx,dy]=r.mode==='flow'?[.6*Math.sin(p+1.2),.6*Math.cos(.7*p)]:
 r.mode==='grow'?[x*.13*Math.sin(p),Math.max(0,y)*.27*(.6+.4*w)]:
 r.mode==='pulse'?[x*w/n,y*w/n]:[Math.sin(p)*near,Math.cos(.8*p)*near]
 return [x+r.strength*dx,y+r.strength*dy]
}
export function inspect(text,name){
 return RelationshipEngine.reconstruct({name,textContent:text,det:{type:/\.html?$/i.test(name)?'web':'text',sub:/\.json$/i.test(name)?'json':'text'}})
}
export function make(lons){
 if(!Array.isArray(lons)||lons.length<2||lons.length>26||!lons.every(x=>Number.isFinite(x)&&x>=0&&x<360))throw Error('Use 2 to 26 longitudes')
 return lons.map((lon,i)=>{
  const a=addressOf(i,lon)
  return C.unit('pocket/'+i+'/'+C.formatAddress(a),a.planetary,lon,1,a)
 })
}
// User-driven cyclic contact schedule. Only the directly paired witness is visible.
export function meet(group,t,pantry){
 const snap=group.map(m=>m.witness()),done=[]
 for(let i=0;i<group.length;i++){
  const m=group[i],peer=snap[(i+1+t%(group.length-1))%group.length]
  const e=C.encounter(m,[{peer,direct:true,offer:C.kinds,accept:C.kinds}],{rule:'origin'})
  if(!e.ref)continue
  done.push(i)
  for(const g of observeChanges(m)){
   const name='Lines '+g.key.toString(2).padStart(6,'0')+' · '+i
   if(!pantry.items.has(name))pantry.consume(name,g.rows,{...m.witness(),dependencies:g.refs})
  }
 }
 return done
}
export function snapshot(group,t,pantry){
 return JSON.stringify({format:'hex-pocket/1',round:t,paths:group.map(m=>m.save()),tools:pantry.save()})
}
export function restore(raw){
 const x=JSON.parse(raw)
 if(x.format!=='hex-pocket/1'||!Number.isSafeInteger(x.round)||x.round<0||!Array.isArray(x.paths)||x.paths.length<2||x.paths.length>26)throw Error('Invalid pocket record')
 const group=x.paths.map(s=>C.PathMemory.restore(s))
 for(const m of group){C.mask(m.occupied.gate);if(!m.owner||!m.occupied.state)throw Error('Incomplete path')}
 return {group,t:x.round,pantry:new Pantry(x.tools)}
}
