import {LivingSwarm} from './swarm/living.js'
import {compile,mask,op,binary} from './compiler.mjs'
export const version='encounter/2'
const domain=Array.from({length:64},(_,x)=>x)
const copy=x=>JSON.parse(JSON.stringify(x))
const requireOk=(b,msg)=>{if(!b)throw Error(msg)}
// Independent test fixture. Coordinates are synthetic and masks are raw bits.
export function expected(x,child=false){
 const s=binary(x)
 return parseInt([4,3,2,3,2,1].map(i=>s[i]).join(''),2)^4^(child?63:0)
}
function emit(ast,parent){
 if(!ast.step)return []
 const step=ast.step.name==='reuse'?{name:'reuse',body:copy(parent.body)}:copy(ast.step)
 return [...emit(ast.input,parent),step]
}
function execute(body,x,trace=[],depth=0){
 mask(x)
 for(const s of body){
  const from=x
  if(s.name==='reuse')x=execute(s.body,x,trace,depth+1)
  else x=op(s.name,x,s.arg)
  trace.push({depth,step:s.name,arg:s.arg,from:binary(from),to:binary(x)})
 }
 return x
}
export function verify(packet,line,check){
 let budget=32
 function walk(steps,depth=0){
  requireOk(Array.isArray(steps)&&steps.length<=5&&depth<=3,'Program limit')
  for(const s of steps){
   requireOk(--budget>=0,'Operation limit')
   if(s.name==='reuse')walk(s.body,depth+1)
   else if(s.name==='flip')requireOk(s.arg===line,'Local line mismatch')
   else if(s.name==='XNOR')mask(s.arg)
   else requireOk(['exchange','reverse','nuclear','complement'].includes(s.name),'Unknown operation')
  }
 }
 requireOk(packet.version===version,'Version mismatch')
 walk(packet.body)
 for(const x of domain)requireOk(execute(packet.body,x)===check(x),'Failed input '+binary(x))
 return 64
}
class LocalTools{
 constructor(unit,child){
  this.unit=unit;this.child=child;this.tools=new Map();this.consent=true
 }
 verify(p){return verify(p,this.unit.address.line,x=>expected(x,this.child))}
 accept(p){
  requireOk(this.consent,'Sharing disabled')
  const checked=this.verify(p)
  if(this.tools.has(p.id))return {status:'already held'}
  this.tools.set(p.id,copy(p))
  return {status:'accepted',checked}
 }
 learn(child=false){
  const {gate,line,color,tone,base}=this.unit.address
  const raw=[gate,line,color,tone,base,'?','?','?','?','?','?'].join('.')
  const pairs=[0,1,2,4,8,16,32].map(x=>[x,expected(x,child)])
  const parent=child?[...this.tools.values()].find(p=>!p.parent):null
  if(child)requireOk(parent,'No verified parent available')
  const local=parent?{run:value=>({output:execute(parent.body,value)})}:null
  const t=compile({schema:'nsnf1',raw,pairs,peer:26},0,local)
  requireOk(t.run,'Unresolved examples')
  const body=emit(t.program,parent)
  if(child)requireOk(body.some(s=>s.name==='reuse'),'No reuse in resulting program')
  const p={version,id:this.unit.id+'@'+JSON.stringify(body),parent:parent?.id??null,body}
  const checked=verify(p,line,x=>expected(x,child))
  this.tools.set(p.id,copy(p))
  return {status:'composed',unit:this.unit.id,pairs,raw,checked,unique:t.unique,packet:p}
 }
 run(x){
  const p=[...this.tools.values()].at(-1)
  requireOk(p,'No tool on this unit')
  const trace=[],output=execute(p.body,x,trace)
  return {unit:this.unit.id,id:p.id,input:x,output,trace}
 }
}
export class Encounter extends LivingSwarm{
 constructor({line=3,share=true}={}){
  super({seed:7})
  requireOk([3,6].includes(line)&&typeof share==='boolean','Invalid configuration')
  this.config={line,share};this.log=[];this.round=0
  for(const [i,gate] of [12,23,42].entries()){
   const u=this.add({gate,dimension:'Movement',planetary:'Sun',line:i===1?line:3,color:2,tone:2,base:1,degree:i+3,minute:3,second:2,arc:4,zodiac:1,house:1},'item',.1+i*.4,.5)
   u.local=new LocalTools(u,i===2)
   u.local.consent=share
  }
 }
 step(dt=1){
  super.step(dt)
  const contacts=[],queue=[]
  for(const a of this.units)for(const e of a.bonds){
   if(e.a!==a.id)continue
   const b=this.units[e.b]
   contacts.push({a:e.a,b:e.b,distance:+e.d.toFixed(5),product:e.product,matched:e.spec.matched,visible:e.visible})
   if(!e.visible||!e.product||a.broken||b.broken)continue
   for(const [src,dst] of [[a,b],[b,a]])for(const p of src.local.tools.values()){
    if(!dst.local.tools.has(p.id))queue.push({src,dst,p})
   }
  }
  // Snapshot offers before accepting any. No same-tick relay.
  const offers=queue.map(({src,dst,p})=>{
   const route={from:src.id,to:dst.id}
   if(!src.local.consent||!dst.local.consent)return {...route,status:'disabled'}
   try{return {...route,packet:copy(p),...dst.local.accept(copy(p))}}
   catch(err){return {...route,status:'rejected',reason:err.message}}
  })
  return {tick:this.t,contacts,offers}
 }
 advance(){
  requireOk(this.round<5,'End of experiment')
  const [a,b,c]=this.units
  const positions=[[.1,.5,.9],[.1,.29,.9],[.1,.5,.9],[.1,.71,.9],[.1,.5,.9]][this.round]
  this.units.forEach((u,i)=>{u.x=positions[i];u.y=.5})
  const event=this.step()
  try{
   if(this.round===0)event.learning=a.local.learn()
   if(this.round===2){event.solo=b.local.run(13);event.learning=b.local.learn(true)}
   if(this.round===4)event.solo=c.local.run(13)
  }catch(err){event.failure=err.message}
  event.state=this.units.map(u=>({id:u.id,x:+u.x.toFixed(5),gate:u.address.gate,line:u.address.line,held:u.local.tools.size}))
  this.log.push(copy(event));this.round++
  return event
 }
 snapshot(){return copy({version,config:this.config,events:this.log})}
 static restore(s){
  requireOk(s.version===version&&Array.isArray(s.events)&&s.events.length<=5,'Invalid record')
  const world=new Encounter(s.config)
  for(const _ of s.events)world.advance()
  requireOk(JSON.stringify(world.snapshot())===JSON.stringify(s),'Replay diverged')
  return world
 }
}
