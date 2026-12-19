import {unit,encounter,kinds,returnKind} from './calculator.js'
import {LivingSwarm} from './living.js'
import {addressOf} from './address.js'
import {readFileSync} from 'node:fs'
const lons=JSON.parse(readFileSync('check_chart.json')).lons
for(const rule of ['origin','endpoint','channel','delta']){
 const S=new LivingSwarm({seed:1})
 const paths=lons.map((lon,i)=>{
  const a=addressOf(i,lon,100);S.add(a,'person',i*.002,.5)
  return unit('u'+i,a.planetary,lon,1,a)
 })
 let meetings=0,changed=0,complete=0,conflicts=0
 const returns={},start=performance.now(),cpu=process.cpuUsage()
 for(let i=0;i<100;i++){
  S.link(.12)
  const peers=paths.map(m=>m.witness())
  S.units.forEach(u=>{
   const m=paths[u.id]
   const neighbors=u.bonds.map(e=>({peer:peers[e.a===u.id?e.b:e.a],direct:true,offer:kinds,accept:kinds}))
   meetings+=neighbors.length
   const e=encounter(m,neighbors,{rule})
   if(!e.ref){if(e.unresolved==='competing bindings')conflicts++;return}
   Object.assign(u.address,e.after.state)
   changed+=e.delta.length;complete++
   const k=returnKind(m);returns[k]=(returns[k]||0)+1
  })
 }
 console.log({rule,units:paths.length,rounds:100,meetings,changed,complete,conflicts,returns,ms:performance.now()-start,cpu:process.cpuUsage(cpu)})
}
