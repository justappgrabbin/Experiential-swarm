// User-supplied numerical state transforms, scoped to individual cells.
// These are 8-number state buffers, not transformer KV caches.
export const SENSORY_SCHEMA='synthia.live-chemical-touch/v1';
export const PRIMITIVES={
 PlanExecute(cache,sensory){for(let i=0;i<8;i++)cache[i]=Math.tanh(sensory[i%sensory.length]*1.35+cache[i]*.4);return cache;},
 Review(cache,sensory){const mean=cache.reduce((a,b)=>a+b,0)/cache.length;for(let i=0;i<8;i++)cache[i]=cache[i]*.7+(sensory[i%sensory.length]-mean)*.5;return cache;},
 VoteSelect(cache){const max=Math.max(...cache.map(Math.abs),.001);for(let i=0;i<8;i++)cache[i]=Math.sign(cache[i])*Math.pow(Math.abs(cache[i]/max),.75);return cache;}
};
export function spliceCache(target,source,offset){return Float32Array.from(target,(v,i)=>v*Math.cos(((i+offset)/target.length)*Math.PI*.25)+source[(i+offset)%source.length]*.65);}
export function cosineSim(a,b){if(a.length!==b.length)throw Error('Schema mismatch');let dot=0,na=0,nb=0,n=0;for(let i=0;i<a.length;i++){if(a[i]==null||b[i]==null)continue;dot+=a[i]*b[i];na+=a[i]**2;nb+=b[i]**2;n++;}return n&&na&&nb?dot/Math.sqrt(na*nb):null;}
export function sensoryPacket(food,senses){return {schema:SENSORY_SCHEMA,values:[...(food?.profile??Array(6).fill(null)),...['light','motion','sound','touch','acceleration','chemical'].map(k=>senses[k]?.value??null)],sources:[...Array(6).fill(food?'virtual food':'unavailable'),...['light','motion','sound','touch','acceleration','chemical'].map(k=>senses[k]?.source??'unavailable')]};}
