import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const html=readFileSync('Synthia-Addressed-Organism.html','utf8');const script=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
function makeHarness(storage=new Map(),nativeCanvas=null){
 const elements=new Map(),frames=[],intervals=[],timeouts=new Map(),errors=[],draws=[];let timer=0;
 const real=nativeCanvas?.getContext('2d');
 const ctx=real?new Proxy(real,{get(o,k){const v=Reflect.get(o,k,o);return typeof v==='function'?(...args)=>{draws.push([k,...args]);return v.apply(o,args)}:v;},set(o,k,v){return Reflect.set(o,k,v,o)}}):new Proxy({createRadialGradient:()=>({addColorStop(){}})}, {get(o,k){if(k in o)return o[k];return (...args)=>{draws.push([k,...args]);};},set(o,k,v){o[k]=v;return true;}});
 function el(id=''){return {id,textContent:'',value:'',style:{},dataset:{},classList:{toggle(){},add(){},remove(){}},children:[],clientWidth:430,clientHeight:480,width:0,height:0,hidden:true,disabled:false,append(...a){this.children.push(...a);},replaceChildren(...a){this.children=a;},addEventListener(){},getContext(){return ctx;},setPointerCapture(){},click(){return this.onclick?.();}};}
 for(const m of html.matchAll(/\bid="([^"]+)"/g))elements.set(m[1],el(m[1]));const foodBtns=['fruit','protein','mineral','water'].map(food=>({...el(),dataset:{food}}));const document={getElementById:id=>elements.get(id),createElement:()=>el(),querySelectorAll:()=>foodBtns};
 const sandbox={document,console:{error:e=>errors.push(String(e)),log(){},warn(){}},structuredClone,performance:{now:()=>10000},requestAnimationFrame:f=>frames.push(f),setInterval:f=>intervals.push(f),setTimeout:f=>{timeouts.set(++timer,f);return timer;},clearTimeout:id=>timeouts.delete(id),localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},devicePixelRatio:1,AbortController,fetch:async()=>{throw Error('fixture unavailable endpoint')},addEventListener(){},Blob,URL,TextEncoder,TextDecoder};sandbox.window=sandbox;vm.createContext(sandbox);
 return {sandbox,ctx,errors,draws,elements,frames,intervals,foodBtns,storage,async start(){await vm.runInContext(script,sandbox);assert.equal(errors.length,0,errors.join('; '));assert.equal(typeof sandbox.synthiaObservation,'function');},async flush(){for(const f of timeouts.values())f();timeouts.clear();await new Promise(r=>setImmediate(r));},snapshot(){return JSON.parse(JSON.stringify(sandbox.synthiaObservation()));}};
}

test('original scene and new addressed feeding controls execute in exact compiled DOM/canvas harness',async()=>{
const h=makeHarness();await h.start();h.elements.get('pause').click();
h.elements.get('address-food').value='protein';h.elements.get('address-material').value='"living words"';h.elements.get('address-example').click();
h.elements.get('address-feed').click();h.elements.get('pause').click();for(let i=0;i<34;i++)h.intervals[0]();h.elements.get('pause').click();
const after=h.snapshot();assert.ok(after.addressed.counts.processed>0);assert.ok(after.addressed.counts.rejected>0);assert.ok(after.tissue>0);assert.ok(after.differentiation.length>0);assert.equal(after.tick,35);assert.match(h.elements.get('address-effects').textContent,/processed/);
h.frames.shift()();assert.ok(h.draws.some(v=>v[0]==='fillText'&&typeof v[1]==='string'&&v[1].includes('→list')));assert.ok(h.draws.some(v=>v[0]==='bezierCurveTo'));
await h.flush();const restored=makeHarness(h.storage);await restored.start();assert.deepEqual(restored.snapshot(),after);
restored.foodBtns[0].click();assert.equal(restored.snapshot().addressed,null);assert.equal(restored.snapshot().food,'fruit');
console.log(JSON.stringify({mode:'exact built DOM/canvas harness, not screenshot',tick:after.tick,accepted:after.addressed.accepted,waste:after.addressed.waste,counts:after.addressed.counts,tissue:after.tissue,drawCalls:h.draws.length,forms:after.differentiation.map(d=>d.form),replayed:true}));
});

if(process.env.SYNTHIA_CAPTURE==='1')test('native canvas captures exact scene before and after addressed food',async()=>{
 const {createRequire}=await import('node:module');const require=createRequire(import.meta.url);const {createCanvas}=require('@napi-rs/canvas');const {writeFileSync}=await import('node:fs');
 const native=createCanvas(430,480),h=makeHarness(new Map(),native);await h.start();h.elements.get('pause').click();h.frames.shift()();
 writeFileSync('native-body-before.png',native.toBuffer('image/png'));
 h.elements.get('address-food').value='protein';h.elements.get('address-material').value='"living words"';h.elements.get('address-example').click();h.elements.get('address-feed').click();h.elements.get('pause').click();
 for(let i=0;i<34;i++){h.intervals[0]();for(let j=0;j<3;j++)h.frames.shift()();}h.elements.get('pause').click();
 const s=h.snapshot();writeFileSync('native-body-after.png',native.toBuffer('image/png'));writeFileSync('native-body-outcome.json',JSON.stringify({mode:'exact original scene rendered with native @napi-rs/canvas in DOM harness; NOT browser screenshot',width:430,height:480,tick:s.tick,counts:s.addressed.counts,forms:s.differentiation,resources:{reserve:s.reserve,tissue:s.tissue,waste:s.waste,spent:s.spent,intake:s.intake},drawCalls:h.draws.length},null,2));
 assert.ok(s.tissue>0);assert.ok(s.differentiation.length>0);
});
