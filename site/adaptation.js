// Opt-in ring PSO on the three decoded parameters, GA on RGB reception.
// A measured phenotype error feeds the particle's personal best. No candidate
// can update a canonical address or select a transition.
import {mixed,join} from './calculator.js'
const clamp=(v,n)=>Math.max(0,Math.min(v,n))
const loss=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0)
export class DualTrial{
 constructor(samples,seed=17){
  if(samples.length<3)throw Error('three peers required')
  this.seed=seed
  this.units=samples.map(({mask,rgb})=>({x:mixed(mask),velocity:[0,0,0],best:null,rgb:rgb.slice(),score:Infinity}))
 }
 draw(){this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0;return this.seed/2**32}
 step(observed,render){
  const u=this.units
  for(const p of u){
   const score=loss(render(join(...p.x.map(Math.round)),p.rgb),observed)
   if(score<p.score){p.best=p.x.slice();p.score=score;p.material=p.rgb.slice()}
  }
  const updates=u.map((p,i)=>{
   const ring=[p,u[(i+1)%u.length],u[(i+u.length-1)%u.length]].sort((a,b)=>a.score-b.score)
   const velocity=p.velocity.map((v,j)=>.55*v+1.3*this.draw()*(p.best[j]-p.x[j])+1.3*this.draw()*(ring[0].best[j]-p.x[j]))
   const x=velocity.map((v,j)=>clamp(p.x[j]+v,[7,3,1][j]))
   const cut=1+Math.floor(2*this.draw())
   const rgb=ring[0].material.slice(0,cut).concat(ring[1].material.slice(cut))
   const j=Math.floor(this.draw()*3);rgb[j]=clamp(rgb[j]+.1*(this.draw()-.5),1)
   return {velocity,x,rgb}
  })
  updates.forEach((v,i)=>Object.assign(u[i],v))
  return u.map(p=>({mask:join(...p.best.map(Math.round)),rgb:p.material.slice(),loss:p.score}))
 }
}
