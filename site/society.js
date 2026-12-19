import {bind,MapReader} from './binding.js'
import {learn,apply,parsePairs} from './learning-core.js'
const edge=(a,b)=>[Math.min(a,b),Math.max(a,b)].join('/')
function born(id,parents=[]){
 return {id,parents,accept:true,offer:true,seen:new Map(),models:new Map(),words:new Map(),checked:new Set()}
}
// A receiving unit reconstructs any proposed rule from the evidence it actually received.
function derive(u,key){
 const facts=[...u.seen.values()].filter(f=>f.kind==='pair'&&f.key===key)
 const inputs=new Map()
 let conflict=false
 for(const {x,y} of facts){
  if(inputs.has(x)&&inputs.get(x)!==y)conflict=true
  inputs.set(x,y)
 }
 let model=null
 if(!conflict&&inputs.size>=3)try{model=learn([...inputs].slice(0,128))
  if([...inputs].some(([x,y])=>apply(model,x).output!==y))model=null
 }catch{}
 const state={model,facts,reason:conflict?'Conflicting observations':inputs.size<3?'Need three distinct inputs':model?'Candidate':'Counterexample'}
 u.models.set(key,state)
 return state
}
function take(u,f,via){
 if(u.seen.has(f.id))return
 u.seen.set(f.id,{...f,via})
 if(f.kind==='text'){
  const graph=new MapReader(u.id).read(f.text,f.id)
  const seq=[...graph.nodes.values()].filter(n=>n.scalar.start!=null&&n.name.trim())
  for(let i=1;i<seq.length;i++){
   for(let width=1;width<=Math.min(3,i);width++){
    const key=JSON.stringify([f.key,...seq.slice(i-width,i).map(n=>n.name)])
    if(!u.words.has(key))u.words.set(key,new Map())
    const m=u.words.get(key),n=seq[i]
    if(!m.has(n.name))m.set(n.name,[])
    m.get(n.name).push([f.id,f.offset+n.scalar.start])
   }
  }
 }
}
export function predict(u,key,input){
 const s=u.models.get(key)
 if(s?.model)return apply(s.model,input)
 if(s)return {unresolved:s.reason}
 return {unresolved:'No local observations'}
}
export function nextWord(u,text,key="study"){
 const seq=text.match(/[\p{L}\p{M}\p{N}_]+|[^\s]/gu)||[]
 for(let i=Math.min(3,seq.length);i>0;i--){
  const context=seq.slice(-i),map=u.words.get(JSON.stringify([key,...context]))
  if(map)return {context,alternatives:[...map].map(([word,refs])=>({word,refs}))}
 }
 return {alternatives:[]}
}
export class Society{
 constructor(){
  this.units=Array.from({length:4},(_,i)=>born(i))
  this.links=new Map(['0/1','1/2','2/3','0/3'].map(k=>[k,{shared:0,success:0,failed:0}]))
  this.log=[];this.history=[];this.clock=0;this.cursor=0;this.buds=new Set()
 }
 ingest(text,key='study',kind='pair',source='local'){
  if(typeof text!=='string'||!text.trim()||text.length>24000||!['text','pair'].includes(kind))throw Error('Use 1–24,000 characters per reading')
  const chunks=kind==='pair'?parsePairs(text).map(([x,y])=>{
   if(!x||!y||x.length>512||y.length>512)throw Error('Use 1–512 characters on each side')
   return {x,y}
  }):[...text.matchAll(/[^\n]{1,1000}/gu)].filter(m=>m[0].trim()).map(m=>({text:m[0],offset:m.index}))
  if(chunks.length>512||!chunks.length)throw Error('Use up to 512 nonempty lines')
  const batch=this.log.length
  this.log.push(['ingest',text,key,kind,source])
  for(const [i,part] of chunks.entries()){
   const u=this.units[this.cursor++%this.units.length]
   const f={...part,id:batch+'.'+i,kind,key,source,owner:u.id,release:this.clock+(i===chunks.length-1?2:0)}
   take(u,f,null)
   if(kind==='pair')this.update(u,key)
  }
 }
 update(u,key){
  const old=u.models.get(key)?.model,s=derive(u,key)
  if(old&&!s.model)this.history.push({tick:this.clock,event:'withdraw',unit:u.id,key,reason:s.reason})
  if(!old&&s.model)this.history.push({tick:this.clock,event:'infer',unit:u.id,key,op:s.model.rules[0].op})
 }
 policy(id,offer,accept){
  const u=this.units[id];if(!u)throw Error('Missing unit')
  this.log.push(['policy',id,offer,accept]);u.offer=!!offer;u.accept=!!accept
 }
 step(){
  this.log.push(['step']);this.clock++
  const packets=[]
  // Freeze all outboxes before delivery. A fact travels at most one edge per tick.
  for(const [link,stats] of this.links){
   const [a,b]=link.split('/').map(i=>this.units[i])
   for(const [from,to] of [[a,b],[b,a]]){
    if(!from.offer||!to.accept)continue
    const fresh=[...from.seen.values()].filter(f=>this.clock>f.release&&!to.seen.has(f.id))
    
    const ids=fresh.map(f=>f.id)
    const exchange=()=>bind({from:from.id,to:to.id,sign:'+',type:'EXPRESSES',body:ids,needs:ids},
     {from:to.id,to:from.id,sign:'-',type:'EXPRESSES',body:ids},new Set(ids))

    const checks=[]
    for(const [key,s] of from.models){
     if(!s.model||s.facts.some(f=>this.clock<=f.release))continue
     const inputs=new Set(s.facts.map(f=>f.x))
     for(const f of to.seen.values()){
      if(f.owner!==to.id||f.kind!=='pair'||f.key!==key||inputs.has(f.x))continue
      const out=apply(s.model,f.x).output
      if(out!==undefined&&!to.checked.has(JSON.stringify([from.id,key,f.id,out])))checks.push({key,test:f.id,prediction:out,actual:f.y,pass:out===f.y,training:s.facts.map(v=>v.id)})
     }
    }
    // Predict a held-out continuation from an observed prefix. No guessing on ties.
    // Only use contexts supported by at least two different source lines.
    for(const f of to.seen.values()){
     if(f.kind!=='text'||f.owner!==to.id||from.seen.has(f.id)||f.release!==this.clock-1)continue
     const words=f.text.match(/[\p{L}\p{M}\p{N}_]+|[^\s]/gu)||[]
     for(let i=2;i<words.length;i++){
      const context=words.slice(Math.max(0,i-3),i)
      const seq=nextWord(from,context.join(' '),f.key)
      if(seq.context?.length<2||seq.alternatives.length!==1)continue
      const {word,refs}=seq.alternatives[0],training=[...new Set(refs.map(x=>x[0]))]
      if(new Set(training.map(id=>from.seen.get(id).text)).size<2||training.some(id=>from.seen.get(id).text===f.text))continue
      checks.push({text:true,topic:f.key,key:'words '+JSON.stringify([f.key,...seq.context]),context:seq.context,test:f.id,prediction:word,actual:words[i],pass:word===words[i],training})
      break
     }
    }
    for(const c of checks)ids.push('prediction/'+c.test)
    if(!ids.length)continue
    const r=exchange()
    if(!r)continue
    packets.push({link,stats,from,to,fresh,checks,r})
   }
  }
  for(const {link,stats,from,to,fresh,checks,r} of packets){
   const dirty=new Set()
   for(const f of fresh)if(!to.seen.has(f.id)){take(to,f,from.id);stats.shared++;if(f.kind==='pair')dirty.add(f.key)}
   for(const key of dirty)this.update(to,key)
   for(const c of checks){
    const stamp=JSON.stringify([from.id,c.key,c.test,c.prediction])
    if(to.checked.has(stamp))continue
    to.checked.add(stamp);stats[c.pass?'success':'failed']++
    this.history.push({event:'test',tick:this.clock,from:from.id,to:to.id,...c})
   }
  }
  // A mutually open pair may support one empty descendant per study.
  for(const {link,from,to,checks} of packets){
   for(const c of checks){
    const k=JSON.stringify([link,c.key])
    if(!c.pass||this.buds.has(k)||this.units.length>=24||!from.accept||!to.offer)continue
    const same=u=>c.text?u.words.get(JSON.stringify([c.topic,...c.context]))?.size===1&&u.words.get(JSON.stringify([c.topic,...c.context])).has(c.actual):u.models.get(c.key)?.model&&predict(u,c.key,[...to.seen.values()].find(f=>f.id===c.test).x).output===c.actual
    if(!same(from)||!same(to))continue
    this.buds.add(k)
    const id=this.units.length
    this.units.push(born(id,[from.id,to.id]))
    for(const parent of [from,to])this.links.set(edge(parent.id,id),{shared:0,success:0,failed:0})
    this.history.push({tick:this.clock,event:'birth',id,parents:[from.id,to.id],test:c.test,key:c.key})
   }
  }
  return packets.length
 }
 save(){return JSON.stringify({version:1,log:this.log})}
 static restore(raw){
  const v=JSON.parse(raw)
  if(v.version!==1||!Array.isArray(v.log))throw Error('Invalid journal')
  const s=new Society()
  for(const [op,...args] of v.log){
   if(!['ingest','policy','step'].includes(op))throw Error('Unknown event')
   s[op](...args)
  }
  return s
 }
}
