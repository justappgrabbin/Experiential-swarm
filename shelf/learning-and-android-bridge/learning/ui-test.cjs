const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('Synthia-Learning-Swarm.html','utf8'),scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
for(const s of scripts)new vm.Script(s);
const store={};
function run(){
 const els={};
 class El{
 constructor(){this.children=[];this.value='';this.textContent=''}
 set id(k){els[k]=this}
 append(...items){this.children.push(...items)}
 prepend(...items){this.children.unshift(...items)}
 add(item){if(!this.children.length)this.value=String(item.value);this.append(item)}
 replaceChildren(){this.children=[];this.value=''}
 scrollIntoView(){}
 }
 for(let m of html.matchAll(/id="([a-zA-Z0-9_]+)"/g))els[m[1]]=new El;
 els.chaintext.value=html.split('id="chaintext"')[1].split('>')[1].split('<')[0]
 const ctx=vm.createContext({setTimeout,structuredClone,console,TextEncoder,TextDecoder,window:{},document:{getElementById:k=>els[k],createElement:()=>new El},Option:class {constructor(text,value){this.value=value}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v}});
 for(let s of scripts.filter(x=>x.includes('const Chain13=')||x.includes('window.addressLab=')))vm.runInContext(s,ctx);
 return [ctx.window.addressLab,els,ctx]
}
let [api,e,ctx]=run();
console.log(e.traceMessage.textContent)
assert(e.traceMessage.textContent.includes('6.4')&&e.traceMessage.textContent.includes('25.4'))
assert.equal(api.fields.length,13)
assert.equal(api.links.length,22);assert.equal(e.paths.children.length,1);console.log("22 bridges, Gate 6 root verified")

ctx.addressLab=api;ctx.initialSwarm=Promise.resolve();ctx.save=async()=>{};e.swQuery.value="Triumph";e.swX.valueAsNumber=9;e.swY.valueAsNumber=4;
vm.runInContext(html.split('<script id="engine">')[1].split('</script>')[0],ctx)
ctx.sys=new ctx.SemanticSpacetimeCore.SemanticSpacetime();
vm.runInContext(scripts.find(s=>s.includes("globalThis.resumeWorkshop=attach")),ctx)
;(async()=>{
await ctx.workshopReady;
console.log(e.swStatus.textContent,e.swResult.textContent)
assert(e.swResult.textContent.includes('45'));assert.equal(e.swLesson.children.length,3)
e.swGate.value='6';await e.swGate.onchange();assert(e.swLesson.children[2].children[1].textContent.includes('Retreat'.toLowerCase()))
console.log('PASS simulated workshop startup, teaching cards, VM exercise and Gate selection')
})().catch(e=>{console.error(e);process.exitCode=1})
