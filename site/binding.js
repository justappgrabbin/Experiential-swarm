import {frameOf,patternOf} from './reading.js'
export const inverse={'LEADS TO':'FOLLOWS FROM',NEAR:'NEAR',CONTAINS:'INSIDE',EXPRESSES:'EXPRESSED BY',NEXT:'PREVIOUS',REPEATS:'REPEATED BY',DEPENDS:'REQUIRED BY'}
export function bind(offer,use,evidence=new Set()){
 if(!offer||!use||offer.from===offer.to||offer?.sign!=='+'||use?.sign!=='-'||offer.from!==use.to||offer.to!==use.from||
    offer.type!==use.type||!Object.hasOwn(inverse,offer.type))return null
 const needs=[...new Set([...(offer.needs||[]),...(use.needs||[])])]
 if(!needs.every(id=>evidence.has(id)))return null
 const overlap=[...new Set(offer.body.filter(b=>use.body.includes(b)))]
 return overlap.length?{offer,use,overlap,needs}:null
}
export class MapReader{
 constructor(observer){
  this.observer=observer;this.nodes=new Map;this.index=new Map;this.edges=new Map
 }
 topic(id,name,scalar={}){
  if(this.nodes.has(id))throw Error('duplicate occurrence')
  this.nodes.set(id,{id,name,scalar});this.edges.set(id,[])
  if(!this.index.has(name))this.index.set(name,[])
  this.index.get(name).push(id);return id
 }
 link(o,u,evidence){
  const r=bind(o,u,evidence);if(!r)return null
  if(!this.nodes.has(o.from)||!this.nodes.has(o.to))throw Error('missing topic')
  this.edges.get(o.from).push({to:o.to,type:o.type,r})
  this.edges.get(o.to).push({to:o.from,type:inverse[o.type],inverse:true,r})
  return r
 }
 read(source,root='document'){
  // Document observer accepts structural links. No causal assertion from word order.
  const lines=source.split('\n'),frame=frameOf(lines)
  this.topic(root,root,{length:source.length})
  const edge=(from,to,type)=>this.link({from,to,type,sign:'+',body:[root]},{from:to,to:from,type,sign:'-',body:[root]})
  const recent=new Map;let offset=0,last,prior
  for(const line of lines){
   const id=this.topic(root+'@'+offset,line,{offset,grammar:patternOf(line,frame)})
   edge(root,id,'CONTAINS');if(prior)edge(prior,id,'NEXT');prior=id
   for(const m of line.matchAll(/[\p{L}\p{M}\p{N}_]+|\s+|[^]/gu)){
    const start=offset+m.index,t=this.topic(id+'/'+start,m[0],{start,end:start+m[0].length})
    edge(id,t,'CONTAINS');if(last)edge(last,t,'NEXT');last=t
    const prev=recent.get(m[0]);recent.set(m[0],t)
    if(prev&&this.nodes.get(prev).scalar.start!=null)edge(prev,t,'REPEATS')
   }
   offset+=line.length+1
  }
  return this
 }
 view(id,observed,reported=new Set()){
  const access=x=>observed.has(x)?'direct':reported.has(x)?'reported':'unknown'
  if(access(id)==='unknown')return {id,access:'unknown'}
  const context=this.edges.get(id).filter(e=>access(e.to)!=='unknown').map(e=>({to:e.to,type:e.type,access:access(e.to)}))
  return {...this.nodes.get(id),observer:this.observer,access:access(id),context,concept:context.length>0&&/\p{L}/u.test(this.nodes.get(id).name)}
 }
 walk(id,types,seen){
  let paths=seen.has(id)?[[id]]:[]
  for(const type of types)paths=paths.flatMap(p=>this.edges.get(p.at(-1)).filter(e=>e.type===type&&seen.has(e.to)).map(e=>[...p,e.to]))
  return paths
 }
}

// Reciprocal permission is separate from the directed association one reads.
export function adjacency(out,acceptOut,back,acceptBack,evidence){
 const forward=bind(out,acceptOut,evidence),reverse=bind(back,acceptBack,evidence)
 if(!forward||!reverse||out.from===out.to||out.from!==back.to||out.to!==back.from||
    out.type!=='NEAR'||back.type!=='NEAR')return null
 return {forward,reverse}
}
export function adjacentPath(bonds,origin,direction){
 const route=[origin]
 for(const edge of bonds){
  if(!edge||edge.forward.offer.from!==route.at(-1)||!edge.forward.overlap.includes(direction))return {route,boundary:route.at(-1)}
  route.push(edge.forward.offer.to)
 }
 return {route,direct:route.length===2}
}
