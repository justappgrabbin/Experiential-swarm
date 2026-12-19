const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('Morphment-Chain13.html','utf8'),scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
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
 const ctx=vm.createContext({window:{},document:{getElementById:k=>els[k],createElement:()=>new El},Option:class {constructor(text,value){this.value=value}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v}});
 for(let s of scripts.filter(x=>x.includes('const Chain13=')||x.includes('window.addressLab=')))vm.runInContext(s,ctx);
 return [ctx.window.addressLab,els,ctx]
}
let [api,e,ctx]=run();
console.log(e.traceMessage.textContent)
assert(e.traceMessage.textContent.includes('6.4')&&e.traceMessage.textContent.includes('25.4'))
assert.equal(api.fields.length,13)
assert.equal(api.links.length,22);assert.equal(e.paths.children.length,1);console.log("22 bridges, Gate 6 root verified")
const record=Object.fromEntries(api.fields.map((k,i)=>[k,['Movement','Sun','Leo',6,4,2,3,4,0,0,12,53,2][i]]))
assert.equal(api.pack(record).arcSecond,53);assert.equal(api.pack(record).second,12)
for(let bad of [{...record,arc:1},{...record,arcSecond:null},{...record,line:7}])assert.throws(()=>api.pack(bad))
for(const word of ['Triumph','Survival','Meditation','Vitality'])console.log(word,api.find(word).slice(0,3).map(x=>[x.gate,x.line,x.kind,x.page]))
assert.equal(api.find('Triumph').filter(x=>x.exact).length,2)
e.observer.value='Being';e.f_dimension.value='Movement';e.sourceChoice.value='0';e.keepRule.onclick();
;[api,e,ctx]=run();api.inspect('Conflict');assert(e.surface.textContent.includes('FRICTION'))
e.observer.value='Space';e.observer.onchange();assert(!e.contextInfo.textContent.includes('restored'))
e.observer.value='Being';e.observer.onchange();assert(e.contextInfo.textContent.includes('restored'))
let binding=html.slice(html.indexOf(' bindAddress(id,value,evidence){'),html.indexOf(' coordinate(id){'))
let bind=vm.runInContext('({'+binding+'}).bindAddress',ctx),events=[]
bind.call({substrate:{swarm:{state:{ledger:new Map([['agent',true]])}}},rows:()=>events,emit:(name,x)=>events.push(x)},'agent',record,'test')
assert.equal(events[0].address.arcSecond,53)
console.log('PASS script compilation, 13 fields, separation, rejection, chain, alternate titles, local reload, observer isolation, actual binding method with mock ledger')
