import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {generateKeyPairSync,sign,verify,createHash} from 'node:crypto';
import {SemanticSpacetime} from '../spacetime/core.mjs';
import {detectMeetings,bodyAgents,pulseBody,skinFormation} from '../spacetime/formation3d.mjs';
import {address,canonical,deserialize,equal,Notebook,ADDRESS_FIELDS} from '../spec1/engine.mjs';
import {HoldingQueue,threshold,geometricConfidence,aggregatePublicOutcomes} from '../spec1/holding.mjs';
import {powerPoint,zipStore} from '../spacetime/exports.mjs';
import {unpackZipEntries} from '../donors/primitive-bridge/primitive-reducer.mjs';
const time='2026-12-17T12:00:00Z';
const coord=(gate,extra={})=>({gate,line:2,color:3,tone:4,base:1,degree:10,minute:21,second:8,axis:'North',zodiac:'Aries',house:1,scope:'personal',origin_context:{signup_time:time,signup_location:'synthetic-test'},...extra});
const text='Mira wanted to find the beacon. Arun said the forest must be protected. Mira was curious.';
test('full address identity round-trips, changes every component and signs the entire packet',()=>{
 const a=address(coord(10));assert.deepEqual(deserialize(canonical(a)),a);assert.throws(()=>address({gate:10}));assert.throws(()=>a.origin_context.signup_location='other');
 const changes={gate:11,line:3,color:4,tone:5,base:2,degree:11,minute:22,second:9,axis:'South',zodiac:'Taurus',house:2,scope:'question',origin_context:{signup_time:time,signup_location:'different'}};
 const keys=generateKeyPairSync('ed25519'),sig=sign(null,Buffer.from(canonical(a)),keys.privateKey);
 assert.equal(verify(null,Buffer.from(canonical(a)),keys.publicKey,sig),true);
 for(const field of ADDRESS_FIELDS){const b=coord(10,{[field]:changes[field]});assert.equal(equal(a,b),false,field);assert.equal(verify(null,Buffer.from(canonical(b)),keys.publicKey,sig),false,field);}
});
test('explicit full-address optional notebook supports distinct coordinates, witness provenance and replay',()=>{
 const from=coord(1),to=coord(10),frame=coord(20),rule=coord(30),control=coord(40);
 const n=new Notebook({rules:{version:'1.0.0',rules:[{address:rule,from,to,frame,entry_gate:10,orientation:'test-frame'}]},controlAddress:control});
 n.declare({address:to,primary_gate:10,role_tags:['visitor','agent'],visitable:true,orientation:'test-frame',label:'test location',created_at:time});
 const request={from_address:from,to_address:to,frame_address:frame,entity_roles:['visitor'],entity_id:'witness',timestamp:time};
 assert.deepEqual(n.evaluate({...request,from_address:coord(2)}),{reachable:false});
 assert.equal(n.history().length,1);assert.deepEqual(n.visit(request),{reachable:true});assert.equal(n.get(to).expression_state,'expressed');
 n.visit({...request,entity_roles:['agent'],entity_id:'another'});assert.equal(n.get(to).expression_state,'stabilized');assert.equal(n.get(to).provenance.originating_witness,'witness');
 n.propose({version:'1.1.0',address:coord(50),frames:[{from,to,frame}]},time);assert.equal(n.activeVersion,'baseline');n.adopt('1.1.0',time);n.adopt('baseline',time);
 assert.deepEqual(Notebook.restore(n.checkpoint()).checkpoint(),n.checkpoint());
});
test('optional holding layer uses measured vector angles, actual count, and complete releases',async()=>{
 assert.equal(geometricConfidence([[1,0]],[[0,1]])[0],0);assert.equal(threshold(100000),.8);
 const q=new HoldingQueue(),r=await q.hold({components:[[1,0]],reference:[[1,0]],originatingEntity:'a',holdingAddress:coord(1),timestamp:time});
 assert.equal(q.inspect(r.queue_key,'b'),null);assert.equal(q.release({key:r.queue_key,entity:'a',completedAddress:{gate:2},verifiedExperienceCount:0,verified:true}).released,false);
 assert.equal(q.release({key:r.queue_key,entity:'a',completedAddress:coord(2),verifiedExperienceCount:0,verified:true,timestamp:time,version:'1.0.0'}).released,true);
 assert.deepEqual(aggregatePublicOutcomes([{gate:2,outcome:'released',private:coord(1)},{gate:2,outcome:'held',id:'private'}],2),[{gate:2,held:1,released:1}]);
});
test('actual swept meetings detect contact, crossover and separation without duplicated contacts',()=>{
 const before=[{id:'a',position:[-1,0,0],radius:.1},{id:'b',position:[1,0,0],radius:.1}],after=[{...before[0],position:[1,0,0]},{...before[1],position:[-1,0,0]}];
 const cross=detectMeetings(before,after,[],1);assert.equal(cross.events.length,1);assert.equal(cross.events[0].type,'cross');assert.equal(cross.events[0].fraction,.5);
 const meet=[{...after[0],position:[0,0,0]},{...after[1],position:[.1,0,0]}],hit=detectMeetings(after,meet,[],2);
 assert.equal(hit.events[0].type,'meet');assert.equal(detectMeetings(meet,meet,hit.contacts,3).events.length,0);assert.equal(detectMeetings(meet,after,hit.contacts,4).events[0].type,'separate');
});
test('multiple material units persist; movement recorded with no renderer and actual Morph3D manifold generated on demand',async()=>{
 const s=new SemanticSpacetime();let e;
 for(let i=0;i<3;i++){const src=s.ingest({name:'input'+i,kind:'text',text:text+' '+i});e=s.growEntity({sourceId:src.id,entityId:e?.id});}
 assert.equal(e.formation.agents.length,3);assert.equal(e.formation.bonds.length,2);
 const t=e.formation.tick,identity=e.id;
 e=s.pulseEntity(identity,24);assert.equal(e.formation.tick,t+24);assert.ok(s.rows('encounter').length);
 assert.ok(s.rows('movement').at(-1).frames.length===24);assert.equal(s.entity3D(identity).metrics.integrity,1);
 const restored=SemanticSpacetime.restore(s.checkpoint());assert.deepEqual(restored.entities(),s.entities());assert.deepEqual(restored.rows('encounter'),s.rows('encounter'));
 assert.equal(restored.entity3D(identity).metrics.integrity,1);
 const a=restored.bindAddress(identity,coord(10),'test fixture only');assert.deepEqual(restored.coordinate(identity).dimensionalAddress,a);
});
test('project repair generates real executable HTML, executes controlled fixture and preserves original',async()=>{
 const s=new SemanticSpacetime(),original='<h1 id="app">Before</h1><script src="wrong/main.js"></script>';
 const result=await s.finishProject([{name:'index.html',content:original},{name:'main.js',content:'document.getElementById("app").textContent="Ready";'}],{requiredIds:['app']});
 assert.equal(result.status,'static-and-declared-tests-passed');assert.equal(result.rounds[0].checks.some(c=>!c.passed),true);assert.equal(result.rounds[1].checks.every(c=>c.passed),true);
 const dom={textContent:'Before'};vm.runInNewContext(result.html.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1],{document:{getElementById:k=>k==='app'?dom:null}},{timeout:1000});
 assert.equal(dom.textContent,'Ready');assert.match(original,/wrong\/main.js/);assert.ok(s.entities().at(-1).formation.agents.length>=2);
 const restored=SemanticSpacetime.restore(s.checkpoint());assert.equal(restored.journal.entries.filter(x=>x.type==='project-result').length,1);
});
test('original tool-growth learns Boolean structure and emits executable standalone JS, reuses it after restore',async()=>{
 const s=new SemanticSpacetime(),table={path:'xor.js',name:'xor',arity:2,cases:[{args:[0,0],out:0},{args:[0,1],out:1},{args:[1,0],out:1},{args:[1,1],out:0}]};
 const input=[{name:'index.html',content:'<h1 id="app">XOR</h1>'}];
 const result=await s.finishProject(input,{truthTables:[table]});assert.equal(result.capabilities[0].passed,true);
 const code=result.capabilities[0].code,m=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));for(const c of table.cases)assert.equal(m.xor(...c.args),c.out);
 const recovered=SemanticSpacetime.restore(s.checkpoint());const again=await recovered.finishProject(input,{truthTables:[{...table,path:'logic.js',name:'logic'}]});assert.equal(again.capabilities[0].candidates[0].method,'retained arrangement');
});
test('generated PowerPoint and source ZIP have real archive entries, XML and editable text',async()=>{
 const bytes=powerPoint([{title:'Slide 1',lines:['Editable text']}]);const archive=await unpackZipEntries(bytes),slide=archive.entries.find(e=>e.name==='ppt/slides/slide1.xml');
 assert.ok(slide);assert.match(new TextDecoder().decode(slide.bytes),/<a:t>Editable text<\/a:t>/);
 const file=(await unpackZipEntries(zipStore([{name:'app/main.js',content:'export const x=1;'}]))).entries[0];assert.equal(new TextDecoder().decode(file.bytes),'export const x=1;');
});
test('patterns beyond the original excerpt are learned and persist',()=>{
 const s=new SemanticSpacetime();s.ingest({name:'long manuscript',kind:'text',text:'ordinary words '.repeat(1800)+'xyloterm beacon zephyrterm beacon xyloterm'});
 assert.ok(s.recognize('xyloterm').neighbors.some(x=>x.term==='zephyrterm'||x.term==='beacon'));
 assert.deepEqual(SemanticSpacetime.restore(s.checkpoint()).recognize('xyloterm'),s.recognize('xyloterm'));
});
