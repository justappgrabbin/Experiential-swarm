import {DualTrial} from './adaptation.js'
import {layersOf} from './transition.js'
import * as C from './calculator.js'
import {paint,material,Stage,remember,refresh} from './realization.js'
import {readFile} from './reading.js'
export function install(S,params){
 const el=id=>document.getElementById(id),mem=new Map,cv=el('kinView'),ctx=cv.getContext('2d')
 const mode=()=>el('choice').value
 for(const id of ['choice','damping'])if([...el(id).options].some(o=>o.value===params.get(id)))el(id).value=params.get(id)
 let onset=0,focused,stage,offset=0,audio,out,bus,voices=[],rec,clock=0,last,frames=0,cost=0
 const say=s=>el('notice').textContent=s
 const key=u=>'hex.native.1/'+u.id+'/'+C.formatAddress(u.address)
 function apply(u,m){
  const a=m.occupied.state
  Object.assign(u.address,a,{longitude:a.lon%360});refresh(u)
  u.trans={state:a,context:m.occupied.context,last:m.events.length?{address:m.occupied.address,layers:layersOf(a.gate),why:m.events.at(-1).why}:null}
 }
 function prepare(u){
  if(mem.has(u.id))return mem.get(u.id)
  const a=u.address,k=key(u)
  let m=C.unit(k,a.planetary,a.longitude,7*u.id+1,a)
  try{const raw=localStorage.getItem(k);if(raw){const saved=C.PathMemory.restore(raw);if(saved.owner===k){m=saved;apply(u,m)}}}catch{say('Local path unavailable')}
  mem.set(u.id,m);return m
 }
 function time(){return audio?audio.currentTime:performance.now()/1000}
 function play(){
  for(const o of voices)o.stop();voices=[]
  if(!audio||!stage)return
  const t=audio.currentTime;onset=t
  for(const v of stage.p.voices){
   if(!v.amp)continue
   const o=audio.createOscillator(),g=audio.createGain()
   o.frequency.value=v.freq
   o.setPeriodicWave(audio.createPeriodicWave(new Float32Array([0,Math.sin(v.phase)]),new Float32Array([0,Math.cos(v.phase)])))
   g.gain.value=v.amp*.22
   o.connect(g).connect(out);o.start(t);voices.push(o)
  }
 }
 function show(m,i=m.events.length){
  focused=m;offset=i
  const a=m.seek(i),p=material(a.state,[1,1,1],stage?.p)
  if(!stage)stage=new Stage(p);else stage.change(p)
  play()
  el('historyNative').textContent=JSON.stringify({position:i,address:a.address,elapsed:C.maya.places(i),echo:m.events[i-1]?.echo,why:m.events[i-1]?.why},null,2)
 }
 function advance(){
  if(mode()==='legacy')return
  const units=S.units.filter(u=>!u.broken&&u.address?.longitude!=null&&u.address.planetary&&u.address.gate)
  const promises=new Map(units.map(u=>[u.id,{offer:u.provide??C.kinds,accept:u.use??C.kinds}]))
  const snapshots=new Map(units.map(u=>[u.id,prepare(u).witness()]))
  const offers=new Map(units.map(u=>[mem.get(u.id).owner,promises.get(u.id).offer]))
  let hits=0,edges=0,pick
  for(const u of units){
   const m=mem.get(u.id),neighbors=u.bonds.map(b=>snapshots.get(b.a===u.id?b.b:b.a)).filter(Boolean)
   const a=m.occupied.state,lead=a.dimension==='Space'?(m.occupied.context.leading||S.leader):a.dimension
   const projection=C.project(a,[lead==='Space'?'Movement':lead,'Space'],neighbors.map(w=>C.mask(w.gate)))
   m.observe({health:u.health},neighbors,{lead,orders:projection.map(d=>d.order)})
   edges+=neighbors.length
   const options={damping:el('damping').value,rule:mode()==='trace'?'endpoint':mode()}
   let e
   if(mode()==='weighted'){
    const r=C.plan(m,null,{...options,selection:'weighted'})
    e=m.complete(r)
    if(!e)m.occupied={...m.occupied,state:r.state,context:r.context}
   }else e=C.encounter(m,neighbors.map(peer=>({peer,direct:true,offer:offers.get(peer.owner),accept:promises.get(u.id).accept})),options)
   if(e?.ref){
    apply(u,m);hits++;pick=m;window.nativeHex?.onComplete?.(m)
    try{localStorage.setItem(m.owner,m.save())}catch{say('Storage full. New history is in memory only.')}
   }
  }
  if(units.length)show(pick||focused||mem.get(units[0].id))
  el('report').textContent=units.length+' units · '+edges/2+' bonds · '+hits+' completed · '+(units.length-hits)+' held'+(focused?' · gate '+focused.occupied.gate:'')
  return hits
 }
 function draw(){
  const t=time()
  if(stage){
   const start=performance.now()
   clock+=Math.max(0,Math.min(.08,t-(last??t)));const f=stage.seek(clock);if(audio)f.phase=((t-onset)*stage.p.pulse)%1
   paint(ctx,stage,f)
   frames++;cost+=performance.now()-start
  }
  last=t;requestAnimationFrame(draw)
 }
 el('contact').onclick=advance
 el('choice').onchange=()=>{if(mode()==='legacy'||window.__lastMode==='legacy'){const url=new URL(location.href);url.searchParams.set('choice',mode());location.href=url.href}}
 window.__lastMode=mode()
 el('prior').onclick=()=>{if(focused)show(focused,Math.max(0,offset-1))}
 el('nowNative').onclick=()=>{if(focused)show(focused)}
 el('visit').onclick=()=>say(JSON.stringify(remember([...mem.values()].map(m=>material(m.occupied.state)))))
 el('fitNative').onclick=()=>{
  const states=[...mem.values()].map(m=>m.occupied.state)
  if(!focused||states.length<3)return say('Meet three units first')
  const study=new DualTrial(states.map(s=>({mask:C.mask(s.gate),rgb:material(s).rgb.map(x=>x/255)})))
  let result
  for(let i=0;i<10;i++)result=study.step(stage.p.rgb,(m,r)=>material({...stage.p.state,gate:C.gate(m)},r).rgb)
  say('Local RGB residuals · '+result.map(x=>x.loss).join(' / '))
 }
 el('readNative').onclick=()=>{
  const text=el('documentNative').value
  const reader=new C.MapReader('local').read(text)
  readFile(S,{path:'native.txt',text})
  el('structureNative').textContent=reader.nodes.size+' topics · repeated names\n'+[...reader.index].filter(([k,v])=>k.trim()&&v.length>1).map(([k,v])=>k+' '+v.length).join('\n')
 }
 function enable(){
  if(!audio){audio=new AudioContext();out=audio.createGain();bus=audio.createMediaStreamDestination();out.connect(bus);out.connect(audio.destination);out.gain.value=0;last=null;play()}
  audio.resume()
 }
 el('voiceNative').onclick=()=>{enable();out.gain.value=1-out.gain.value;el('voiceNative').textContent=out.gain.value?'Sound on':'Sound off'}
 el('captureNative').onclick=()=>{
  if(rec?.state==='recording'){rec.stop();return}
  try{
   enable();out.gain.value=1;el('voiceNative').textContent='Sound on'
   const stream=cv.captureStream(30);stream.addTrack(bus.stream.getAudioTracks()[0])
   const chunks=[],r=rec=new MediaRecorder(stream)
   r.ondataavailable=e=>chunks.push(e.data)
   r.onstop=()=>{el('captureNative').textContent='Record';const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));a.download='HexaSwarm.'+(r.mimeType.includes('mp4')?'mp4':'webm');a.textContent='Save clip';el('notice').replaceChildren(a);stream.getVideoTracks()[0].stop()}
   r.start();el('captureNative').textContent='Stop recording'
  }catch(err){say(err.message)}
 }
 requestAnimationFrame(draw)
 return window.nativeHex={mode,advance,mem,current:()=>focused,stats:()=>({frames,cost,clock,time:audio?.currentTime}),show}
}
