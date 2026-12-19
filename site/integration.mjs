// Execute the embedded module graph with a minimal DOM harness, no browser claim.
import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('../HexaSwarm.html','utf8')
const imports=JSON.parse(html.split('<script type="importmap">')[1].split('</script>')[0]).imports
const data=new Map()
async function start(){
 const map=new Map(),els={},tick=[]
 const ctx=new Proxy({measureText:t=>({width:String(t).length*8}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(t,k)=>t[k]??(()=>{})})
 const nothing=()=>{}
 function element(tagName='div'){
  return {tagName:tagName.toUpperCase(),style:{},classList:{add:nothing,toggle:nothing,remove:nothing},setAttribute:nothing,appendChild:nothing,append:nothing,replaceChildren:nothing,
    getBoundingClientRect:()=>({left:0,top:0,width:390,height:440,right:390,bottom:440}),getContext:()=>ctx,
    options:[],value:'',dataset:{},children:[],childNodes:[],clientWidth:390,clientHeight:440,addEventListener:nothing,removeEventListener:nothing,add:nothing,scrollIntoView:nothing,querySelectorAll:()=>[]}
 }
 const el=id=>els[id]??=Object.assign(element(),{id,value:({choice:'origin',damping:'bars',lead:'auto'})[id]||''})
 const env={console,URL,URLSearchParams,Response,TextEncoder,TextDecoder,Blob,btoa,atob,crypto,performance,structuredClone,location:new URL('file:///swarm/HexaSwarm.html'),
  setInterval:nothing,clearInterval:nothing,setTimeout:nothing,clearTimeout:nothing,addEventListener:nothing,requestAnimationFrame:f=>tick.push(f),cancelAnimationFrame:nothing,scrollX:0,scrollY:0,devicePixelRatio:1,innerWidth:390,innerHeight:844,
  localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},
  document:{createElement:element,getElementById:el,body:element(),head:element(),addEventListener:nothing,querySelectorAll:()=>[]},
  navigator:{},fetch:async url=>{throw Error('unexpected network '+url)},Option:class{},MutationObserver:class{observe(){}disconnect(){}},ResizeObserver:class{observe(){}},getComputedStyle:()=>({})}
 env.window=env;env.self=env
 const context=vm.createContext(env)
 vm.runInContext(html.split('<script>\n(()=>{const resources=')[1]?'(()=>{const resources='+html.split('<script>\n(()=>{const resources=')[1].split('</script>')[0]:'',context)
 const link=name=>{
  if(!imports[name])throw Error(name)
  if(!map.has(name))map.set(name,new vm.SourceTextModule(Buffer.from(imports[name].split(',')[1],'base64').toString(),{context,identifier:name,importModuleDynamically:async id=>{const m=link(id);if(m.status==='unlinked')await m.link(link);await m.evaluate();return m}}))
  return map.get(name)
 }
 const root=link('hx/entry.js')
 await root.link(link);await root.evaluate()
 console.log('Booted',map.size,'modules and',env.__S.units.length,'units')
 env.nativeHex.advance()
 return {el,env}
}
const {el}=await start()
el('toolName').value='Tail'
el('pairs').value='dishes=>dish\nboxes=>box\nfoxes=>fox'
await el('absorb').onclick()
console.log(el('digestReport').textContent)
assert(data.has('hex.capabilities.1'))
const next=await start()
next.el('toolList').value='Tail'
await next.el('recall').onclick()
console.log(next.el('digestReport').textContent,next.el('tellst').textContent)
assert(next.el('tellst').textContent.includes('Tail'))
const {make,meet,snapshot}=await import('./pocket.js')
const {Pantry}=await import('./assimilation.js')
const g=make(JSON.parse(fs.readFileSync('check_chart.json')).lons),p=new Pantry()
for(let i=0;i<200;i++)meet(g,i,p)
next.el('importTools').files=[{size:p.save().length,text:async()=>snapshot(g,200,p)}]
await next.el('importTools').onchange()
assert.equal(new Pantry(data.get('hex.capabilities.1')).items.size,5)
console.log('PASS four learned tools imported from Pocket alongside existing tool')
