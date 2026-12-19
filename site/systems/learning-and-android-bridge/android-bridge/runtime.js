const $=id=>document.getElementById(id), C=SemanticSpacetimeCore;
let pending=null;
let db,sys,school,records=[],mounted=false;
function state(msg,ready=false){
 $('status').textContent=msg;
 $('learn').disabled=$('ask').disabled=!ready;
}
function display(){
 $('history').replaceChildren();
 for(const rec of [...records].reverse()){
  const item=document.createElement('article');
  item.textContent=[rec.address,rec.text.slice(0,125),...rec.results].join('\n');
  $('history').append(item);
 }
}
function storage(write){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('runs',write?'readwrite':'readonly'),store=tx.objectStore('runs'),req=store.get('latest');
  tx.onabort=()=>reject(Error('Save failed or another window changed memory. Reload to continue.'));
  tx.oncomplete=()=>resolve(req.result);
  req.onsuccess=()=>{
   if(!write)return;
   if((req.result?.records.length||0)!==records.length-1)return tx.abort();
   store.put({records,checkpoint:sys.checkpoint()},'latest');
  };
 });
}
async function boot(){
 db=await new Promise((resolve,reject)=>{
  const r=indexedDB.open('synthia-local-twin-v1',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('runs');
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
 });
 const old=await storage(false);
 records=old?.records||[];
 sys=old?C.SemanticSpacetime.restore(old.checkpoint):new C.SemanticSpacetime();
 school=sys.school=C.createSchool(sys,corpus);
 await school.init();
 mounted=true; display();state('6 readers ready · '+records.length+' saved observations',true);
 if(pending)receiveProposal(...pending);
}
$('example').onclick=()=>{$('note').value='Sunlight enables growth.\nflux(3,4)=13\nflux(2,1)=5\nflux(6,3)=39\nflux(7,9)=58';$('query').value='flux(8,5)'};
$('learn').onclick=async()=>{
 const text=$('note').value.trim(),address=$('address').value.trim();
 if(!text||text.length>24000||!/^onto:\/\/[^/\s]+\/[^/\s]+\/[^/\s]+$/.test(address))return state('Enter a three-part onto address and 1–24,000 characters.',true);
 if(records.some(r=>r.address===address&&r.text===text))return state('Already learned here.',true);
 if(records.length>=100)return state('Local trial limit reached · 100 observations',true);
 state('Reading, comparing and testing…');
 try{
  const name=address+' #'+(records.length+1);
  const src=sys.ingest({kind:'text',name,text,features:{address}});await sys.readQueue;
  if(sys.readFailure)throw Error(sys.readFailure);
  const ep=school.episodes.find(e=>e.id===src.id);
  if(!ep)throw Error('No lesson returned');
  const row=sys.rows('school-read').find(e=>e.id===src.id);
  const terms=[...new Set(row.facts.flatMap(f=>[f.left,f.right]))];
  const links=records.flatMap((r,i)=>{const common=r.terms.filter(t=>terms.includes(t));return common.length?['Shares '+common.join(', ')+' with #'+(i+1)+' · '+r.address]:[]});
  const results=[ep.facts+' relations · '+ep.notes+' excerpts',...ep.recipes.map(r=>r.name+' · '+r.status),...links];
  records.push({text,address,terms,results,tools:ep.recipes.filter(r=>r.id).map(r=>[r.name,r.id])});
  await storage(true);display();state('Saved #'+records.length+' on this device',true);
 }catch(e){state(e.message+' · Reload before continuing.')}
};
$('ask').onclick=async()=>{
 const q=$('query').value.trim(),pair=q.match(/^([a-z]\w*)\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/i);
 if(!q)return;
 state('Checking memory…');
 try{
  const lines=[];
  if(pair){
   for(const r of records)for(const [name,id] of r.tools)if(name===pair[1]&&r.address===$('address').value.trim()){
    const result=await school.built.get(id).call({x:+pair[2],y:+pair[3]});
    lines.push(q+' = '+result+' · '+r.address);
   }
  }else for(const hit of (await school.ask(q)).slice(0,8))lines.push(hit.surface+' · '+hit.source+' · '+hit.context);
  $('answer').textContent=lines.join(' / ')||'No matching memory or verified tool.';
 }catch(e){$('answer').textContent=e.message}
 state('6 readers ready · '+records.length+' saved observations',true);
};
boot().catch(e=>state('Cannot open local memory · '+e.message));
function receiveProposal(address,text,confirmation){
 if(!mounted){pending=[address,text,confirmation];return}
 if(pending===false)return;
 pending=false;
 $('note').value=text;$('address').value=address;
 if(confirmation)state('Review the proposal. Learn locally approves this observation only.',true);
 else return $('learn').onclick();
}
