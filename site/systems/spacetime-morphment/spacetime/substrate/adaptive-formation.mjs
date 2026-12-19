/**
 * Bounded local 2D search over the existing Synthia FormationBridge; no independent
 * canonical state, scheduling server, LLM, arbitrary JS evaluator or worker.
 * PSO/GA/ABC are explicit computational heuristics; not psychological theories.
 * Inspired by the user's audited Python PSO/GA/ABC donor, independently translated
 * into a small inspectable JS formation-search adapter because Python is disallowed.
 */
const clip=n=>Math.max(-1,Math.min(1,n));
function rng(seed){if(!Number.isInteger(seed))throw new TypeError('integer seed required');let s=(seed>>>0)||1;return ()=>((s^=s<<13,s^=s>>>17,s^=s<<5),(s>>>0)/4294967296);}
function normalize(from, candidate, motion='FREE'){
  let x=clip(candidate.x),y=clip(candidate.y);
  if(motion==='STILL')return {...from};
  if(motion==='UP')return {x:from.x,y:Math.max(from.y,y)};
  if(motion==='HORIZONTAL')return {x,y:from.y};
  if(motion==='DIAGONAL'){
    const d=((x-from.x)+(y-from.y))/2;
    const low=Math.max(-1-from.x,-1-from.y),high=Math.min(1-from.x,1-from.y);
    const c=Math.max(low,Math.min(high,d));return {x:from.x+c,y:from.y+c};
  }
  if(motion==='FREE')return {x,y};
  throw new RangeError(`Unsupported motion constraint: ${motion}`);
}
export function optimizeFormation(forms,id,{method='HYBRID',steps=16,population=12,seed=31,commit=true}={}){
  if(!['PSO','GA','ABC','HYBRID'].includes(method))throw new RangeError('algorithm must be PSO, GA, ABC, or HYBRID');
  if(!Number.isInteger(steps)||steps<1||steps>128)throw new RangeError('steps must be 1..128');
  if(!Number.isInteger(population)||population<4||population>40)throw new RangeError('population must be 4..40');
  const swarm=forms.swarm, node=swarm.state.ledger.get(id);
  if(!node)throw new Error('formation identity required');
  const state=forms._projection(),members=node.components.filter(k=>state.active.get(k)!==false);
  if(!members.length)throw new Error('formation has no active members');
  const target=state.targets.get(id);
  if(!target?.length)throw new Error('formation has no target');
  const start=members.map(k=>structuredClone(state.coords.get(k)));
  const constraints=members.map(k=>{
    let motion='FREE';for(const event of swarm.journal.entries){
      if(event.type==='particle-motion-constraint'&&event.payload.id===k)motion=event.payload.motion;
    }return motion;
  });
  const r=rng(seed);
  const cost=pts=>{
    const moment=forms.moments;
    const A=moment.calculateLegendreMoments(pts), B=moment.calculateLegendreMoments(target);
    const momentError=moment.momentError(A,B);
    const pointError=Math.sqrt(pts.reduce((s,p,i)=>s+(p.x-target[i%target.length].x)**2+(p.y-target[i%target.length].y)**2,0)/pts.length);
    return momentError+pointError;
  };
  const normal=candidate=>candidate.map((p,i)=>normalize(start[i],p,constraints[i]));
  const random=()=>normal(start.map(p=>({x:p.x+(r()-.5)*1.6,y:p.y+(r()-.5)*1.6})));
  let pool=Array.from({length:population},(_,i)=>({pts:i===0?start:random(),v:start.map(()=>({x:0,y:0}))}));
  for(const q of pool){q.f=cost(q.pts);q.best=structuredClone(q.pts);q.bestF=q.f;}
  let best={pts:structuredClone(start),f:cost(start)},previousBest=best.f;
  const found=q=>{if(q.f<best.f-1e-12)best={pts:structuredClone(q.pts),f:q.f};};
  pool.forEach(found);
  const stages=[];
  for(let n=0;n<steps;n++){
    const algorithm=method==='HYBRID'?['PSO','GA','ABC'][n%3]:method;
    if(algorithm==='PSO'){
      for(const q of pool){
        const pts=q.pts.map((p,i)=>{
          const velocity=q.v[i];const next={};
          for(const axis of ['x','y']){velocity[axis]=0.53*velocity[axis]+1.17*r()*(q.best[i][axis]-p[axis])+1.23*r()*(best.pts[i][axis]-p[axis]);next[axis]=p[axis]+velocity[axis];}
          return next;
        });q.pts=normal(pts);q.f=cost(q.pts);
        if(q.f<q.bestF){q.best=structuredClone(q.pts);q.bestF=q.f;}found(q);
      }
    } else if(algorithm==='GA'){
      pool.sort((a,b)=>a.f-b.f); const elites=pool.slice(0,Math.max(2,Math.floor(population/3)));
      const next=[...elites.map(x=>({...x,pts:structuredClone(x.pts)}))];
      while(next.length<population){const a=elites[Math.floor(r()*elites.length)],b=elites[Math.floor(r()*elites.length)];
        const pts=normal(a.pts.map((p,i)=>({x:(r()<.5?p.x:b.pts[i].x)+(r()-.5)*.4,y:(r()<.5?p.y:b.pts[i].y)+(r()-.5)*.4})));
        const q={pts,v:start.map(()=>({x:0,y:0})),f:cost(pts),best:structuredClone(pts),bestF:cost(pts)};next.push(q);found(q);
      }pool=next;
    } else {
      for(let i=0;i<pool.length;i++){
        const q=pool[i],other=pool[(i+1+Math.floor(r()*(pool.length-1)))%pool.length];
        const pts=normal(q.pts.map((p,j)=>({x:p.x+(r()*2-1)*(p.x-other.pts[j].x),y:p.y+(r()*2-1)*(p.y-other.pts[j].y)})));
        const f=cost(pts);if(f<q.f){q.pts=pts;q.f=f;if(f<q.bestF){q.best=structuredClone(pts);q.bestF=f;}found(q);}
      }
      const worst=pool.reduce((acc,q,i)=>q.f>pool[acc].f?i:acc,0);const points=random();const f=cost(points);
      if(f<pool[worst].f){pool[worst]={pts:points,f,v:start.map(()=>({x:0,y:0})),best:structuredClone(points),bestF:f};found(pool[worst]);}
    }
    stages.push({step:n+1,algorithm,bestCost:best.f});
  }
  // Each search is non-destructive until a better candidate is available.
  const improved=best.f<previousBest-1e-12;
  if(commit&&improved)for(let i=0;i<members.length;i++)forms.moveParticle(members[i],best.pts[i]);
  const record={id,method,steps,population,seed,improved,committed:Boolean(commit&&improved),beforeCost:previousBest,afterCost:best.f,stages,
    source:'recovered Synthia LegendreFormationMoments; bounded JS PSO/GA/ABC computational adapter',
    caveat:'Optimization is only of the supplied 2D formation; no inferred ontological properties'};
  swarm.journal.append('formation-optimization',record);
  return { ...record,bestPoints:structuredClone(best.pts),measurement:forms.measure(id)};
}
