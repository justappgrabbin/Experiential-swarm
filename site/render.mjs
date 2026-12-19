// Offline verification equivalent to the canvas paint path. Node proof only.
import {createRequire} from 'node:module'
import fs from 'node:fs'
import {unit,plan,encounter,kinds} from './calculator.js'
import {Stage,paint,material} from './realization.js'
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const canvas=createCanvas(240,240),ctx=canvas.getContext('2d')
const u=unit('A','Sun',10.1),fps=25,rate=48000
const v=fs.openSync('evidence/render.rgba','w'),w=fs.openSync('evidence/audio.f32','w')
let stage=new Stage(material(u.occupied.state)),ms=0,frames=0,events=[]
for(let i=0;i<150;i++){
 if(i%25===0){
  const c=plan(u).survivors[0]
  if(c){
   // Synthetic informant for deterministic projection coverage, not autonomous selection.
   const peer=unit('stimulus'+i,'Moon',0,1,{gate:c.gate}).witness()
   const e=encounter(u,[{direct:true,peer,offer:[c.kind],accept:kinds}])
   events.push([i,i*rate/fps,e.after.address])
   stage.change(material(e.after.state,[1,1,1],stage.p))
  }
 }
 const t=performance.now(),f=stage.seek(i/fps);f.phase=(i%25)/25*stage.p.pulse
 paint(ctx,stage,f);ms+=performance.now()-t;frames++
 fs.writeSync(v,ctx.getImageData(0,0,240,240).data)
 const samples=Float32Array.from({length:rate/fps},(_,j)=>{
  const time=(i%25*rate/fps+j)/rate
  return stage.p.voices.reduce((x,y)=>x+.22*y.amp*Math.sin(2*Math.PI*time*y.freq+y.phase),0)*Math.min(1,time*100,(1-time)*100)
 })
 fs.writeSync(w,samples)
}
fs.closeSync(v);fs.closeSync(w)
console.log({frames,ms,events,kinTicks:stage.ticks})
