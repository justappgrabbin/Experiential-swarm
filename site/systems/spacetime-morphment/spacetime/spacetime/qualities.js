function qualityEngine(system){
 const roles=['Pressure','Tone','Together','Recovery'], rows=()=>system.rows('quality-trial'), latest=()=>rows().at(-1);
 const step=([p,t,c,r],x,u,v)=>p*u+t*v+c*u*v+r*x;
 // The fixtures are private to the simulator. The learner only receives a response callback.
 function specimen(index){
  const parameters=[[.23,.09,.18,.45],[.23,.09,-.14,.45],[.09,.065,.015,.82]][index];
  return (x,p,t)=>step(parameters,x,p,t)
 }
 function probe(sense,h,first=0){
  const tests=[[0,h,0],[0,0,h],[0,h,h],[h,0,0]],values=[],order=[];
  for(let k=0;k<4;k++){const i=(first+k)%4;values[i]=sense(...tests[i]);order.push(roles[i])}
  const [p,t,b,r]=values;
  return {h,order,values,gains:[p/h,t/h,(b-p-t)/(h*h),r/h]}
 }
 function verify(sense,gains){
  const trajectory=[];let x=0,y=0,noPair=0;
  for(const [p,t] of [[.31,.72],[.74,.12],[.63,.84],[.57,.48],[0,0],[0,0],[.82,.39],[0,0]]){
   x=sense(x,p,t);y=step(gains,y,p,t);noPair=step([gains[0],gains[1],0,gains[3]],noPair,p,t);
   trajectory.push({p,t,observed:x,predicted:y,noPair})
  }
  const error=key=>Math.sqrt(trajectory.reduce((a,b)=>a+(b.observed-b[key])**2,0)/trajectory.length);
  return {trajectory,error:error('predicted'),baseline:error('noPair')}
 }
 async function learn(sense,word,first=0,driver='local'){
  const samples=[1,.5,.25].map(h=>probe(sense,h,first));
  const gains=roles.map((_,i)=>samples.reduce((s,p)=>s+p.gains[i],0)/samples.length);
  const check=verify(sense,gains);
  if(!gains.every(Number.isFinite)||!(check.error<1e-6))throw Error('Unverified response. No change to body.');
  const past=rows(),prior=past.at(-1);
  const dist=q=>Math.hypot(...q.gains.map((x,i)=>x-gains[i]));
  const match=past.find(q=>dist(q)<1e-6);
  const relation=gains[2]>.05?'amplifies':gains[2]<-.05?'dampens':'weak coupling';
  let id=prior?.id;
  const units=roles.map((name,i)=>{
   const src=system.ingest({name:'Sense • '+name,kind:'text',text:'Morphment receptor '+name+' measures '+['pressure displacement','tone vibration','paired interaction','release retention'][i]});
   const body=system.growEntity({sourceId:src.id,entityId:id});id=body.id;
   return body.formation.agents.find(a=>a.sourceId===src.id).id
  });
  const body=system.pulseEntity(id,4),seq=past.length+1;
  const label=word.trim().slice(0,45)||match?.label||'Pattern '+seq;
  const food=system.ingest({name:'Observation '+seq,kind:'text',text:label+' '+relation+' pressure tone recovery '+gains.map(x=>x.toFixed(4)).join(' ')});
  system.link(food.id,'measured-by',id);
  const mesh=structuredClone(prior?.mesh||{}),pattern=match?.pattern||seq;
  for(let i=0;i<4;i++){
   const local=mesh[units[i]]??={nodes:[roles[i]],edges:[]};
   const add=(from,to,signal)=>{
    if(!local.nodes.includes(to))local.nodes.push(to);
    let edge=local.edges.find(e=>e.from===from&&e.to===to);
    if(!edge){edge={from,to,count:0,weight:0};local.edges.push(edge)}
    edge.weight+=(signal-edge.weight)/++edge.count
   };
   add(roles[i],'response '+pattern,gains[i]);add('response '+pattern,label,1);
   if(i===2){add('response '+pattern,units[0],gains[i]);add('response '+pattern,units[1],gains[i])}
  }
  const neural=(await system.runExistingNeural('sensory-'+id,gains)).output;
  const trial={id,seq,source:food.id,driver,label,pattern,match:match?.label||null,relation,units,mesh,gains,samples,check,neural,tick:body.formation.tick,roles};
  system.emit('quality-trial',trial);return latest()
 }
 return {rows,latest,learn,step,probe,verify,specimen}
}
if(typeof module!=='undefined')module.exports=qualityEngine;
