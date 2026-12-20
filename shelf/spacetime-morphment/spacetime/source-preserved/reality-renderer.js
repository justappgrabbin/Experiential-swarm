(()=>{'use strict';
const {LivingSubstrate}=globalThis.SynthiaLivingSubstrate??{};
const {RealityProjection,VIEW_IDENTITIES,LEVELS}=globalThis.SynthiaReality??{};
const $=id=>document.getElementById(id),canvas=$('canvas'),ctx=canvas.getContext('2d');
const storageKey='SWARM_OS_reality_projection_checkpoint_v1';
let runtime,model,points=[],level=1,running=true,lastTick=0,lastSave=0,notice='';
let W=800,H=600,DPR=1,mouse=null,drag=false,yaw=.16,pitch=.2;
const display=new Map(),palette=Object.fromEntries(VIEW_IDENTITIES.map(x=>[x.name,x]));
let audioCtx=null,voices=[],soundEnabled=false;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const rgba=(rgb,a=1)=>`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
const projected=(p,z=0)=>({x:(p.x+1)/2*W,y:(1-p.y)/2*H,z});
function tell(x){notice=x;$('notice').textContent=x;}
function open(){try{const saved=localStorage.getItem(storageKey);runtime=saved?LivingSubstrate.restore(JSON.parse(saved)):new LivingSubstrate();}
 catch(e){runtime=new LivingSubstrate();tell('Local storage could not be restored: '+e.message);}
 model=new RealityProjection(runtime,{initialize:true,particleCount:200});updatePoints();
}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(runtime.checkpoint()));}catch(e){tell('Local browser storage unavailable or full. Use Export checkpoint to preserve append-only history.');}}
function updatePoints(){points=model.frame();for(const p of points)if(!display.has(p.id))display.set(p.id,{...p.point});}
function resize(){DPR=clamp(window.devicePixelRatio||1,1,2);W=window.innerWidth;H=window.innerHeight;
 canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);}
function point(p){const d=display.get(p.id)||p.point;d.x+=(p.point.x-d.x)*.22;d.y+=(p.point.y-d.y)*.22;return projected(d,p.z);}
function clear(alpha=1){ctx.fillStyle=`rgba(1,3,3,${alpha})`;ctx.fillRect(0,0,W,H);}
function backdrop(){ctx.strokeStyle='#082319';ctx.lineWidth=.6;const s=Math.max(27,Math.min(W,H)/14);
 for(let x=0;x<W;x+=s){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
 for(let y=0;y<H;y+=s){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}}
function ascii(){
 clear();const cw=W<520?8:9,ch=W<520?11:12,cols=Math.max(8,Math.floor(W/cw)),rows=Math.max(8,Math.floor(H/ch));
 const field=new Float32Array(cols*rows);
 for(const p of points){if(!p.active)continue;const q=point(p),col=Math.floor(q.x/cw),row=Math.floor(q.y/ch);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   const x=col+dx,y=row+dy;if(x<0||x>=cols||y<0||y>=rows)continue;
   field[y*cols+x]+=(dx===0&&dy===0?1:.18)*p.energy;}}
 ctx.font=`${ch-2}px monospace`;ctx.textBaseline='top';let bits=0;
 const chars=' .:-=+*#%@';
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const e=field[r*cols+c];if(e<.09)continue;
  const isBinary=e>.98;const chx=isBinary?(e>1.65?'1':'0'):chars[Math.min(chars.length-1,Math.max(1,Math.floor(e*6)))];
  if(isBinary)bits++;ctx.fillStyle=isBinary?'#abffc9':'rgba(58,223,129,.72)';ctx.fillText(chx,c*cw,r*ch);}
 ctx.fillStyle='#8eb8a2';ctx.font='11px monospace';ctx.fillText(`BINARY CELLS ${bits} · calculated from density/energy · same ${points.length} identities`,10,H-142);
}
function unicode(){clear(.96);backdrop();
 const active=points.filter(p=>p.active);
 ctx.lineWidth=.55;
 for(let i=0;i<active.length;i++){
  const a=point(active[i]);for(let j=i+1;j<active.length;j++){
   const b=point(active[j]),d=Math.hypot(b.x-a.x,b.y-a.y);
   if(d<52){ctx.strokeStyle=rgba(active[i].rgb,(1-d/52)*.18);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
  }
 }
 for(const p of active){const a=point(p);ctx.fillStyle=rgba(p.rgb,clamp(.4+p.energy*.6,0,1));ctx.font=`${Math.round(12+p.energy*10)}px monospace`;ctx.fillText(p.glyph,a.x,a.y);}
}
function sound(){clear();backdrop();const x=W/2,y=H/2,rmax=Math.min(W,H)*.35;
 for(let i=0;i<VIEW_IDENTITIES.length;i++){
  const identity=VIEW_IDENTITIES[i],list=points.filter(p=>p.dimension===identity.name),avg=list.reduce((s,p)=>s+p.energy,0)/(list.length||1);
  const r=rmax*(.18+i*.18)+Math.sin(performance.now()*.001*(i+1))*10;
  ctx.lineWidth=1.2;ctx.strokeStyle=rgba(identity.rgb,.25+avg*.35);
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();
  const angle=(i/5)*2*Math.PI-Math.PI/2;ctx.fillStyle=rgba(identity.rgb,.85);
  ctx.font='11px monospace';ctx.fillText(identity.term.toUpperCase(),x+Math.cos(angle)*r-30,y+Math.sin(angle)*r);
 }
 ctx.fillStyle='#a8ffd2';ctx.font='12px monospace';ctx.fillText(soundEnabled?'PROCEDURAL SONIFICATION ACTIVE':'SONIFICATION MUTED · tap ENABLE SOUND',10,H-145);
 updateAudio();
}
function parallax(){clear();backdrop();const layers=[[],[],[]];
 for(const p of points)if(p.active)layers[clamp(Math.floor((p.z+1)*1.5),0,2)].push(p);
 for(let layer=0;layer<3;layer++){
  const depth=(layer+1)/3,shift=(layer-1)*18;
  const list=layers[layer];ctx.lineWidth=.65;
  for(const p of list){const a=point(p),x=W/2+(a.x-W/2)*(0.65+.21*depth)+shift,y=H/2+(a.y-H/2)*(0.65+.21*depth)+shift*.5;
   ctx.fillStyle=rgba(p.rgb,.35+depth*.4);ctx.font=`${9+layer*3}px monospace`;ctx.fillText(p.glyph,x,y);
  }
  ctx.fillStyle=`rgba(160,230,185,${.35+depth*.3})`;ctx.font='10px monospace';ctx.fillText(`DEPTH PLANE ${layer+1} · ${list.length} particles`,12,H-164+14*layer);
 }
}
function transform(pt,z){const x=pt.x,y=pt.y;
 const px=x*Math.cos(yaw)-z*Math.sin(yaw),pz=x*Math.sin(yaw)+z*Math.cos(yaw);
 const py=y*Math.cos(pitch)-pz*Math.sin(pitch),depth=y*Math.sin(pitch)+pz*Math.cos(pitch);
 const scale=2.1/(2.9-depth);return {x:W/2+px*W*.39*scale,y:H/2-py*H*.41*scale,z:depth,scale};}
function reality(){clear(.29);const zlist=points.filter(p=>p.active).map(p=>({p,t:transform(display.get(p.id)||p.point,p.z)}));
 zlist.sort((a,b)=>a.t.z-b.t.z);
 for(const {p,t} of zlist){const trail=p.trail;
  if(trail.length>1){ctx.beginPath();for(let i=0;i<trail.length;i++){
   const prev=transform(trail[i],p.z);if(i===0)ctx.moveTo(prev.x,prev.y);else ctx.lineTo(prev.x,prev.y);
  }ctx.lineWidth=.7;ctx.strokeStyle=rgba(p.rgb,.22);ctx.stroke();}
  const size=clamp(2.2*t.scale*(.6+p.energy),1.2,8);ctx.fillStyle=rgba(p.rgb,clamp(.25+.52*t.scale,.2,1));
  ctx.beginPath();ctx.arc(t.x,t.y,size,0,Math.PI*2);ctx.fill();}
 ctx.strokeStyle='#3e785b';ctx.lineWidth=1;
 const center=transform({x:0,y:0},0);for(const [point3,txt] of [[{x:1,y:0},'REF X'],[{x:0,y:1},'REF Y']]){
  const b=transform(point3,0);ctx.beginPath();ctx.moveTo(center.x,center.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.fillStyle='#7bae96';ctx.font='10px monospace';ctx.fillText(txt,b.x,b.y);}
 ctx.fillStyle='#9dbca8';ctx.font='11px monospace';ctx.fillText('PERSPECTIVE: canonical XY + derived display depth (not a 5D coordinate)',10,H-143);
}
function hud(){const journal=runtime.swarm.journal.entries;
 $('stats').textContent=`Frame ${model.tick} | View ${level}/5: ${LEVELS[level-1]} | Particles ${points.length} | History ${journal.length}`;
 $('readout').textContent=VIEW_IDENTITIES.map(d=>`${d.vowel}:${d.name.slice(0,3).toUpperCase()}=${points.filter(p=>p.dimension===d.name).length}`).join('  ');
}
function draw(now){ctx.setTransform(DPR,0,0,DPR,0,0);
 if(running&&now-lastTick>260){try{model.step({attractor:mouse?.active?mouse.point:null,strength:.025});updatePoints();hud();}
  catch(e){running=false;$('run').textContent='Resume';tell('Movement paused: '+e.message);}lastTick=now;}
 if(now-lastSave>12000){save();lastSave=now;}
 switch(level){case 1:ascii();break;case 2:unicode();break;case 3:sound();break;case 4:parallax();break;case 5:reality();break;}
 requestAnimationFrame(draw);
}
function stopSound(){for(const v of voices)if(audioCtx)v.gain.gain.setTargetAtTime(0,audioCtx.currentTime,.035);}
function updateAudio(){if(!audioCtx||!soundEnabled||level!==3)return;
 for(let i=0;i<5;i++){
  const d=VIEW_IDENTITIES[i],list=points.filter(p=>p.dimension===d.name),avg=list.reduce((s,p)=>s+p.energy,0)/(list.length||1);
  const voice=voices[i];voice.osc.frequency.setTargetAtTime(165+i*83+avg*65,audioCtx.currentTime,.08);
  voice.gain.gain.setTargetAtTime(.006+.004*avg,audioCtx.currentTime,.08);
 }}
async function toggleSound(){
 if(soundEnabled){soundEnabled=false;stopSound();$('audio').textContent='Enable sound';return;}
 try{if(!audioCtx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio unavailable');audioCtx=new AC();
   for(let i=0;i<5;i++){const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type=['sine','triangle','sine','sawtooth','triangle'][i];gain.gain.value=0;osc.connect(gain);gain.connect(audioCtx.destination);osc.start();voices.push({osc,gain});}}
 await audioCtx.resume();soundEnabled=true;$('audio').textContent='Mute sound';
 runtime.swarm.journal.append('renderer-sonification',{source:'user-initiated procedural output',notObservation:true});hud();
 }catch(e){tell('Could not start sound: '+e.message);}
}
function switchLevel(i){level=i;document.querySelectorAll('[data-level]').forEach(b=>b.classList.toggle('active',Number(b.dataset.level)===i));if(i!==3)stopSound();if(level===5)tell('3D is a perspective of recorded XY + visual depth; it does not invent source 5D coordinates.');else tell('Switching levels preserves the same identities and canonical history.');}
function download(){const blob=new Blob([JSON.stringify(runtime.checkpoint(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='swarm-os-reality-journal.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
for(const b of document.querySelectorAll('[data-level]'))b.addEventListener('click',()=>switchLevel(Number(b.dataset.level)));
$('run').addEventListener('click',()=>{running=!running;$('run').textContent=running?'Pause':'Resume';});
$('step').addEventListener('click',()=>{try{model.step();updatePoints();hud();}catch(e){tell(e.message);}});
$('audio').addEventListener('click',toggleSound);
$('form').addEventListener('click',()=>{const prior=running;running=false;try{const out=model.optimizeRing();updatePoints();hud();tell(`Real shape optimizer: ${out.action} · error ${out.before?.toFixed(4)??'stable'} → ${out.after?.toFixed(4)??'stable'}`);save();}
 catch(e){tell('Optimization failed: '+e.message);}finally{running=prior;}});
$('export').addEventListener('click',download);
$('file').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;
 try{const cp=JSON.parse(await file.text());runtime=LivingSubstrate.restore(cp);model=new RealityProjection(runtime,{initialize:true,particleCount:200});display.clear();updatePoints();hud();save();tell('Verified source journal restored.');}
 catch(err){tell('Checkpoint rejected: '+err.message);}e.target.value='';});
function inputPosition(e){const r=canvas.getBoundingClientRect();return {x:clamp((e.clientX-r.left)/r.width*2-1,-1,1),y:clamp(1-(e.clientY-r.top)/r.height*2,-1,1)};}
canvas.addEventListener('pointerdown',e=>{drag=true;mouse={active:true,point:inputPosition(e),x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag)return;if(level===5&&mouse){yaw+=(e.clientX-mouse.x)*.006;pitch=clamp(pitch+(e.clientY-mouse.y)*.004,-1.2,1.2);}mouse={active:true,point:inputPosition(e),x:e.clientX,y:e.clientY};});
for(const name of ['pointerup','pointercancel'])canvas.addEventListener(name,()=>{drag=false;mouse=null;});
window.addEventListener('resize',resize);
try{if(!LivingSubstrate||!RealityProjection)throw Error('Source-backed bundle missing');open();resize();hud();requestAnimationFrame(draw);}
catch(e){$('stats').textContent='Startup failure: '+e.message;}
})();
