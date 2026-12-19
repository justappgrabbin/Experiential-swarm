(()=>{
const el=id=>document.getElementById('sw'+id),text=(id,v)=>el(id).textContent=v,node=(s)=>{let p=document.createElement('p');p.textContent=s;return p};
let a,owner,busy=false,runid=0;
const reportError=e=>text('Status','Workshop · '+e.message);
function action(id,fn){el(id).onclick=()=>Promise.resolve().then(fn).catch(reportError)}
function audit(){return {lessons:a.report(),units:a.audit(),recipes:a.episodes,tools:[...a.built.keys()],weights:a.net(),experience:owner.rows('school-read')}}
function card(title,lines){let c=document.createElement('article'),h=document.createElement('h3');h.textContent=title;c.append(h,...lines.map(node));el('Lesson').append(c)}
async function lesson(){
 const id=++runid,g=+el('Gate').value,r=await a.teach(g);
 if(id!==runid)return;
 const {test,answer,path}=r;
 el('Lesson').replaceChildren();
 card('What the book says',[g+'.4 · '+r.actual+' — Line Companion PDF '+test.page,'“'+addressLab.corpus.samples[(g-1)*6+3].slice(0,145)+'…” (normalized sample)']);
 card('What the swarm inferred',['Original blind rank · '+test.rank+' of 64. '+(test.rank===1?'Correct.':'First guess was Gate '+test.best+'.'),'Current top three · '+answer.r.map(x=>x.gate).join(' / '),'Shared terms with first choice · '+(answer.r[0].terms.join(', ')||'none'),'Monte Carlo wins in 64 runs · '+Object.entries(answer.stress).map(([k,v])=>k+' × '+v).join(' · ')]);
 card('Follow the wording',path.length?path.map(x=>x.from+'.'+x.line+' · '+x.term+' → Gate '+x.to+' · PDF '+x.page+' → '+x.targetPage+' · XOR '+x.mask):['No exact match to another Gate name or cross here.']);
 text('Activity',JSON.stringify(audit(),null,2))
}
async function ask(){
 let word=el('Query').value.trim();if(!word)return;
 let answer=await a.ask(word),out=el('Response');out.replaceChildren();
 for(let row of answer.slice(0,12))out.append(node(row.surface+' — '+row.source+' · character '+row.offset+' · '+row.context));
 const hits=addressLab.find(word).slice(0,6);
 for(let hit of hits)out.append(node(hit.gate+(hit.line?'.'+hit.line:'')+' · '+hit.kind+' · '+hit.source+' p. '+hit.page+' — '+hit.text.slice(0,110)));
 if(!hits.length&&!answer.length)out.append(node('No recorded direct match.'));
 if(word.split(/\s+/).length>=4){let r=await a.classify(word);out.append(node('Tentative Gate ranking · '+r.r.map(t=>t.gate).join(', ')))}
}
async function calc(){
 let tool=a.built.get(el('Tool').value);if(!tool)return;
 let x=el('X').valueAsNumber,y=el('Y').valueAsNumber;
 let result=await tool.call({x,y});text('Result',tool.metadata.recipe.name+'('+x+', '+y+') = '+result+' · Synthia primitive VM')
}
async function sync(){
 if(!a||owner!==sys)return;
 let r=a.report();
 text('Status','320 sample passages · original blind test '+r.top1+'/64 first choice, '+r.top3+'/64 top three · '+a.built.size+' mounted tools · '+a.episodes.length+' source records. After reviewing '+r.retry.oddMisses+' odd-Gate errors, correct first guesses on 32 other Line 4 samples changed from '+r.retry.evenBefore+' to '+r.retry.evenAfter+'. Odd Gates '+r.retry.oddBefore+' → '+r.retry.oddAfter+'. '+(r.retry.kept?'Revision kept.':'Revision declined.'));
 el('Tool').replaceChildren();el('Build').replaceChildren();
 for(let ep of a.episodes){
  for(let rec of ep.recipes||[]){
   if(rec.id)el('Tool').add(new Option(rec.name+' · '+ep.name,rec.id));
   el('Build').append(node(rec.name+' · '+rec.status+' · '+ep.name+' · '+rec.points.map(p=>'('+p[0]+','+p[1]+')='+p[2]).join('  ')+(rec.program?' · '+rec.program.nodes.map(n=>n.id+' = '+n.op+'('+n.inputs.join(', ')+')').join(' → '):'')))
  }
 }
 el('Body').hidden=false;await lesson();await ask();await calc()
}
async function attach(){
 owner=sys;
 const local=owner;
 a=SemanticSpacetimeCore.createSchool(local,addressLab.corpus);
 local.school=a;
 await a.init();
 globalThis.swarmWorkshop=a;
 await sync();
 try{await save()}catch(e){text('Status',el('Status').textContent+' · Storage unavailable. Export checkpoint.')}
}
for(let g=1;g<=64;g++)el('Gate').add(new Option(g+' · '+addressLab.corpus.gates[g-1][1],g));
el('Gate').value='41';el('Gate').onchange=()=>lesson().catch(reportError);
action('Ask',ask);action('Run',calc);action('Jump',()=>document.getElementById('concept').scrollIntoView({block:'center'}));
action('Next',()=>{el('Gate').value=+el('Gate').value%64+1;return lesson()});
action('Miss',()=>{let m=a.report().rows.filter(x=>x.rank!==1);el('Gate').value=(m.find(x=>x.expected>+el('Gate').value)||m[0]).expected;return lesson()});
action('Export',()=>download('swarm-experience.json',JSON.stringify(audit()),'application/json'));
globalThis.resumeWorkshop=attach;globalThis.syncWorkshop=sync;
globalThis.workshopReady=globalThis.initialSwarm.then(attach).catch(reportError)
})();
