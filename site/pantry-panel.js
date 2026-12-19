import {Pantry,parsePairs,storageKey,observeChanges} from './assimilation.js'
import {inside,mask} from './calculator.js'
export function pantryUI(app,showTool){
 const el=id=>document.getElementById(id),say=x=>el('digestReport').textContent=x
 let pantry,blocked=false
 try{pantry=new Pantry(localStorage.getItem(storageKey)||'[]')}catch{pantry=new Pantry();blocked=true;say('Saved tools unavailable. Working in memory only.')}
 function refresh(selected){
  const box=el('toolList')
  box.replaceChildren()
  for(const name of pantry.items.keys())box.add(new Option(name,name))
  if(selected&&pantry.items.has(selected))box.value=selected
 }
 function commit(name){
  refresh(name)
  try{if(blocked)throw Error();localStorage.setItem(storageKey,pantry.save());return 'Saved locally.'}
  catch{return 'Memory only. Export before closing.'}
 }
 const guard=f=>async()=>{try{await f()}catch(e){say(e.message)}}
 function tool(name){
  const item=pantry.items.get(name)
  if(!item)throw Error('Learn a transformation first')
  const div=document.createElement('section')
  div.style.cssText='background:#14252c;padding:18px;border-radius:16px;color:#e4f9f5;display:grid;gap:14px;font:16px system-ui'
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;div.append(n);return n}
  node('strong',name)
  node('small',item.examples.length+' examples · '+item.rules.map(r=>r.op).join(' / ')+' · Gate '+item.witness.gate)
  const input=node('input',''),result=node('output',''),parts=node('small','')
  input.placeholder='Try another input'
  input.style.cssText='min-width:0;padding:12px;font:inherit'
  result.style.cssText='color:#a9efda;overflow-wrap:anywhere;font-size:22px'
  const run=()=>{
   try{
    const r=pantry.run(name,input.value)
    result.textContent=r.unresolved??r.output
    parts.textContent=r.parts?'Removed '+JSON.stringify(r.parts.removed)+' · added '+JSON.stringify(r.parts.inserted)+(r.lines?' · gates '+r.from+' → '+r.to+' · lines '+r.lines.join(', '):''):''
   }catch(e){result.textContent=e.message;parts.textContent=''}
  }
  input.oninput=run
  const test=item.examples.at(-1);input.value=test.prefix+test.removed+test.suffix;run()
  return div
 }
 const open=name=>showTool(name,()=>tool(name))
 el('absorb').onclick=guard(()=>{
  const name=el('toolName').value.trim(),rows=parsePairs(el('pairs').value)
  if(!app.current())app.advance()
  const m=app.current()
  if(!m)throw Error('Waiting for a placed unit')
  const item=pantry.consume(name,rows,m.witness())
  say(commit(name)+' '+item.topics+' topics · '+item.examples.length+' reversible records · '+item.witness.address)
  open(name)
 })
 el('recall').onclick=guard(()=>open(el('toolList').value))
 el('forgetTool').onclick=guard(()=>{
  const n=el('toolList').value
  if(n&&confirm('Remove '+n+' from this device?')){pantry.release(n);say(commit()+' Removed '+n)}
 })
 el('exportTools').onclick=guard(()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pantry.save()],{type:'application/json'}))
  a.download='HexaSwarm-tools.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 })
 el('importTools').onchange=guard(async()=>{
  const file=el('importTools').files[0]
  if(!file||file.size>2000000)throw Error('Choose a tool archive under 2 MB')
  const raw=await file.text(),doc=JSON.parse(raw)
  const add=new Pantry(doc?.format==='hex-pocket/1'?doc.tools:raw)
  for(const key of add.items.keys())if(pantry.items.has(key))throw Error('Already present · '+key)
  for(const [k,v] of add.items)pantry.items.set(k,v)
  say(commit()+' Restored '+add.items.size+' tools')
 })
 el('inspectFields').onclick=guard(()=>{
  const m=app.current()
  if(!m)throw Error('Meet first')
  const a=m.occupied.state,near=m.occupied.relationships.filter(r=>r.gate).map(r=>mask(r.gate))
  const trail=inside(a,[el('outer').value,el('inner').value],near,a.dimension==='Space'?m.occupied.context.leading:a.dimension)
  say(trail.map(t=>t.d+' · '+t.ids.length+' positions · '+t.edges.length+' relationships').join(' → '))
 })
 refresh()
 app.onComplete=m=>{
  if(m.events.length<3)return
  for(const g of observeChanges(m)){
   const name='Lines '+g.key.toString(2).padStart(6,'0')+' · '+m.owner.split('/')[1]
   if(pantry.items.has(name))continue
   pantry.consume(name,g.rows,{...m.witness(),dependencies:g.refs})
   say(commit(name)+' Observed '+name)
  }
 }
 return {open,has:n=>pantry.items.has(n),pantry}
}
