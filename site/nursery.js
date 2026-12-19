import {Society,predict,nextWord} from './society.js'
export function nursery(root){
 const key='hex.society.1'
 const el=tag=>document.createElement(tag)
 root.innerHTML=`<style>
 .nursery{font:15px/1.45 system-ui;color:#e9f5f3;background:#101923;margin:auto;max-width:670px;padding:18px;border-radius:16px}
 .nursery *{box-sizing:border-box}.nursery h2{font-size:26px;letter-spacing:-1px;margin:0}.nursery small,.nursery p{color:#afc5cd}
 .nursery button,.nursery input,.nursery select,.nursery textarea{font:inherit;background:#192a39;border:1px solid #395262;border-radius:12px;padding:10px;color:inherit;max-width:100%}
 .nursery textarea{width:100%;display:block;margin:10px 0}.nursery button{cursor:pointer}.nursery .prime{background:#a6f1cb;color:#152332;font-weight:600}
 .nursery nav{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:10px 0}
 .nursery output{display:block;overflow-wrap:anywhere;color:#ace7da}
 .nursery pre{white-space:pre-wrap;word-break:break-word;font:13px/1.6 monospace;overflow:auto;max-height:240px}
 .nursery canvas{width:100%;max-height:290px;aspect-ratio:2;display:block;background:#0b131d;border-radius:18px}
 .nursery details{padding:10px 0;border-top:1px solid #304759}
 </style>
 <section class="nursery">
 <small>HEXA / LOCAL MESH</small><h2>First encounters</h2>
 <p id="count"></p><canvas width="900" height="450" aria-label="Mesh connections. Gold links have tested predictions."></canvas>
 <nav><select aria-label="Unit" id="who"></select><label><input type="checkbox" id="offer"> Share</label><label><input type="checkbox" id="accept"> Receive</label></nav>
 <output id="view"></output>
 <nav><select id="kind" aria-label="Material"><option value="text">Read text</option><option value="pair">Observe changes</option></select><input id="topic" aria-label="Study" value="study" size="12" maxlength="60"></nav>
 <small id="tip"></small>
 <textarea rows="4" aria-label="Observations"></textarea>
 <input type="file" accept=".txt,.md,.csv" aria-label="Read a local file">
 <nav><button class="prime" id="feed">Observe</button><button id="turn">One round</button><button id="run">Run until quiet</button></nav>
 <output aria-live="polite" id="note"></output>
 <nav><input id="query" placeholder="Try something new" aria-label="Prediction input"><button id="ask">Predict</button></nav>
 <output id="answer"></output>
 <details><summary>Local evidence</summary><pre id="facts"></pre></details>
 <details><summary>Tests, births and corrections</summary><pre id="events"></pre></details>
 <details><summary>Memory and safeguards</summary>
 <p>Work stays on this device. Local storage may be unavailable. A journal contains your original input. Replay rebuilds the mesh. A new unit begins empty. Two parents must agree to exchange and pass a fresh observation. The population is capped at 24.</p>
 <nav><button id="save">Export journal</button><button id="undo">Undo last reading</button><button id="reset">Start empty</button></nav>
 <label>Restore journal <input type="file" id="load" accept=".json"></label></details></section>`
 const $=id=>root.querySelector('#'+id),area=root.querySelector('textarea'),file=root.querySelector('input[type=file]')
 let s=new Society(),id=0,timer=null,source='typed',persist=true
 const note=t=>$('note').textContent=t
 try{const raw=localStorage.getItem(key);if(raw)s=Society.restore(raw)}catch{persist=false;note('Storage unavailable. Export your journal before closing.')}
 const topic=()=>$('topic').value.trim()||'study'
 function draw(){
  const c=root.querySelector('canvas').getContext('2d'),n=s.units.length
  c.clearRect(0,0,900,450)
  const pos=i=>[450+330*Math.sin(i*2*Math.PI/n),225-167*Math.cos(i*2*Math.PI/n)]
  for(const [edge,stats] of s.links){
   const [a,b]=edge.split('/').map(Number)
   c.strokeStyle=stats.failed?'#ef9687':stats.success?'#f6bc67':stats.shared?'#5d9caa':'#304656'
   c.lineWidth=stats.success?5:2;c.beginPath();c.moveTo(...pos(a));c.lineTo(...pos(b));c.stroke()
  }
  for(const u of s.units){
   const [x,y]=pos(u.id)
   c.beginPath();c.arc(x,y,n>14?17:29,0,Math.PI*2)
   c.fillStyle=u.seen.size?'#a6f1cb':'#253949';c.fill()
   if(u.id===id){c.strokeStyle='#fff';c.lineWidth=4;c.stroke()}
   c.fillStyle=u.seen.size?'#0b131d':'#daf3fc';c.textAlign='center';c.font='bold 22px system-ui';c.fillText(u.id+1,x,y+7)
  }
 }
 function stop(){clearInterval(timer);timer=null;$('run').textContent='Run until quiet'}
 function render(save=true){
  if(!s.units[id])id=0
  const u=s.units[id],m=u.models.get(topic())
  $('count').textContent=s.units.length+' units · '+s.links.size+' links · Round '+s.clock
  $('who').replaceChildren(...s.units.map(x=>new Option('Unit '+(x.id+1),x.id)))
  $('who').value=id;$('offer').checked=u.offer;$('accept').checked=u.accept
  $('view').textContent=u.seen.size+' observations · '+[...u.seen.values()].filter(f=>f.via===null).length+' direct · '+u.words.size+' text contexts · '+(m?.model?m.model.rules.map(r=>r.op).join(' / '):m?.reason||'No transformation yet')
  $('facts').textContent=[...u.seen.values()].map(f=>f.id+' · '+f.source+' · '+(f.via===null?'direct':'via unit '+(f.via+1))+' · '+(f.text??f.x+' → '+f.y)).join('\n')
  $('events').textContent=s.history.slice(-75).reverse().map(e=>'Round '+e.tick+' · '+(e.event==='birth'?'Unit '+(e.id+1)+' born from '+e.parents.map(i=>i+1).join(' and '):e.event==='test'?'Unit '+(e.from+1)+' → '+(e.to+1)+' · '+(e.pass?'passed':'failed')+' · predicted '+e.prediction+', observed '+e.actual+' at '+e.test+' using '+e.training.join(', '):'Unit '+(e.unit+1)+' · '+e.event+' '+e.key+' · '+(e.op||e.reason))).join('\n')
  $('answer').textContent='';draw()
  if(save&&persist)try{localStorage.setItem(key,s.save())}catch{persist=false;note('Storage full. Export the journal.')}
 }
 $('kind').onchange=()=>{$('tip').textContent=$('kind').value==='pair'?'One input → output per line. Use at least four distinct inputs for peer testing. Give unrelated rules different study names.':'Paste a passage. Each unit collects local word sequences. Predict shows observed continuations and their sources.'}
 $('kind').onchange()
 $('who').onchange=()=>{id=+$('who').value;render(false)}
 $('topic').onchange=()=>render(false)
 $('offer').onchange=$('accept').onchange=()=>{s.policy(id,$('offer').checked,$('accept').checked);render()}
 area.oninput=()=>source='typed'
 file.onchange=async()=>{const f=file.files[0];if(!f)return
  if(f.size>96000)return note('Use a shorter passage.')
  area.value=await f.text();source=f.name}
 $('feed').onclick=()=>{stop();try{s.ingest(area.value,topic(),$('kind').value,source);note('Observed locally. Run the mesh to exchange evidence.');area.value='';source='typed';file.value='';render()}catch(e){note(e.message)}}
 function tick(){
  const packets=s.step()
  if(!packets&&!s.units.some(u=>[...u.seen.values()].some(f=>f.release>=s.clock))){stop();note('Quiet. No new exchanges.')}
  else note(packets+' exchanges in this round.')
  render()
 }
 $('turn').onclick=()=>{stop();tick()}
 $('run').onclick=()=>{if(timer!==null){stop();return}$('run').textContent='Pause';timer=setInterval(tick,420)}
 $('ask').onclick=()=>{
  const u=s.units[id],x=$('query').value
  try{
   if($('kind').value==='text'){
    const r=nextWord(u,x,topic())
    $('answer').textContent=r.alternatives.map(a=>a.word+' ('+a.refs.length+' occurrences, first '+a.refs[0].join('@')+')').join(' · ')||'No observed continuation'
   }else{const r=predict(u,topic(),x);$('answer').textContent=r.unresolved??r.output}
  }catch(e){$('answer').textContent=e.message}
 }
 $('reset').onclick=()=>{if(confirm('Clear this local society and its journal?')){stop();s=new Society();persist=true;note('Empty mesh.');render()}}
 $('undo').onclick=()=>{const i=s.log.findLastIndex(a=>a[0]==='ingest');if(i<0)return
  if(confirm('Return to just before the last reading? Later events will be removed.')){stop();s=Society.restore(JSON.stringify({version:1,log:s.log.slice(0,i)}));render()}}
 $('save').onclick=()=>{const a=el('a');a.download='Swarm-journal.json';a.href=URL.createObjectURL(new Blob([s.save()],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 $('load').onchange=async()=>{const f=$('load').files[0];if(!f||!confirm('Replace this society with your exported journal?'))return
  stop();try{if(f.size>2000000)throw Error('Journal too large');const restored=Society.restore(await f.text());s=restored;persist=true;render()}catch(e){note(e.message)}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 render(false)
 return ()=>s
}
