import {Encounter} from './encounter.mjs'
import {binary} from './compiler.mjs'
const $=id=>document.getElementById(id)
const names=['A','B','C']
let world,session,runTimer
const prefix='synthia.encounter.v2.'
const write=(id,v)=>$(id).textContent=v
function list(){
 const keys=Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort().reverse()
 $('history').replaceChildren(...keys.map(k=>new Option(new Date(+k.split('.')[3]).toLocaleString()+' / '+k.split('.').at(-1)+' ticks',k)))
}
function persist(){
 try{localStorage.setItem(session+'.'+world.round,JSON.stringify(world.snapshot()));list();write('notice','Saved on this device.')}
 catch{write('notice','Storage unavailable. Export the record to keep it.')}
}
function stop(){
 clearInterval(runTimer);runTimer=null;write('play',world?.round===5?'Run again':'Run all')
}
function fresh(){
 stop()
 write('play','Run all');write('notice','');world=new Encounter({line:+$('line').value,share:$('share').checked})
 session=prefix+Date.now()+'.'+crypto.getRandomValues(new Uint32Array(1))[0]
 render()
}
function showResult(){
 const bits=$('input').value
 if(!/^[01]{6}$/.test(bits))return write('result','Enter six binary digits.')
 try{
  const t=world.units[+$('unit').value].local.run(parseInt(bits,2))
  write('result',binary(t.output));write('execution',t.trace.map(s=>'  '.repeat(s.depth)+s.step+(s.arg!=null?' '+s.arg:'')+'  '+s.from+' → '+s.to).join('\n'))
 }catch(e){write('result',e.message);write('execution','')}
}
function summary(e){
 const rows=[]
 for(const o of e.offers)rows.push(names[o.from]+' → '+names[o.to]+'  '+o.status+(o.checked?' · 64/64 passed':'')+(o.reason?' · '+o.reason:''))
 if(e.solo)rows.push(names[e.solo.unit]+' ran alone · '+binary(e.solo.input)+' → '+binary(e.solo.output))
 if(e.learning)rows.push(names[e.learning.unit]+' built '+e.learning.packet.body.map(s=>s.name+(s.arg!=null?' '+s.arg:'')).join(' → '))
 if(e.failure)rows.push(e.failure)
 return rows.join('\n')||'No tool exchanged.'
}
function render(){
 const last=world.log.at(-1)
 write('count',world.round+' / 5')
 $('step').disabled=world.round===5
 write('heading',['Ready for contact','A searches seven examples','A meets B','B works alone','B meets C','C works alone'][world.round])
 write('summary',last?summary(last):'A will build a rule. B needs that rule. C needs its output inverted.')
 const pos=world.units.map(u=>25+u.x*310)
 const links=(last?.contacts||[]).map(e=>'<line x1="'+pos[e.a]+'" x2="'+pos[e.b]+'" y1="55" y2="55" stroke="#f0b671" stroke-width="3"/>').join('')
 $('map').innerHTML='<path d="M18 55H342" stroke="#355052" stroke-dasharray="2 5"/>'+links+world.units.map((u,i)=>{
 const n=u.local.tools.size
 return '<g transform="translate('+pos[i]+' 55)"><circle r="21" fill="'+(n?'#99e6cb':'#233c42')+'" stroke="#82c6b2"/><text y="6" font-size="17" fill="'+(n?'#142d2b':'#e0f9ef')+'">'+names[i]+'</text><text y="-32" fill="#99b5b9" font-size="11">'+u.address.gate+'.'+u.address.line+'</text><text y="42" fill="#e1e9e9" font-size="12">'+n+' tool'+(n===1?'':'s')+'</text></g>'
 }).join('')
 $('events').replaceChildren(...world.log.slice().reverse().map(e=>{
  const a=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('pre')
  s.textContent='Tick '+e.tick+' · '+e.contacts.length+' bonds · '+e.offers.length+' offers'
  p.textContent=JSON.stringify(e,null,2);a.append(s,p);return a
 }))
 $('unit').value=String(world.units.findLast(u=>u.local.tools.size)?.id??0)
 showResult()
 if(world.round===5)stop()
}
function advance(){if(world.round<5){world.advance();render();persist()}}
$('step').onclick=()=>{stop();advance()}
$('play').onclick=()=>{
 if(runTimer)return stop()
 if(world.round===5)fresh()
 write('play','Pause');runTimer=setInterval(advance,1300);advance()
}
$('reset').onclick=fresh
$('line').onchange=$('share').onchange=fresh
$('unit').onchange=$('input').oninput=showResult
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(world.snapshot(),null,2)],{type:'application/json'}))
 a.download='Synthia-encounter.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function restore(file){
 stop()
 try{
  if(file&&file.size>100000)throw Error('Record too large')
  const s=JSON.parse(file?await file.text():localStorage.getItem($('history').value))
  if(!s)throw Error('Choose a saved run.')
  const replay=Encounter.restore(s)
  $('line').value=replay.config.line;$('share').checked=replay.config.share
  fresh();world=replay;render();write('notice','Replay matched all '+world.round+' ticks.')
 }catch(e){write('notice',e.message)}
}
$('restore').onclick=()=>restore()
$('file').onchange=()=>restore($('file').files[0])
fresh();try{list()}catch{}
