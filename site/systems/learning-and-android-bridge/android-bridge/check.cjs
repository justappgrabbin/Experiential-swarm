const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync(__dirname+'/../app/src/main/assets/Synthia-Swarm.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.equal(scripts.length,2);
let memory;
async function start(){
 const elements={},el=id=>elements[id]??={disabled:true,value:'',replaceChildren(){this.textContent=''},append(x){this.textContent+=x.textContent}};
 const db={transaction(){
  const tx={objectStore(){return {get(){const req={result:structuredClone(memory)};queueMicrotask(()=>{req.onsuccess();tx.oncomplete()});return req},put(x){memory=structuredClone(x)}}}};
  return tx;
 }};
 const ctx=vm.createContext({document:{getElementById:el,createElement:()=>({})},indexedDB:{open(){const req={result:db};queueMicrotask(()=>req.onsuccess());return req}},console,structuredClone,TextEncoder,TextDecoder,performance,setTimeout,clearTimeout,crypto:globalThis.crypto});
 scripts.forEach(s=>vm.runInContext(s,ctx));
 for(let i=0;i<200&&el('learn').disabled;i++)await new Promise(r=>setTimeout(r,10));
 assert.equal(el('learn').disabled,false,el('status').textContent);
 return {el,receive:ctx.receiveProposal}
}
(async()=>{
 let {el,receive}=await start();
 const addr='onto://pod/co-research/swarm';
 el('example').onclick();receive(addr,el('note').value,true);assert(!memory);
 await el('learn').onclick();console.log(el('status').textContent);assert.equal(memory.records.length,1);
 await el('ask').onclick();assert.match(el('answer').textContent,/= 69/);
 await el('learn').onclick();assert.match(el('status').textContent,/Already/);
 ({el,receive}=await start());
 await receive(addr,'Growth requires water.\nwrong(3,4)=13\nwrong(2,1)=5\nwrong(6,3)=39\nwrong(7,9)=60',false);
 console.log(el('history').textContent);assert.match(el('history').textContent,/failed unseen/);assert.match(el('history').textContent,/Shares growth/);
 ({el}=await start());el('address').value=addr;el('query').value='flux(12,7)';await el('ask').onclick();console.log(el('answer').textContent);assert.match(el('answer').textContent,/= 151/);
 el('query').value='growth';await el('ask').onclick();assert.match(el('answer').textContent,/sunlight/i);
 console.log('PASS approval, automatic learning, deduplication, rejection, cross-links, checkpoint restart, execution and recall. Node DOM and IndexedDB stand-ins.');
})().catch(e=>{console.error(e);process.exitCode=1})
