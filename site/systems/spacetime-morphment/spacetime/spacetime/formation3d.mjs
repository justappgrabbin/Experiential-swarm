import {roundedSurface} from '../donors/morph3d/surface.mjs';
import {meshMetrics} from './media.mjs';
// This is geometry (not an inferred ontological address). Each information source
// remains an agent with persistent identity, independent of topology.
export function decodeMovement(frames){const known=new Map();return frames.map(f=>{if(f.keyframe)known.clear();for(const p of f.points)known.set(p[0],p);return {tick:f.tick,points:[...known.values()]};});}
const length=v=>Math.hypot(...v), add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(v,s)=>v.map(x=>x*s);
export function bodyAgents(source,prior=[]){
 if(prior.some(a=>a.sourceId===source.id))return structuredClone(prior);
 const i=prior.length, angle=i*2.399963229728653;
 const parent=i?prior[Math.floor((i-1)/2)]:null;
 const radius=.30+Math.min(.20,(source.analysis?.terms?.length??4)/150);
 const direction=[Math.cos(angle)*.55, i%2?.50:-.50,Math.sin(angle)*.55];
 const position=parent?add(parent.position,mul(direction,parent.radius+radius-.12)):[0,0,0];
 return [...structuredClone(prior),{id:'unit:'+source.id,sourceId:source.id,parent:parent?.id??null,position,radius,velocity:[0,0,0],energy:1,kind:source.kind,ontology:source.address??null}];
}
// Collision/encounter broad phase uses spatial cells; each pair is evaluated once.
export function detectMeetings(before,after,previous=[],tick=0){
 const prev=new Map(before.map(a=>[a.id,a])),current=new Map(after.map(a=>[a.id,a])),active=new Set(previous),next=new Set(),events=[];
 const cellSize=Math.max(.1,...after.map(a=>a.radius*2)),grid=new Map();
 const key=(x,y,z)=>[x,y,z].join(':');
 for(const a of after){
  const old=prev.get(a.id)?.position??a.position;
  const min=a.position.map((v,i)=>Math.floor((Math.min(v,old[i])-a.radius)/cellSize)),max=a.position.map((v,i)=>Math.floor((Math.max(v,old[i])+a.radius)/cellSize));
  for(let x=min[0];x<=max[0];x++)for(let y=min[1];y<=max[1];y++)for(let z=min[2];z<=max[2];z++){const k=key(x,y,z),cell=grid.get(k)??[];cell.push(a.id);grid.set(k,cell);}
 }
 const seen=new Set();
 for(const cell of grid.values())for(let i=0;i<cell.length;i++)for(let j=i+1;j<cell.length;j++){
  const ids=[cell[i],cell[j]].sort(),pair=JSON.stringify(ids);if(seen.has(pair))continue;seen.add(pair);
  const a=current.get(ids[0]),b=current.get(ids[1]),pa=prev.get(a.id)??a,pb=prev.get(b.id)??b;
  const d0=sub(pa.position,pb.position),d1=sub(a.position,b.position),v=sub(d1,d0),den=v.reduce((s,x)=>s+x*x,0);
  const u=den?Math.max(0,Math.min(1,-d0.reduce((s,x,k)=>s+x*v[k],0)/den)):0;
  const distance=length(d1),minimum=length(add(d0,mul(v,u))),radius=a.radius+b.radius;
  if(distance<=radius){next.add(pair);if(!active.has(pair))events.push({type:'meet',tick,agents:ids,distance,position:mul(add(a.position,b.position),.5)});}
  else if(!active.has(pair)&&length(d0)>radius&&minimum<=radius)events.push({type:'cross',tick,agents:ids,distance:minimum,fraction:u,position:mul(add(add(pa.position,mul(sub(a.position,pa.position),u)),add(pb.position,mul(sub(b.position,pb.position),u))),.5)});
 }
 for(const pair of active)if(!next.has(pair))events.push({type:'separate',tick,agents:JSON.parse(pair)});
 return {contacts:[...next].sort(),events};
}
export function pulseBody(agents,steps=12,{tick=0,contacts=[]}={}){
 let a=structuredClone(agents),lastPositions=new Map(),bonds=a.flatMap(p=>p.parent?[[p.id,p.parent]]:[]),rest=new Map(a.map(p=>[p.id,[...p.position]])),events=[],movement=[];
 for(let t=0;t<steps;t++){
  const before=a,byId=new Map(a.map(p=>[p.id,p])),neighbors=new Map(a.map(p=>[p.id,[]]));
  for(const [x,y] of bonds){neighbors.get(x).push(byId.get(y));neighbors.get(y).push(byId.get(x));}
  a=a.map(p=>{
   let force=mul(sub(rest.get(p.id),p.position),.12);
   for(const q of neighbors.get(p.id)){
    const d=sub(q.position,p.position),dist=length(d),desired=length(sub(rest.get(q.id),rest.get(p.id)))*.94;
    if(dist>1e-9)force=add(force,mul(d,.10*(dist-desired)/dist));
   }
   const v=mul(add(p.velocity,force),.78);
   return {...p,position:add(p.position,v),velocity:v,energy:1/(1+length(force))};
  });
  const r=detectMeetings(before,a,contacts,++tick);contacts=r.contacts;events.push(...r.events);
  // Save compact coordinates, not pixels or triangles. The renderer can interpolate.
  const keyframe=t===0,points=[];for(const p of a){const quantized=[p.id,...p.position.map(v=>Math.round(v*1e5)/1e5)],last=lastPositions.get(p.id);if(keyframe||!last||quantized.some((v,i)=>v!==last[i])){points.push(quantized);lastPositions.set(p.id,quantized);}}movement.push({tick,keyframe,points});
 }
 return {agents:a,bonds,steps,tick,contacts,events,movement};
}
export function skinFormation(agents,{quality=18,blend=.18}={}){
 if(!agents.length)throw Error('formation needs material');
 const nodes=agents.map(a=>({position:a.position,size:[a.radius*2,a.radius*2,a.radius*2],angle:0}));
 const raw=roundedSurface(nodes,quality,blend,'source-agents'),vertices=[],triangles=[],seen=new Map();
 for(let i=0;i<raw.vertices.length;i+=9){
  const face=[];
  for(let j=0;j<3;j++){const p=raw.vertices.slice(i+j*3,i+j*3+3),key=p.map(x=>Math.round(x*1e7)).join(':');if(!seen.has(key)){seen.set(key,vertices.length);vertices.push(p);}face.push(seen.get(key));}
  if(new Set(face).size===3)triangles.push(face);
 }
 const radius=Math.max(.001,...vertices.map(v=>Math.hypot(v[0],v[2]))),height=Math.max(.001,2*Math.max(...vertices.map(v=>Math.abs(v[1]))));
 const mesh={vertices,triangles,radius,height,source:'Morph3D v17 smooth-union marching tetrahedra'};
 return {mesh,metrics:meshMetrics(mesh)};
}
