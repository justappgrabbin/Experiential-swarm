;(async()=>{
await load();
const el=n=>$('q'+n),engine=()=>qualityEngine(sys),cv=el('Canvas'),ctx=cv.getContext('2d');
let selected=null,g=[.14,.04,0,.6],d=0,drag=false,origin=0,audio=null,volume=null,plan=null,lock=false;
const value=n=>+el(n).value/100,num=x=>x.toFixed(3);
function view(q){
 selected=q;
 if(!q){el('Msg').textContent='Start with Sample A. The body is using a temporary resting response.';return}
 g=q.units.map((u,i)=>q.mesh[u].edges.find(e=>e.from===q.roles[i]&&e.to==='response '+q.pattern).weight);
 el('Name').textContent=q.label;
 el('Msg').textContent=(q.match?'Recognized '+q.match+'. ':'Learned '+q.label+'. ')+(q.relation==='weak coupling'?'Pressure and tone interact weakly.':'Tone '+q.relation+' the effect of pressure.')+' Try moving both sliders.';
 el('Data').replaceChildren(...q.roles.map((r,i)=>{let a=document.createElement('div');a.innerHTML='<span>'+r+'</span><b>'+num(g[i])+'</b>';return a}));
 el('Test').textContent='8 unseen steps · RMS error '+q.check.error.toExponential(2)+' · without interaction '+num(q.check.baseline);
 el('History').replaceChildren(...engine().rows().slice(-10).reverse().map(t=>{let a=document.createElement('button');a.className='link';a.textContent='↺ '+t.label;a.onclick=()=>view(t);return a}));
 el('Memory').textContent='Trial '+q.seq+' · '+q.units.length+' persistent units · '+Object.values(q.mesh).reduce((a,b)=>a+b.edges.length,0)+' learned links at this step';
 el('Log').textContent=JSON.stringify({entity:q.id,probeDriver:q.driver,probes:q.samples,verification:q.check,neuralOutput:q.neural,localMeshes:q.mesh,wordAssociations:sys.recognize('tone')},null,2)
}
el('Open').onclick=()=>{$('ql').hidden=true;el('Old').hidden=false;refresh();scrollTo(0,0)};
$('backQ').onclick=()=>{el('Old').hidden=true;$('ql').hidden=false;view(engine().latest());scrollTo(0,0)};
el('Ask').onclick=async()=>{
 const port=Number(el('Port').value),model=el('Model').value.trim();plan=null;
 if(!Number.isInteger(port)||port<1||port>65535||!model){el('LLM').textContent='Enter a valid port and model ID.';return}
 el('Ask').disabled=true;
 try{
 const r=await fetch('http://127.0.0.1:'+port+'/v1/chat/completions',{method:'POST',redirect:'error',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json'},body:JSON.stringify({model,temperature:0,max_tokens:80,messages:[{role:'system',content:'Select a first sensory test for a deforming body. Return only JSON {"first":0,"label":"phrase"}. 0 pressure, 1 tone, 2 interaction, 3 recovery. Use user words and prior measurements to suggest a label.'},{role:'user',content:JSON.stringify({phrase:el('Word').value,previousGains:selected?.gains})}]})});
 if(!r.ok)throw Error('HTTP '+r.status);const answer=JSON.parse((await r.json()).choices[0].message.content);
 if(!Number.isInteger(answer.first)||answer.first<0||answer.first>3||typeof answer.label!=='string')throw Error('Invalid plan');
 plan=answer;el('Word').value=answer.label.slice(0,45);el('LLM').textContent='Next first probe: '+['pressure','tone','together','recovery'][answer.first]+'. You can edit the suggested word.'
 }catch(e){el('LLM').textContent='Local model unavailable: '+e.message+'. Manual controls remain active.'}finally{el('Ask').disabled=false}
};
el('Learn').onclick=async()=>{
 if(lock)return;lock=true;el('Learn').disabled=true;
 try{
 const e=engine(),q=await e.learn(e.specimen(+el('Sample').value),el('Word').value,plan?.first??0,plan?'loopback LLM':'local');
 plan=null;el('Word').value='';el('LLM').textContent='No pending model plan.';view(q);refresh();
 try{await save();el('Save').textContent='Saved locally'}catch{el('Save').textContent='Session only · export history'}
 }catch(e){el('Msg').textContent=e.message}finally{lock=false;el('Learn').disabled=false}
};
el('Export').onclick=()=>download('Morphment-trials.json',JSON.stringify(engine().rows(),null,2),'application/json');
el('Sound').onclick=async()=>{
 if(audio){await audio.close();audio=null;volume=null;el('Sound').textContent='Hear tone';return}
 try{audio=new AudioContext();await audio.resume();let o=audio.createOscillator();volume=audio.createGain();volume.gain.value=.035*value('T');o.frequency.value=196;o.connect(volume).connect(audio.destination);o.start();el('Sound').textContent='Mute tone'}catch{el('Sound').textContent='Audio unavailable'}
};
function press(ev){el('P').value=Math.min(100,Math.max(0,25+(ev.clientY-origin)*.85))}
cv.onpointerdown=ev=>{drag=true;origin=ev.clientY;cv.setPointerCapture(ev.pointerId);press(ev)};
cv.onpointermove=ev=>{if(drag)press(ev)};
cv.onlostpointercapture=()=>{drag=false;el('P').value=0};
let prev=0,carry=0;
function draw(now){
 requestAnimationFrame(draw);if($('ql').hidden)return;
 let w=cv.clientWidth,h=cv.clientHeight,k=Math.min(2,devicePixelRatio),s=Math.min(w*.39,h*.48),t=now/1000;
 if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){cv.width=Math.round(w*k);cv.height=Math.round(h*k)}
 ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,w,h);
 const p=value('P'),v=value('T');if(volume)volume.gain.setTargetAtTime(v*.035,audio.currentTime,.03);
 carry+=Math.min(100,now-prev);prev=now;
 while(carry>=1000/30){d=qualityEngine(sys).step(g,d,p,v);carry-=1000/30}
 el('Def').textContent='Response '+num(d);el('PV').textContent=Math.round(100*p)+'%';el('TV').textContent=Math.round(100*v)+'%';
 ctx.save();ctx.translate(w/2,h*.45);ctx.scale(s,s);ctx.globalCompositeOperation='lighter';
 const b=.82+.24*d+.018*Math.sin(t*2),a=.72-.4*d,ripple=.025*v;
 function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 for(let i=0;i<130;i++)dot(Math.sin(i*34.23)*w/s*.49,Math.cos(i*17.21)*.98,.003+(i%5)*.0007,'#85a5e449');
 for(let j=0;j<64;j++){
  let phi=j*2.4+t*.19,z=Math.sin(phi),u=Math.cos(phi),col=j%4===0?'254,132,108':j%3===1?'175,105,250':'63,202,250';
  ctx.beginPath();ctx.lineWidth=(j%6===0?1.2:.65)/s;
  ctx.strokeStyle='rgba('+col+','+(.16+.1*z)+')';
  for(let i=0;i<=64;i++){
   let f=i/64,angle=f*1.88,rr=b*Math.sin(angle)*(1+ripple*Math.sin(9*phi+9*f+t*6)),x=rr*Math.cos(phi+.23*f),y=-a*Math.cos(angle)+.18*rr*z+.04*Math.sin(phi*8+t*2)*f**4;
   ctx.lineTo(x,y);if(i===64){ctx.stroke();dot(x,y,.006,'rgba('+col+',.6)');ctx.beginPath();ctx.moveTo(x,y);
    for(let l=1;l<40;l++){let m=l/40;ctx.lineTo(x*(1-.65*m)+m*.19*Math.sin(phi+t*1.4+5*m),y+m*(.34+.46*(.5+.5*Math.sin(j*7)))*(1-.4*d))}
    ctx.stroke()}
  }
 }
 for(let i=0;i<26;i++){
  let f=i/25*1.88;ctx.beginPath();ctx.ellipse(0,-a*Math.cos(f),b*Math.sin(f),.18*b*Math.sin(f),0,0,7);ctx.strokeStyle=i===25?'#79f9ff99':'#779cee24';ctx.lineWidth=.007;ctx.stroke()
 }
 let halo=ctx.createRadialGradient(0,0,0,0,0,.45);halo.addColorStop(0,'#fee4ae');halo.addColorStop(.15,'#fa715277');halo.addColorStop(1,'#ed286400');dot(0,0,.45,halo);
 if(selected)selected.units.forEach((id,i)=>{
  let angle=i*Math.PI/2+.7,x=Math.cos(angle)*b*.72,y=Math.sin(angle)*a*.57-.1;
  const color=['#75edff','#c5abff','#ffad85','#91ffe1'][i];
  ctx.strokeStyle=color;ctx.lineWidth=.004+.009*Math.abs(g[i]);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(x*.8,y*.2,x,y);ctx.stroke();
  selected.mesh[id].edges.forEach((e,j)=>{let X=x+.12*Math.cos(j*2.4+t*.3),Y=y+.12*Math.sin(j*2.4+t*.3);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=.003;ctx.stroke();dot(X,Y,.009,color)});
  dot(x,y,.024,color);ctx.fillStyle='#eefbff';ctx.textAlign='center';ctx.font='bold '+(11/s)+'px system-ui';ctx.fillText(selected.roles[i],x,y-.055)
 });
 ctx.restore()
}
view(engine().latest());el('Learn').disabled=false;requestAnimationFrame(draw)
})();
