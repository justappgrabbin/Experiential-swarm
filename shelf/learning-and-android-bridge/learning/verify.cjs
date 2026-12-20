const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('Synthia-Learning-Swarm.html','utf8');
for(let m of html.matchAll(/<script(?: id="(?:engine|visualRuntime)")?>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
vm.runInThisContext(html.split('<script id="engine">')[1].split('</script>')[0]);
const C=SemanticSpacetimeCore,db=JSON.parse(html.split('fields,dims,pack}=Chain13,db=')[1].split(',labels=[\'Gate name\'')[0]);
async function init(cp){
 const sys=cp?C.SemanticSpacetime.restore(cp):new C.SemanticSpacetime();
 const s=C.createSchool(sys,db);sys.school=s;
 const r=await s.init();return {sys,s,...r}
}
(async()=>{
 let {sys,s,report}=await init();assert.equal(report.rows.length,64);assert.equal(report.vmError,0);
 console.log('Blind',report.top1,report.top3,'baseline',report.untrained,'VM error',report.vmError);
 const ex=await s.teach(6);console.log('Gate 6',ex.test,ex.answer.stress);
 assert.equal(ex.path[0].to,33);assert.equal((await s.ask('triumph')).filter(x=>!x.excerpt).length,2);
 const input={kind:'research',name:'Worked test',text:'Sunlight enables Growth.\nflux(3,4)=13\nflux(2,1)=5\nflux(6,3)=39\nflux(7,9)=58\nwrong(3,4)=13\nwrong(2,1)=5\nwrong(6,3)=39\nwrong(7,9)=60'};
 const src=sys.ingest(input);await sys.readQueue;if(sys.readFailure)throw Error(sys.readFailure)
 let id='school.calc.'+src.id+'.flux';
 assert.equal(await s.built.get(id).call({x:8,y:5}),69);assert(!s.built.has('school.calc.'+src.id+'.wrong'));
 let size=s.episodes.length;sys.ingest(input);await sys.readQueue;assert.equal(size,s.episodes.length);
 console.log('Programs',s.episodes.at(-1).recipes.map(r=>[r.name,r.status]));
 const passage='Fresh alpha mineral forest rivers change new habitat lessons natural guidance';
 const before=s.net();sys.ingest({name:'Training fixture',kind:'text',text:'Gate 6: '+passage});await sys.readQueue;
 if(sys.readFailure)throw Error(sys.readFailure);
 console.log('Experience',s.episodes.at(-1).tests);assert.notDeepEqual(s.net(),before);
 let cp=JSON.parse(JSON.stringify(sys.checkpoint()));let restored=await init(cp);
 assert(restored.resumed);assert.deepEqual(restored.s.net(),s.net());assert.equal(restored.s.episodes.length,s.episodes.length);
 assert.equal((await restored.s.ask('sunlight'))[0].surface,'sunlight enables growth');
 assert.equal(await restored.s.built.get(id).call({x:12,y:7}),151);
 console.log('PASS checkpoint replay, unique ingestion, learned weights, unseen numeric execution, rejection, word recall')
 fs.writeFileSync('run-evidence.json',JSON.stringify({report,ex,episodes:s.episodes,audit:s.audit(),net:s.net()},null,2))
})().catch(e=>{console.error(e);process.exitCode=1})
