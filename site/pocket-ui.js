import {make,meet,restore,snapshot,recipe,profile,inspect,fields,deform} from './pocket.js'
import {Pantry} from './assimilation.js'
import {mask} from './calculator.js'
const $=id=>document.getElementById(id)
const key='hex.pocket.1',demo=DEMO_LONGITUDES
let group=make(demo),t=0,pantry=new Pantry(),focus=0,label='Sample chart',params={version:17,mode:'flow',strength:.16,frequency:1.4}
let values=Object.fromEntries(fields.map(k=>[k,75])),blocked=false
try{
 const data=JSON.parse(localStorage.getItem(key)||'null')
 if(data){({group,t,pantry}=restore(data.raw));values=profile(data.values);params=recipe(data.params);label=data.label;focus=data.focus}
}catch{blocked=true;$('msg').textContent='Could not restore local storage. Use Save journey.'}
function save(){
 try{if(blocked)throw Error();localStorage.setItem(key,JSON.stringify({raw:snapshot(group,t,pantry),values,params,label,focus}))}
 catch{$('msg').textContent+=' Session only. Use Save journey.'}
}
function download(name,data){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
const cv=$('pet'),g=cv.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
let timer,until=0,near=0
function draw(){
 const u=group[focus].occupied,m=mask(u.gate),time=reduced.matches?0:performance.now()/700
 const oval=(x,y,a,b,color,angle=0)=>{g.fillStyle=color;g.beginPath();g.ellipse(x,y,a,b,angle,0,Math.PI*2);g.fill()}
 g.clearRect(0,0,600,510)
 const hue=(u.gate*137.508)%360,accent='hsl('+hue+' 82% 75%)'
 oval(300,466,116,12,'#090c2066')
 for(let i=0;i<26;i++){
  const a=i*2.4,r=180+i%5*18
  oval(300+Math.cos(a)*r,245+.83*Math.sin(a)*r,i%3+1.5,i%3+1.5,'#929be580')
 }
 const y=241+Math.sin(time)*9
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3-Math.PI/2+.08*Math.sin(time)
  const [x,z]=deform(Math.cos(a),Math.sin(a),time,params,near)
  const on=m>>i&1,size=26+values[fields[i]]*.24
  oval(300+x*147,y+z*143,size*1.24,size*.78,on?accent:'#393d67',a)
  oval(300+x*160,y+z*156,9,9,on?'#fff6d5':'#888dba')
 }
 oval(300,y,118,109,'#8779dc')
 oval(300,y-9,115,103,'#d5cafb')
 oval(300,y,95,74,'#1c213a')
 for(const x of [260,340]){
  oval(x+4*Math.sin(time),y-8,12,(time%5>4.8)?2:21,'#faf7ff')
  oval(x+(x<300?-16:16),y+21,13,6,'#fb9aaf')
 }
 g.strokeStyle='#c5f5e0';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(300,y+12,16,.35,Math.PI-.35);g.stroke()
 const icon=$('icon').getContext('2d');icon.clearRect(0,0,160,160);icon.drawImage(cv,-14,0,188,160)
}
function wake(){
 clearInterval(timer);draw();until=performance.now()+3400
 if(!document.hidden&&!reduced.matches&&$('mini').hidden)timer=setInterval(()=>{
  if(document.hidden||performance.now()>=until){clearInterval(timer);return}
  near*=.95;draw()
 },67)
}
function render(){
 const m=group[focus],s=m.occupied.state,b=mask(s.gate)
 $('title').textContent=s.planetary+' · '+s.gate
 $('line').replaceChildren(...Array.from({length:6},(_,i)=>{const e=document.createElement('i');e.className=b>>i&1?'on':'';return e}))
 $('stats').textContent=group.length+' Kin · '+group.reduce((n,m)=>n+m.events.length,0)+' moves · '+pantry.items.size+' tools'
 $('where').textContent=label+' · '+s.dimension+' · Line '+s.line+' · '+m.events.length+' completed here'
 $('recipe').value=params.mode
 $('skills').textContent='Learned tools ('+pantry.items.size+')'
 $('tools').replaceChildren(...[...pantry.items.keys()].map(k=>new Option(k,k)))
 $('result').textContent='';$('trial').value=''
 fields.forEach(k=>$(k).value=values[k]);wake()
}
function advance(n){
 const done=[]
 for(let i=0;i<n;i++)done.push(...meet(group,t++,pantry))
 if(done.length&&!done.includes(focus))focus=done[0]
 $('msg').textContent=done.length?done.length+' completed across '+n+' round(s). '+group[focus].events.at(-1).echo.rule+' match at gate '+group[focus].occupied.gate+'.':'No unique match this time. Waiting for another encounter.'
 near=1;render();save()
}
$('preset').onchange=()=>{
 const preset=$('preset').value
 if(preset==='manual')return
 values={mind:87,heart:92,body:64,will:78,soul:55,shadow:preset==='portal'?75:43}
 $('sourceNote').textContent=preset==='portal'?'Five sample values. Shadow stays at the neutral display size.':'Six sample values. No personal assessment.'
 render();save()
}
for(const k of fields){
 const l=document.createElement('label'),i=document.createElement('input');l.textContent=k;i.type='range';i.id=k;i.oninput=()=>{values[k]=+i.value;$('preset').value='manual';$('sourceNote').textContent='Custom values';wake()};i.onchange=save;l.append(i);$('sliders').append(l)
}
$('meet').onclick=cv.onclick=()=>advance(1)
$('round').onclick=()=>advance(25)
$('next').onclick=()=>{focus=(focus+1)%group.length;render();save()}
$('recipe').onchange=e=>{params.mode=e.target.value;near=1;wake();save()}
$('hide').onclick=()=>{clearInterval(timer);document.body.className='small';$('mini').hidden=false}
$('mini').onclick=()=>{document.body.className='';$('mini').hidden=true;wake()}
$('save').onclick=()=>download('Journey.json',JSON.stringify({...JSON.parse(snapshot(group,t,pantry)),fields:values,current:params,focus}))
$('saveProfile').onclick=()=>download('Fields.json',JSON.stringify({fields:values}))
$('saveRecipe').onclick=()=>download('Motion.json',JSON.stringify(params))
$('share').onclick=()=>download('HexaSwarm-tools.json',pantry.save())
$('trial').oninput=$('tools').onchange=()=>{
 try{const r=pantry.run($('tools').value,$('trial').value);$('result').textContent=r.output??r.unresolved}catch(e){$('result').textContent=e.message}
}
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 try{
  if(f.size>2000000||/\.zip$/i.test(f.name))throw Error('Choose one unzipped text or JSON file under 2 MB')
  const text=await f.text()
  if(text.includes('\0'))throw Error('Text files only')
  const v=/\.json$/i.test(f.name)?JSON.parse(text):null
  let report='Loaded '+f.name
  if(v?.format==='hex-pocket/1'){
   const r=restore(text),a=profile(v),b=recipe(v)
   if(!confirm('Replace the current journey and tools with this saved one?'))return
   ;({group,t,pantry}=r);values=a;params=b;focus=Number.isInteger(v.focus)&&group[v.focus]?v.focus:0;label='Restored chart'
  }else if(v?.lons){
   const next=make(v.lons)
   if(!confirm('Start new paths for this chart? Save your current journey first if you want it later.'))return
   group=next;t=0;focus=0;label='Imported chart'
  }else if(v?.version===17||v?.current?.version===17)params=recipe(v)
  else if(v?.fields||v?.mind!=null)values=profile(v)
  else if(Array.isArray(v)&&v.length&&v.every(i=>i?.examples)){
   const p=new Pantry(text)
   for(const k of p.items.keys())if(pantry.items.has(k))throw Error('Conflicting tool name '+k)
   for(const [k,item] of p.items)pantry.items.set(k,item)
  }else{
   const r=inspect(text,f.name)
   report='Possible relationships · '+r.purpose+'\n'+r.relationships.map(l=>l.source+' → '+l.target).join('\n')+'\nRead as text only.'
  }
  $('report').textContent=report;near=1;render();save()
 }catch(err){$('report').textContent=err.message}finally{e.target.value=''}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer);else wake()})
render()
