from pathlib import Path
s=Path('Morphment-Relationships.html').read_text()
def edit(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
edit('synthia-morphment-relations-v1','synthia-morphment-41-v1')
edit('<h1>Morphment</h1><details open id="relationLab"', '''<h1>Morphment</h1>
<style>#path41{background:linear-gradient(120deg,#102e35,#171932);padding:14px;border-radius:18px;border:1px solid #305160}#path41 .bar button{flex:1;padding:6px 2px;min-height:52px;font-size:12px}#path41 button[aria-pressed=true]{background:#16444b;border-color:#5a999d;color:#acf7ee}#path41 button.active{box-shadow:0 0 0 2px #ffc585;color:#ffdfbb}#ql button:disabled{opacity:.55}#path41 #stage41{font-size:14px;color:#fff;min-height:40px;margin:10px 0 0}</style>
<section id="path41"><b>41 · Contraction</b>　<small>Root / Sensing</small>
<p>One sample per encounter. Tap a partner to pause or restore the path.</p>
<div class="bar"><button disabled aria-pressed="true" id="gate41">41<br>Start</button><button aria-pressed="true" id="gate30">30<br>Desire</button><button aria-pressed="true" id="gate36">36<br>Crisis</button><button aria-pressed="true" id="gate35">35<br>Change</button></div>
<p id="stage41" role="status">Preparing the body…</p>
<details><summary>How this simulation works</summary><p>41 selects one of three possible encounters. 30 focuses testing on that sample. 36 checks the prediction against eight further observations. 35 expresses the verified response. A missing gate pauses the run before the journal changes.</p><p>The pairs 41–30 and 36–35 form channels. 30 and 36 share the Solar Plexus. The sequence is a software interpretation. The explorer below is independent. Its line selector changes a hexagram, not the active path.</p></details></section>
<details id="relationLab"''')
edit("g=pick('Gate',64,1),l=pick('Line',6,1),h=pick('Other gate',64,8)","g=pick('Gate',64,41),l=pick('Line',6,1),h=pick('Other gate',64,30)")
edit("? ' · Inspiration / Knowing':'')".replace('? ','?'),"? ' · Inspiration / Knowing':([i,k].sort((a,b)=>a-b).join()==='30,41'?' · Recognition / Sensing':([i,k].sort((a,b)=>a-b).join()==='35,36'?' · Transitoriness / Sensing':'')))")
edit('Teach the Swarm how a surface responds. Try A, then B, then A again.','Try A, B, then A again. Drag the body after each encounter.')
edit("driver='local'){","driver='local',cycle=null){")
edit('  const check=verify(sense,gains);','  if(cycle)await cycle.stage(36);\n  const check=verify(sense,gains);')
edit('  const past=rows()', '  if(cycle)await cycle.stage(35);\n  const past=rows()')
edit('const trial={id,seq,source:food.id','const trial={...(cycle?{encounter:cycle.record}:{}),id,seq,source:food.id')
edit('entity:q.id,probeDriver','entity:q.id,encounter:q.encounter,probeDriver')
edit("el('Learn').onclick=async()=>{", """const route=[41,30,36,35],keyGate=n=>$('gate'+n),status41=$('stage41');
let phase=0;
const sampleName=()=>el('Sample').selectedOptions[0].textContent;
function mark(n,msg){phase=n;for(const x of route)keyGate(x).classList.toggle('active',x===n);status41.textContent=msg}
function ready(){
 if(lock)return;
 const missing=route.find(n=>keyGate(n).getAttribute('aria-pressed')==='false');
 el('Learn').textContent=missing?'Waiting for '+missing:'Start at 41';
 el('Learn').disabled=!!missing;
 mark(41,missing?'Gate '+missing+' is missing. Restore it to begin. The previous body stays intact.':'Three possibilities · '+sampleName()+' selected for the next encounter.');
}
for(const n of route.slice(1))keyGate(n).onclick=()=>{if(lock)return;const b=keyGate(n);b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));ready()};
el('Sample').onchange=ready;
function freeze(on){for(const b of [...route.slice(1).map(keyGate),el('Learn'),el('Sample'),el('Open'),el('Ask'),el('Word')])b.disabled=on;for(const b of el('History').children)b.disabled=on}
el('Learn').onclick=async()=>{""")
edit("if(lock)return;lock=true;el('Learn').disabled=true;","""if(lock||el('Learn').disabled)return;lock=true;freeze(true);
 const sample=sampleName(),index=+el('Sample').value;
 const cycle={record:{sample,possibilities:Array.from(el('Sample').options,o=>o.text),path:[]},async stage(n){
 if(route[this.record.path.length]!==n)throw Error('Unexpected gate order');
 this.record.path.push(n);
 mark(n,({41:'41 · Contracting three possibilities to '+sample,30:'30 · Probing pressure and tone at three scales',36:'36 · Testing the response on eight unseen steps',35:'35 · Verified. Applying the response to the body'})[n]);
 await new Promise(done=>setTimeout(done,420))
 }};""")
edit("const e=engine(),q=await e.learn(e.specimen(+el('Sample').value),","await cycle.stage(41);await cycle.stage(30);const e=engine(),q=await e.learn(e.specimen(index),")
edit("plan?'loopback LLM':'local');","plan?'loopback LLM':'local',cycle);mark(35,'35 · '+sample+' · '+(q.match?'Recognized ':'Learned ')+q.label+' · Ready for another encounter.');")
edit("el('Msg').textContent=e.message}finally{lock=false;el('Learn').disabled=false}","el('Msg').textContent=e.message;mark(41,'Encounter interrupted. Start again at 41.')}finally{lock=false;freeze(false)}")
edit("ctx.scale(s,s);ctx.globalCompositeOperation","const focus=lock?({41:.69,30:.78,36:.9,35:1}[phase]):1;ctx.scale(s*focus,s*focus);ctx.globalCompositeOperation")
edit("view(engine().latest());el('Learn').disabled=false;requestAnimationFrame(draw)","view(engine().latest());ready();requestAnimationFrame(draw)")
Path('Morphment-41.html').write_text(s)
