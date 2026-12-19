import {mask,changed,recognise} from './calculator.js'
import {soundOf,shapeOf,bitsOf,sectionsOf,opcodeOf} from './living.js'
import {radialGeometry,colorFromSound,hslToRgb} from './expression.js'
import {VectorFormation} from './vectors.js'
import {recognise as scene,retain} from './scenes.js'
export function refresh(u){
 const a=u.address,s=soundOf(a)
 Object.assign(u,{sound:s,bits:bitsOf(a),sections:sectionsOf(a),shape:shapeOf(s),color:colorFromSound(s),opcode:opcodeOf(a)})
}
// Trial transducer, no historical pitch or colour assignments.
export function material(state,reception=[1,1,1],old){
 const snd=soundOf(state),offered=hslToRgb(colorFromSound(snd))
 const rgb=offered.map((v,i)=>Math.round(v*reception[i]*state.color/6))
 const pulse=state.tone/6,voices=snd.voices.map(v=>({...v,freq:v.freq*(snd.f0/(snd.voices[0].freq||1)),phase:(state.tone-1)*Math.PI/3}))
 const weights=voices.map(v=>6*v.amp),points=radialGeometry(weights,.32)
 const edges=points.map((p,i)=>[i,(i+1)%6]).filter(([i])=>weights[i]||state.line===i+1)
 const vertices=points.map((p,i)=>old?.vertices[i].r===p.r?old.vertices[i]:p)
 return {state,offered,rgb,pulse,voices,edges,vertices,changes:old?changed(mask(old.state.gate),mask(state.gate)):[1,2,3,4,5,6]}
}
export function reverseShape(vertices,addresses){
 return recognise({lines:vertices.flatMap(({r,line})=>Math.min(Math.abs(r-.32),Math.abs(r-.112))<1e-6?[[line,r>.2?1:0]]:[])},addresses)
}
export function remember(parts,hint='native'){
 const enc={cells:parts.map((p,i)=>({hex:mask(p.state.gate),cx:i%8,cy:i>>3,color:p.rgb.reduce((n,v)=>n*16+(v>>4),0)}))}
 const s=scene(enc,hint)
 const delta=enc.cells.map(c=>({cell:c.cx+','+c.cy,want:c.hex,wantColor:c.color}))
 const lineChanges=delta.reduce((n,p)=>n+changed(s.cells[p.cell]?.[0]??0,p.want).length,0)
 return {known:s.known,lineChanges,...retain(s,delta,enc,hint)}
}
export class Stage{
 constructor(projection,law='elastic'){
  this.p=projection
  this.nodes=projection.vertices.map(p=>({x:.5+p.x,y:.5+p.y,target:{x:.5+p.x,y:.5+p.y}}))
  this.law=law;this.form=new VectorFormation(this.nodes,law);this.ticks=0
 }
 change(p){
  for(const line of p.changes){
   const i=line-1,v=p.vertices[i],n=this.nodes[i]
   n.target={x:.5+v.x,y:.5+v.y}
   if(this.form.mech)this.form.m[i].home=[n.target.x,0,1-n.target.y]
  }
  this.p=p
 }
 seek(t){
  const goal=Math.floor(t*1e6/8000)
  if(goal<this.ticks)throw Error('restore checkpoint before reverse seek')
  while(this.ticks<goal){this.form.step(.008);this.ticks++}
  return {time:t,phase:(t*this.p.pulse)%1,positions:this.nodes.map(n=>[n.x,n.y]),orientation:this.form.m.map(a=>a.kin?.q?.slice())}
 }
}

export function paint(ctx,stage,f){
   ctx.fillStyle='#101b24';ctx.fillRect(0,0,240,240)
   const p=stage.p
   ctx.strokeStyle='rgb('+p.rgb.join(',')+')';ctx.lineWidth=6
   ctx.beginPath()
   for(const [i,j] of p.edges){
    const [x,y]=f.positions[i],[a,b]=f.positions[j]
    ctx.moveTo(x*240,y*240);ctx.lineTo(a*240,b*240)
   }
   ctx.stroke()
   f.positions.forEach(([x,y],i)=>{ctx.fillStyle=i+1===p.state.line?'#ffca87':'#a9efda';ctx.beginPath();ctx.arc(x*240,y*240,5+3*Math.cos(f.phase*2*Math.PI+p.voices[i].phase),0,7);ctx.fill()})
}
