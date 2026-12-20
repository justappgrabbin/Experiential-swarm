const K=require('./donors/ato/klein-tools.mjs'),{Automaton}=require('./donors/ato/automaton.mjs'),{bitsForGate}=require('./state/king-wen-fuxi-map.mjs'),{composeDenseFormation,executeNeuralFormation}=require('./donors/neural/neural-formation-adapter.mjs');
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), words=t=>String(t).toLowerCase().match(/[a-z]{4,}/g)||[],stop=new Set(words('that this here they from have when with what their them there about which these will very some people going line lines gate gates hexagram first second third fourth fifth sixth always into know like because only energy just other then does been where those through would thing something being there having could comes'));
const terms=t=>words(t).filter(w=>!stop.has(w)), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sig=x=>1/(1+Math.exp(-x));
function model(){
 return {w:arr(4,i=>arr(5,j=>.3*Math.sin(7*i+j+1))),b:[0,0,0,0,0],v:[0,0,0,0,0],c:0}
}
function forward(m,x,y){
 const h=m.b.map((b,j)=>Math.tanh(b+x.reduce((s,v,i)=>s+v*m.w[i][j],0))),p=sig(dot(h,m.v)+m.c);
 if(y!=null){const d=.045*(y-p);h.forEach((a,j)=>{const e=d*m.v[j]*(1-a*a);m.v[j]+=d*a;m.b[j]+=e;x.forEach((v,i)=>m.w[i][j]+=v*e)});m.c+=d}
 return p
}
const formation=m=>composeDenseFormation({id:'reader.experience.v1',layers:[{weights:m.w,bias:m.b,activation:'tanh'},{weights:m.v.map(x=>[x]),bias:[m.c],activation:'sigmoid'}]});
function createSchool(system,db){
 const host=system.substrate.swarm,mesh=host.mesh,units=[],episodes=[],built=new Map();
 const call=(agent,id,data)=>agent.mesh.automatons.get(id).call(data);
 for(let i=0;i<6;i++){
  const agent=new host.constructor();K.bootstrapKleinTools(agent.mesh);
  units.push(agent)
 }
 const base=model(),sample=db.samples,keys=db.gates.map(row=>new Set(terms(row.slice(0,4).join(' '))));
 let net=base,report,weights,profiles=[],lessonLog=[],seen=new Set(),events=[];
 function build(id,agent,fn,meta){
  const a=new Automaton({id,address:agent.address,structure:'hexagram',activeLevels:[1,2,3,4,5],functionalLevel:'mind',ports:agent.ports.map(p=>({...p})),implementation:fn,metadata:{...meta,derived:true}});
  return a
 }
 const mount=a=>{if(!mesh.automatons.has(a.id))mesh.add(a);built.set(a.id,a)};
 function features(t,g,exclude){
  const q=terms(t),u=[...new Set(q)],values=[],evidence=new Map();
  for(let i of [0,1,2,4,5]){
   if(i===exclude)continue;
   const v=profiles[i][g];let s=0;
   for(let w of u)if(v.has(w)){let k=weights.get(w)||1;s+=k;evidence.set(w,(evidence.get(w)||0)+k)}
   values.push(s/Math.sqrt(Math.max(1,u.length*v.size)))
  }
  let hit=u.filter(w=>keys[g].has(w)).length;
  return {x:[values.reduce((s,v)=>s+v,0)/values.length*4,Math.max(...values)*2,Math.min(...values)*5,Math.min(3,hit)*.5],terms:[...evidence].sort((a,b)=>b[1]-a[1]).slice(0,5).map(a=>a[0])}
 }
 function predict(text,m=net,omit=-1){
  return arr(64,g=>{const f=features(text,g,omit);return {gate:g+1,...f,score:forward(m,f.x)}}).sort((a,b)=>b.score-a.score||a.gate-b.gate)
 }
 async function stress(top){
  let tally={};
  for(let seed=41;seed<105;seed++){
   let tool=units[3].mesh.automatons.get('historical-monte-carlo'),r=await tool.call({seed,variants:Object.fromEntries(top.map(a=>['G'+a.gate,a.score])),generations:10,mutationScale:.15});
   tally[r.dominantVariant]=(tally[r.dominantVariant]||0)+1;tool.history.length=0
  }return tally
 }
 async function evaluate(m){
  const rows=[];
  for(let i=3;i<384;i+=6){
   const ranked=predict(sample[i],m),g=(i-3)/6+1;
   rows.push({page:db.pages[i],expected:g,rank:ranked.findIndex(a=>a.gate===g)+1,best:ranked[0].gate,words:ranked[0].terms})
  }return {top1:rows.filter(r=>r.rank===1).length,top3:rows.filter(r=>r.rank<=3).length,rows}
 }
 async function correction(){
  const original=structuredClone(net),candidate=structuredClone(net);
  const errors=report.rows.filter(r=>r.expected%2===1&&r.rank>1);
  for(let round=0;round<4;round++)for(const r of errors){
    const text=sample[6*(r.expected-1)+3],ranked=predict(text,candidate),right=ranked.find(x=>x.gate===r.expected),rival=ranked.find(x=>x.gate!==r.expected);
    forward(candidate,rival.x,0);forward(candidate,right.x,1)
  }
  const revised=await evaluate(candidate);
  const score=(r,parity)=>r.rows.filter(x=>x.expected%2===parity&&x.rank===1).length;
  const before=score(report,0),after=score(revised,0);
  const kept=after>before&&score(revised,1)>=score(report,1);
  report.retry={oddMisses:errors.length,oddBefore:score(report,1),oddAfter:score(revised,1),evenBefore:before,evenAfter:after,kept};
  net=kept?candidate:original;
 }
 async function init(){
  const df=new Map(),saved=system.rows('school-core').find(x=>x.version==='reader1');
  for(let l of [0,1,2,4,5]){
   const peer=units[l];profiles[l]=[];
   for(let g=0;g<64;g++){
    const i=g*6+l,d=await call(peer,'diseminer',{operation:'ingest',text:sample[i],context:{source:'Line Companion PDF '+db.pages[i],address:[g+1,l+1]}});
    const set=new Set(terms(d.tokens.join(' ')));profiles[l].push(set);for(let w of set)df.set(w,(df.get(w)||0)+1)
   }
  }
  weights=new Map([...df].map(([w,n])=>[w,Math.log(321/(1+n))]));
  if(saved){net=structuredClone(saved.net);report=structuredClone(saved.report)}
  else{
   const examples=[];
   for(let i=0;i<384;i++){
    if(i%6===3)continue;
    const g=Math.floor(i/6),r=predict(sample[i],net,i%6),right=r.find(a=>a.gate===g+1);
    const wrong=r.filter(a=>a.gate!==g+1).sort((a,b)=>b.x[0]-a.x[0]);
    examples.push([right.x,wrong[0].x,wrong[31].x]);
    if(i%32===0)await new Promise(r=>setTimeout(r,0))
   }
   for(let epoch=0;epoch<14;epoch++)for(const [x,y,z] of examples){forward(net,z,0);forward(net,x,1);forward(net,y,0)}
   report=await evaluate(net);
   await correction();report.untrained=1;report.examples=examples.length;
  }
  const f=formation(net),probe=features(sample[33],5,-1).x;
  let result=await executeNeuralFormation(host.vm,f,probe);report.vmError=Math.abs(result.output[0]-forward(net,probe));
  if(!(report.vmError<1e-6))throw Error('Neural VM disagreement');
  if(!saved)system.emit('school-core',{version:'reader1',net:structuredClone(net),report:structuredClone(report)});
  const rank=build('school.rank',units[3].mesh.automatons.get('diseminer'),async ({text})=>{
    const r=predict(text).slice(0,3),f=formation(net);
    for(let a of r)a.score=(await executeNeuralFormation(host.vm,f,a.x)).output[0];
    return {r,stress:await stress(r)}
  },{papers:320});
  mount(rank);
  for(const row of system.rows('school-read'))await absorb(row,true);
  for(const row of system.sources())if(!seen.has(row.id)&&['research','text'].includes(row.kind))await learn(row,row.excerpt);
  if(!seen.has('author-chain-v1'))await learn({id:'author-chain-v1',name:'Your chain · supplied example',kind:'text'},'Conflict is Vitality. Conflict then Triumph. Triumph needs Meditation. Meditation so Innocence. Innocence thus Survival.');
  if(!seen.has('demonstration-v1'))await learn({id:'demonstration-v1',name:'Arithmetic exercise · synthetic',kind:'text'},'join(2,3)=8\njoin(5,1)=10\njoin(3,4)=15\njoin(7,2)=21');
  return {report,resumed:!!saved}
 }
 async function synthesize(row,text){
  const sets=new Map();
  for(const m of text.matchAll(/^\s*([a-z][\w-]{0,35})\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)\s*=\s*(-?\d+(?:\.\d+)?)\s*$/gim)){
   const name=m[1],nums=m.slice(2).map(Number);
   if(nums.some(v=>!Number.isFinite(v)||Math.abs(v)>1e8))continue;
   if(!sets.has(name)&&sets.size<12)sets.set(name,[]);
   const list=sets.get(name);if(list&&list.length<64)list.push(nums)
  }
  row.recipes=[];
  for(const [name,points] of sets){
   const rec={name,points,status:'insufficient distinct examples'};row.recipes.push(rec);
   if(new Set(points.map(([x,y])=>[x,y].join(','))).size<4)continue;
   const test=points.at(-1),train=points.slice(0,-1).filter(([x,y])=>x!==test[0]||y!==test[1]);
   const ops=['add','sub','mul'],options=[];
   for(const op of ops)for(const args of [['x','y'],['y','x'],['x','x'],['y','y']]){
    const first={id:'u',op,inputs:args};
    options.push([first]);for(let second of ops)for(let v of ['x','y','u'])for(let inp of [['u',v],[v,'u']])options.push([first,{id:'z',op:second,inputs:inp}])
   }
   const run=async (p,x,y)=>(await host.vm.run(p,{inputs:{x,y}})).returnValue[p.outputs[0]],eq=(a,b)=>Math.abs(a-b)<1e-9;
   const matches=new Map();
   for(const nodes of options.sort((a,b)=>a.length-b.length)){
    const p={inputs:{x:0,y:0},nodes,outputs:[nodes.at(-1).id]};
    let good=true;for(let [x,y,t] of train)if(!eq(await run(p,x,y),t)){good=false;break}
    if(!good)continue;
    const probes=[];for(let [x,y] of [[2,7],[-3,5],[8,-2],[0,3],[4,0],[1,1]])probes.push(await run(p,x,y));
    const tag=JSON.stringify(probes);if(!matches.has(tag))matches.set(tag,p)
   }
   rec.candidates=matches.size;
   if(matches.size!==1){rec.status=matches.size?'ambiguous':'no match';continue}
   const p=[...matches.values()][0],got=await run(p,test[0],test[1]);rec.predicted=got;
   if(!eq(got,test[2])){rec.status='failed unseen example';continue}
   const id='school.calc.'+row.id+'.'+name;
   const receipt=await host.ingestExecutablePrimitiveJSON({id,source:JSON.stringify(p),samples:points.map(([x,y])=>({x,y}))});
   Object.assign(rec,{id,status:'verified on supplied examples',program:p,fingerprint:receipt.recipeFingerprint})
  }
 }

 async function absorb(row,replay){
  if(seen.has(row.id))return;
  for(let rec of row.recipes||[])if(rec.id){
   const candidate=build(rec.id,units[3].mesh.automatons.get('klein-analogy'),async ({x,y})=>{
    if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Numeric input required');
    const res=await host.runReconstructed(rec.id,{x,y});return res.returnValue[rec.program.outputs[0]]
   },{recipe:rec});
   for(let [x,y,value] of rec.points)if(Math.abs(await candidate.call({x,y})-value)>1e-9)throw Error('Rebuild mismatch');
   mount(candidate)
  }
  seen.add(row.id);
  for(const entry of row.notes||[])lessonLog.push({...entry,source:row.name,sourceId:row.id,excerpt:true});
  for(let item of row.facts){
   const {op,left,right}=item,worker=units[op.length%6],id='school.word.'+op;
   const grammar={id,relation:id,pattern:['$a',op,'$b'],template:'$a '+op+' $b',provenance:row.id};
   if(!built.has(id)){
    const mem=new K.AutoLingMemory(),tool=K.autoLingAutomaton({memory:mem});
    await tool.call({operation:'learn',rule:grammar});
    const candidate=build(id,tool,async input=>tool.call(input),{grammar,owner:op.length%6+1});
    const gen=await candidate.call({operation:'generate',relation:id,args:[left,right]});
    const check=await candidate.call({operation:'recognize',text:gen.surface});
    const bad=await candidate.call({operation:'recognize',text:left+' unrelatedtoken '+right});
    if(gen.surface!==left+' '+op+' '+right||!check.matches.some(x=>x.ruleId===id)||bad.matches.some(x=>x.ruleId===id))continue;
    await call(worker,'autoling',{operation:'learn',rule:grammar});mount(candidate)
   }
   await call(worker,'diseminer',{operation:'ingest',text:left+' '+op+' '+right,context:{source:row.id}});
   lessonLog.push({...item,source:row.name,sourceId:row.id})
  }
  if(row.updated)net=structuredClone(row.updated);
  episodes.push({id:row.id,name:row.name,facts:row.facts.length,recipes:row.recipes,chars:row.chars,notes:row.notes?.length||0,trained:!!row.updated,labels:row.labels,tests:row.tests});
 }
 async function learn(src,text){
  if(seen.has(src.id)||!text||!['research','text'].includes(src.kind))return;
  const facts=[],labels=[],uniq=new Set();
  for(let m of text.matchAll(/\b([a-z][\w'-]*)\s+(is|then|needs|so|thus|requires|enables|causes|contains|produces|becomes|uses|implies|creates|[a-z]{3,}izes)\s+([a-z][\w'-]*)\b/gi)){
   const [raw,left,op,right]=m.map(x=>x.toLowerCase());if(uniq.has(raw)||['a','an','the','to','not'].includes(right))continue;
   uniq.add(raw);facts.push({left,op,right,offset:m.index,context:text.slice(Math.max(0,m.index-28),m.index+raw.length+38)});if(facts.length===256)break
  }
  for(const m of text.matchAll(/(?:^|\n)\s*Gate\s+(\d{1,2})(?:\.([1-6]))?\s*[:—-]\s*([^\n]{12,500})/gi)){
   if(+m[1]>=1&&+m[1]<=64&&m[2]!=='4'&&terms(m[3]).length>=4)labels.push({gate:+m[1],text:m[3],line:m[2]||null});if(labels.length===64)break
  }
  const row={id:src.id,name:src.name,chars:text.length,facts,labels,tests:[]};
  const notes=[],blocks=text.match(/[^.!?\n]{12,500}/g)||[],df=new Map();
  for(const block of blocks)for(const w of new Set(terms(block)))df.set(w,(df.get(w)||0)+1);
  const used=new Set();
  for(let [key] of [...df].sort((a,b)=>b[1]-a[1]).slice(0,32)){
   let block=blocks.find(b=>!used.has(b)&&terms(b).includes(key));if(!block)continue;
   notes.push({key,context:block.trim(),offset:text.indexOf(block)});used.add(block);
  }
  row.notes=notes;
  await synthesize(row,text);
  if(labels.length){
   const proposal=structuredClone(net);
   for(const {gate,text} of labels){
    const ranking=predict(text,proposal),pos=ranking.find(r=>r.gate===gate),neg=ranking.find(r=>r.gate!==gate);
    for(let j=0;j<3;j++){forward(proposal,neg.x,0);forward(proposal,pos.x,1)}
    row.tests.push({gate,before:pos.score,after:forward(proposal,pos.x)})
   }
   const localLoss=m=>labels.reduce((v,a)=>v-Math.log(Math.max(1e-8,forward(m,features(a.text,a.gate-1,-1).x))),0);
   if(localLoss(proposal)<localLoss(net))row.updated=proposal;
  }
  await absorb(row,false);system.emit('school-read',row);
  return row
 }
 async function teach(g){
  const a=units[3],path=[],visited=new Set();
  async function visit(n){
   if(visited.has(n))return;visited.add(n);
   const row=db.gates[n-1];
   for(let l=1;l<=6;l++){
    let term=row[l+3].toLowerCase();
    for(let j=1;j<=64;j++)if(n!==j&&[0,1,3].some(k=>db.gates[j-1][k].toLowerCase()===term)){
     const A=bitsForGate(n),B=bitsForGate(j),vocab=[1,2,3,4,5,6],on=x=>vocab.filter(k=>x[k-1]);
     const op=await call(units[l-1],'klein-analogy',{vocab,A:on(A),B:on(B),C:on(A)});
     const parsed=await call(units[l-1],'iching-grammar',{lines:B});
     path.push({from:n,line:l,term,to:j,page:2*n+5,targetPage:[0,3].some(k=>db.gates[j-1][k].toLowerCase()===term)?2*j+4:2*j+5,mask:op.relation,bits:parsed.lower.bits+parsed.upper.bits});
     await visit(j)
    }
   }
  }
  await visit(g);
  let test=report.rows[g-1],query=sample[6*(g-1)+3],answer=await mesh.automatons.get('school.rank').call({text:query});
  return {path,test,answer,actual:db.gates[g-1][7],snapshot:episodes.slice(),tools:[...built.keys()]}
 }
 async function ask(word){
  const q=word.trim().toLowerCase(),result=[];
  for(const f of lessonLog.filter(f=>!f.excerpt&&[f.left,f.right].includes(q))){
   const id='school.word.'+f.op,gen=await mesh.automatons.get(id).call({operation:'generate',relation:id,args:[f.left,f.right]});
   result.push({...f,surface:gen.surface})
  }
  for(let f of lessonLog)if(f.excerpt&&q&&f.context.toLowerCase().includes(q))result.push({...f,surface:'Observed passage'});
  return result
 }
 return {init,learn,teach,ask,units,episodes,built,report:()=>report,net:()=>structuredClone(net),classify:text=>mesh.automatons.get('school.rank').call({text}),audit:()=>units.map((a,i)=>({reader:i+1,calls:Object.fromEntries([...a.mesh.automatons].map(([k,t])=>[k,t.calls]))}))}
}
exports.createSchool=createSchool;
