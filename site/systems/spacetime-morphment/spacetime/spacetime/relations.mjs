// Finite operational-context calculus inspired by Zhou §2–4; no quantum claims.
export function fragment(id,from,to,apply){
 if(!id||!from||!to||typeof apply!=='function')throw Error('typed operation required');
 return Object.freeze({id,from,to,apply});
}
export function compose(a,b){
 if(a.to!==b.from)throw Error('incompatible interface');
 return fragment(a.id+'→'+b.id,a.from,b.to,x=>b.apply(a.apply(x)));
}
export function identity(type){return fragment('identity:'+type,type,type,x=>x);}
export function parallel(a,b){
 return fragment(a.id+'⊠'+b.id,a.from+'×'+b.from,a.to+'×'+b.to,([x,y])=>[a.apply(x),b.apply(y)]);
}
export function response(op,contexts){
 if(!Array.isArray(contexts)||!contexts.length)throw Error('nonempty finite context family required');
 return contexts.map(c=>{
  if(c.from!==op.from||c.to!==op.to)throw Error('closing context type mismatch');
  const n=c.measure(op.apply(structuredClone(c.input)));
  if(!Number.isFinite(n)||n<0||n>1)throw Error('closure valuation must be in [0,1]');
  return n;
 });
}
export function equivalent(a,b,contexts,tolerance=0){
 if(a.from!==b.from||a.to!==b.to)return {equivalent:false,reason:'interface mismatch'};
 const x=response(a,contexts),y=response(b,contexts),distance=Math.max(...x.map((v,i)=>Math.abs(v-y[i])));
 return {equivalent:distance<=tolerance,distance,a:x,b:y,scope:'enumerated context family',contexts:contexts.map(c=>c.id)};
}
export function classes(operations,contexts){
 const result=[];
 for(const op of operations){const entry=result.find(e=>equivalent(e[0],op,contexts).equivalent);if(entry)entry.push(op);else result.push([op]);}
 return result.map(xs=>xs.map(x=>x.id));
}
// Atomicity is relative to enumerated instrument/branch family, not metaphysical.
export function atomicWithin(profile,subprofiles,tolerance=1e-9){
 if(!profile.some(n=>n>0))return false;
 const k=profile.findIndex(n=>n>0);
 return subprofiles.every(p=>{
  if(p.length!==profile.length||p.some((v,i)=>v<0||v>profile[i]+tolerance))throw Error('invalid subprofile');
  const scale=p[k]/profile[k];return p.every((v,i)=>Math.abs(v-scale*profile[i])<=tolerance);
 });
}
