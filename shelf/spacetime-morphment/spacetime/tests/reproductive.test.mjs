import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {SemanticSpacetime} from '../spacetime/core.mjs';
import {compileLocalModules} from '../spacetime/local-modules.mjs';
const source=(s,name='source.txt')=>s.ingest({name,kind:'text',text:'Lowercase letters and join the words with hyphens. '+name});
const slug={name:'slugify',path:'slug.js',cases:[{args:['Hello World'],out:'hello-world'},{args:['Swarm Grows Up'],out:'swarm-grows-up'},{args:['Big Red Dog'],out:'big-red-dog'}]};
function setup(){const s=new SemanticSpacetime(),src=source(s),r=s.reproduction,child=r.birth({sourceIds:[src.id]});return {s,src,r,child};}
test('v64 birth creates eight material units with source provenance and no invented ontology',()=>{
 const {s,src,r,child}=setup();assert.equal(child.units.length,8);assert.equal(new Set(child.units.map(u=>u.id)).size,8);
 assert(child.units.every(u=>u.sourceId===src.id&&u.ontology===null&&u.lines.length===6));
 assert.equal(child.genome.parent,'semantic-spacetime');assert.equal(child.genome.holes.length,4);
 assert.equal(s.coordinate(child.id).id,child.id);assert.equal(r.history(child.id).length,1);
});
test('bonded v64 units independently construct executable slugification with held-out test',async()=>{
 const {r,child}=setup(),result=r.learn(child.id,slug);
 assert.equal(result.passed,true);assert.equal(result.method,'v64 bonded-unit construction');assert.equal(result.checks.at(-1).heldOut,true);
 assert(result.plan.length>=2);assert(result.plan.every(s=>child.units.some(u=>u.id===s.unit)));
 assert.equal(r.perform(child.id,result.capabilityId,['The Quick Fox']),'the-quick-fox');
 const mod=await import('data:text/javascript;base64,'+Buffer.from(result.code).toString('base64'));
 assert.equal(mod.slugify('A Different Test'),'a-different-test');
});
test('contradicting withheld example does not get retained and does not mutate culture',()=>{
 const {r,child}=setup(),before=r.get(child.id),result=r.learn(child.id,{...slug,cases:[...slug.cases.slice(0,2),{args:['Big Red Dog'],out:'!!IMPOSSIBLE TRAINING HOLDOUT!!'}]});
 assert.equal(result.passed,false);assert.equal(r.capabilities().length,0);assert.deepEqual(r.get(child.id),before);
});
test('descendant and grandchild inherit a tested function, independent lineage and reusable formation',()=>{
 const {s,r,child}=setup(),learn=r.learn(child.id,slug),parent=r.get(child.id);
 const c=r.birth({parentId:child.id,purpose:'Text tools'}),g=r.birth({parentId:c.id,purpose:'Publishing tools'});
 assert.equal(c.generation,2);assert.equal(g.generation,3);assert.equal(g.parentId,c.id);
 assert(c.units.every(u=>parent.units.some(p=>u.ancestorId===p.id&&u.id!==p.id)));
 assert.deepEqual(c.capabilityIds,[learn.capabilityId]);assert.equal(r.perform(g.id,learn.capabilityId,['New Input']),'new-input');
 const reuse=r.learn(g.id,{...slug,name:'makeURL',path:'url.js'});assert.equal(reuse.reused,true);
 assert.equal(r.capabilities().length,1);assert.deepEqual(r.get(child.id),parent);assert.equal(s.rows('repro-execution').length,1);
});
test('source absorption adds material, not replacing existing units',()=>{
 const {s,r,child}=setup(),other=source(s,'second.txt'),updated=r.absorb(child.id,[other.id]);
 assert.equal(updated.units.length,16);assert(child.units.every(u=>updated.units.some(v=>v.id===u.id)));
 assert.equal(r.absorb(child.id,[other.id]).units.length,16);
});
test('3D helix and ring transitions preserve identity, sparse encounter-driven nets and motion replay',()=>{
 const {r,child}=setup(),first=r.advance(child.id,{shape:'ring',steps:40}),second=r.advance(child.id,{shape:'helix',steps:40});
 assert.deepEqual(first.units.map(u=>u.id),second.units.map(u=>u.id));
 assert(second.units.some((u,i)=>u.position[1]!==first.units[i].position[1]));
 assert(first.error<.02);assert(second.error<.02);
 assert(r.history(child.id).length===81);assert(r.rows('encounter').length>0);
 assert(first.net.synapses.length>0);assert(first.net.synapses.every(e=>e.w>=0&&e.w<=1));
 const m=r.mesh(child.id,{quality:14});assert(m.mesh.vertices.length>0);assert(m.mesh.triangles.length>0);
});
test('cross-lineage motion produces events and selectively transfers earned capability only on contact',()=>{
 const {r,child}=setup(),learn=r.learn(child.id,slug),other=r.birth({purpose:'Separate swarm'});
 assert(!other.capabilityIds.includes(learn.capabilityId));assert.throws(()=>r.meet(child.id,other.id,{transfer:['nonexistent']}),/earned/);
 const crossing=r.meet(child.id,other.id,{steps:24,transfer:[learn.capabilityId]});
 assert(crossing.events.some(e=>e.type==='meet'||e.type==='cross'));
 assert.deepEqual(crossing.transferred,[learn.capabilityId]);
 assert.equal(r.perform(other.id,learn.capabilityId,['Shared Skill']),'shared-skill');
 assert.notDeepEqual(r.get(other.id).worldAnchor,other.worldAnchor);assert.equal(r.rows('cross-swarm-movement').length,1);
});
test('portable independent checkpoint restores child and tested code without private user phases or sibling records',()=>{
 const {s,r,child}=setup(),cap=r.learn(child.id,slug);s.recordUserPhase({userId:'private',phaseId:'x',observation:{secret:'not shared'}});
 const heir=r.birth({parentId:child.id});r.birth({purpose:'unrelated sibling'});
 const isolated=SemanticSpacetime.restore(r.portable(heir.id).checkpoint);
 assert.equal(isolated.reproduction.children().length,1);assert.equal(isolated.rows('user-phase').length,0);
 assert.equal(isolated.reproduction.perform(heir.id,cap.capabilityId,['Separate Runtime']),'separate-runtime');
 const g=isolated.reproduction.birth({parentId:heir.id});assert.equal(g.generation,3);assert.equal(isolated.reproduction.perform(g.id,cap.capabilityId,['Grand Child']),'grand-child');
});
test('typed foundry repairs a real missing module, compiles local graph and executes original app behavior',async()=>{
 const s=new SemanticSpacetime(),original=[{name:'index.html',content:'<!doctype html><h1 id="app">Before</h1><script type="module" src="main.js"></script>'},{name:'main.js',content:'import {slugify} from "./slug.js";document.getElementById("app").textContent=slugify("Hello World");'}],before=structuredClone(original);
 const r=await s.reproduction.repairProject(original,{requiredIds:['app'],functions:[slug]});
 assert.deepEqual(original,before);assert.equal(r.status,'static-and-declared-tests-passed');assert(r.sourceFiles.some(f=>f.name==='slug.js'));
 assert.equal(r.reproductive.reports[0].passed,true);const node={textContent:'Before'};
 const script=r.html.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
 vm.runInNewContext(script,{document:{getElementById:()=>node}},{timeout:1000});
 assert.equal(node.textContent,'hello-world');
});
test('local compiler rejects missing and dynamic dependencies instead of claiming completion',()=>{
 const h='<script type="module" data-synthia-origin="main.js">x</script>',f=t=>[{name:'main.js',bytes:new TextEncoder().encode(t)}];
 assert.equal(compileLocalModules(h,f('import "./unknown.js"')).ok,false);
 assert.equal(compileLocalModules(h,f('import("./dynamic.js")')).ok,false);
});
test('actual child produces a genome, OBJ and editable PowerPoint through existing expression producers',async()=>{
 const {r,child}=setup();
 const genome=await r.express(child.id,{kind:'genome'});assert.equal(JSON.parse(genome.content).genome.schema,'synthia-child/1');
 const mesh=await r.express(child.id,{kind:'mesh'});assert(mesh.content.includes('\nv '));
 const deck=await r.express(child.id,{kind:'presentation'});assert.deepEqual([...deck.content.slice(0,4)],[80,75,3,4]);
 const novel=await r.express(child.id,{kind:'novel'});assert(novel.content.includes('<html'));
 assert.equal(r.rows('expression').length,4);
});
test('checkpoint replay restores descendant state, events, capability and deterministic next step',()=>{
 const {s,r,child}=setup(),learn=r.learn(child.id,slug);r.advance(child.id,{shape:'grid',steps:5});
 const other=SemanticSpacetime.restore(s.checkpoint());
 assert.deepEqual(other.reproduction.get(child.id),r.get(child.id));
 assert.equal(other.reproduction.perform(child.id,learn.capabilityId,['Replay Check']),'replay-check');
 assert.deepEqual(other.reproduction.advance(child.id,{steps:4}),r.advance(child.id,{steps:4}));
});
test('HTML bundle contains working reproduction engine in a non-Node context',()=>{
 const ctx={console,TextEncoder,TextDecoder,structuredClone,Uint8Array,ArrayBuffer,DataView,URL,atob,btoa,crypto:globalThis.crypto};
 vm.createContext(ctx);vm.runInContext(readFileSync(new URL('../spacetime/bundle.js',import.meta.url),'utf8'),ctx,{timeout:4000});
 const count=vm.runInContext("const s=new SemanticSpacetimeCore.SemanticSpacetime();s.ingest({name:'file.txt',kind:'text',text:'Local source'});s.reproduction.birth().units.length",ctx,{timeout:4000});assert.equal(count,8);
});
test('unified v64 spatial operations become tested executable 3D numerical tools',()=>{
 const {r,child}=setup(),result=r.learn(child.id,{name:'squaredDistance',inputTypes:['point3','point3'],outputType:'number',cases:[{args:[[0,0,0],[2,3,4]],out:29},{args:[[1,2,3],[4,6,3]],out:25},{args:[[0,2,-1],[2,1,1]],out:9}]});
 assert.equal(result.passed,true);assert.equal(r.perform(child.id,result.capabilityId,[[1,1,1],[3,4,5]]),29);
});
test('actual offline HTML control handlers create, learn, run and export an isolated descendant HTML',async()=>{
 const html=readFileSync(new URL('../Synthia-Semantic-Spacetime.html',import.meta.url),'utf8'),els=new Map(),saved=new Map();
 const make=()=>({children:[],value:'',textContent:'',hidden:false,files:[],style:{},append(...x){this.children.push(...x);},replaceChildren(...x){this.children=x;},addEventListener(){},getContext(){return {};},querySelectorAll(){return this.children.flatMap(e=>e.children??[]).filter(e=>e.checked);}});
 for(const m of html.matchAll(/\bid="([\w-]+)"/g))els.set(m[1],make());
 const document={documentElement:{outerHTML:html.replace(/^<!doctype html>/i,'')},getElementById:id=>els.get(id),createElement:make,createTextNode:text=>({textContent:text}),hidden:false};
 const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
 els.get('portableSeed').textContent='null';els.get('engine').textContent=scripts.find(m=>m[1].includes('id="engine"'))[2];
 const ctx={document,console,TextEncoder,TextDecoder,structuredClone,Uint8Array,ArrayBuffer,DataView,URL,atob,btoa,crypto:globalThis.crypto,setTimeout,clearTimeout,AndroidHost:{save:(name,content)=>saved.set(name,content)}};
 vm.createContext(ctx);
 for(const m of scripts)if(!/type="(?:module|text\/plain|application\/json)"/.test(m[1]))vm.runInContext(m[2],ctx,{timeout:4000});
 vm.runInContext("sys.ingest({name:'example.txt',kind:'text',text:'Words <example> become slugs'});",ctx);
 await els.get('birthRoot').onclick();els.get('childExample').onclick();await els.get('childLearn').onclick();
 assert.equal(JSON.parse(els.get('childReceipt').textContent).passed,true);
 const cap=vm.runInContext('sys.reproduction.get(activeChild).capabilityIds[0]',ctx);els.get('childCapability').value=cap;
 await els.get('childRun').onclick();assert.equal(JSON.parse(els.get('childReceipt').textContent).output,'this-swarm-learns');
 await els.get('cloneRuntime').onclick();const generated=[...saved.entries()].find(([n])=>n.endsWith('-Synthia.html'));
 assert(generated);const raw=generated[1].match(/<script type="application\/json" id="portableSeed">([\s\S]*?)<\/script>/)[1];
 assert(raw.includes('\\u003c'));const p=JSON.parse(raw),restored=SemanticSpacetime.restore(p.checkpoint);
 assert.equal(restored.reproduction.perform(p.id,cap,['Clone Ready']),'clone-ready');
});
