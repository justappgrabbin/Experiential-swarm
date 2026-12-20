import test from 'node:test';
import assert from 'node:assert/strict';
import {FileToAppAssembler} from '../app/file-to-app.mjs';
import {LivingSubstrate} from '../substrate/living-substrate.mjs';
const a=(name,content)=>({name,bytes:new TextEncoder().encode(content)});
test('working app output uses actual files and local dependencies without invented visualizations',async()=>{
 const src=[
  a('index.html','<!doctype html><html><head><link rel="stylesheet" href="site.css"></head><body><h1 id="title">Original app</h1><button id="activate">Start</button><script src="run.js"></script></body></html>'),
  a('site.css','#title{color:rgb(12, 61, 123)}'),
  a('run.js','document.getElementById("activate").onclick=()=>document.getElementById("title").textContent="Working from original JS";'),
 ];
 const app=await new FileToAppAssembler().assemble(src);
 assert.equal(app.mode,'existing-executable-web-app');assert.equal(app.entry,'index.html');
 assert.match(app.html,/Working from original JS/);assert.match(app.html,/rgb\(12, 61, 123\)/);
 assert.doesNotMatch(app.html,/src="run.js"/);assert.doesNotMatch(app.html,/href="site.css"/);
 assert.equal(app.sources.length,3);
});
test('no HTML source is labeled asset library; never claims actual app',async()=>{
 const app=await new FileToAppAssembler().assemble([a('notes.md','My original notes'),a('table.csv','name,value\nAlice,3')]);
 assert.equal(app.mode,'asset-library-not-app');assert.match(app.html,/My original notes/);assert.match(app.html,/not<\/strong> an automatically synthesized application/);
 assert.match(app.html,/id="search"/);
});
test('source inspection uses Synthia primitive reducer without heavyweight source retention',async()=>{
 const runtime=new LivingSubstrate();
 const app=await runtime.assembleWebApp([a('index.html','<h1>Hi</h1>')]);
 assert.equal(app.mode,'existing-executable-web-app');
 const source=runtime.journal().find(e=>e.type==='app-source-observed');
 assert.ok(source);assert.equal(source.payload.name,'index.html');
 assert.equal(typeof source.payload.bytes,'number');assert.equal('rawSource' in source.payload,false);
 assert.equal(runtime.swarm.sourceReducer.records.length,0);
 const cp=runtime.checkpoint();assert.equal(cp.schema,'assembled-swarm-v3');
});
test('incoherence routes to direct primitives without preventing existing app use',async()=>{
 const runtime=new LivingSubstrate();const result=await runtime.adaptExpression();
 assert.equal(result.usable,true);assert.equal(result.mode,'stable-or-source-driven');
 const app=await runtime.assembleWebApp([a('index.html','<button>Click me</button>')]);
 assert.match(app.html,/Click me/);
 const event=runtime.journal().find(e=>e.type==='adaptive-expression');assert.ok(event);
});
test('dangerous paths and missing remote dependencies are reported, not silently accepted',async()=>{
 await assert.rejects(()=>new FileToAppAssembler().assemble([a('../secrets.js','data')]),/leaves source root/);
 const out=await new FileToAppAssembler().assemble([a('index.html','<html><script src="https://cdn.example/nonlocal.js"></script></html>')]);
 assert.ok(out.warnings.some(x=>x.includes('External URLs')));
});
function storedZip(files){
 const te=new TextEncoder();const chunks=[],central=[];let offset=0;
 const u16=(d,o,n)=>d.setUint16(o,n,true),u32=(d,o,n)=>d.setUint32(o,n,true);
 for(const [name,contents] of files){
  const nb=te.encode(name),bytes=te.encode(contents),head=new Uint8Array(30+nb.length),v=new DataView(head.buffer);
  u32(v,0,0x04034b50);u16(v,4,20);u16(v,8,0);u32(v,18,bytes.length);u32(v,22,bytes.length);u16(v,26,nb.length);head.set(nb,30);
  chunks.push(head,bytes);
  const center=new Uint8Array(46+nb.length),c=new DataView(center.buffer);
  u32(c,0,0x02014b50);u16(c,4,20);u16(c,6,20);u32(c,20,bytes.length);u32(c,24,bytes.length);u16(c,28,nb.length);u32(c,42,offset);center.set(nb,46);central.push(center);offset+=head.length+bytes.length;
 }
 const centralSize=central.reduce((s,b)=>s+b.length,0),end=new Uint8Array(22),e=new DataView(end.buffer);
 u32(e,0,0x06054b50);u16(e,8,files.length);u16(e,10,files.length);u32(e,12,centralSize);u32(e,16,offset);
 const all=[...chunks,...central,end],out=new Uint8Array(all.reduce((s,b)=>s+b.length,0));let pos=0;for(const c of all){out.set(c,pos);pos+=c.length;}return out;
}
test('uploaded ZIP with HTML, CSS and behavior produces single runnable page using donor ZIP reader',async()=>{
 const zip=storedZip([['site/index.html','<html><head><link rel="stylesheet" href="style.css"></head><body><button id="b">Go</button><script src="app.js"></script></body></html>'],['site/style.css','#b{color:blue}'],['site/app.js','document.querySelector("#b").onclick=()=>document.querySelector("#b").textContent="Running"']]);
 const app=await new FileToAppAssembler().assemble([{name:'myapp.zip',bytes:zip}]);
 assert.equal(app.mode,'existing-executable-web-app');assert.equal(app.sources.length,3);assert.match(app.html,/textContent="Running"/);assert.match(app.html,/#b\{color:blue\}/);
});
test('after coherence loss the computer executes an existing ATO operation instead of stopping',async()=>{
 const runtime=new LivingSubstrate();const m=runtime.createTool({purpose:'orchestrate a workflow system',dimension:'Space',input:'sense build test mount'});
 const id=m.automaton.id;const result=await runtime.runAdaptive({neuralId:'not-yet-formed',toolId:id,input:'sense build test mount'});
 assert.equal(result.engine,'ato-tool');assert.equal(result.usable,true);
 assert.equal(result.result.outputs[id].output,'sense build test mount');
 assert.ok(runtime.journal().some(e=>e.type==='adaptive-execution'&&e.payload.engine==='ato-tool'));
});
test('missing neural, program and tool remain unformed without breaking the computer',async()=>{
 const runtime=new LivingSubstrate();const result=await runtime.runAdaptive({neuralId:'unknown'});
 assert.equal(result.engine,'awaiting-valid-operation');assert.equal(result.usable,true);
 assert.ok(runtime.checkpoint().journal.length>0);
});
