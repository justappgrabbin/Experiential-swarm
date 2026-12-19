// Bounded, discrete quantitative Signal Temporal Logic (STL) and symbolic
// direction transfer. ReWARD-inspired, not a recreation of its trained model.
const finite=x=>typeof x==='number'&&Number.isFinite(x);
export function robustness(form,trace,t=0){
 if(!trace.length||t<0||t>=trace.length)throw Error('invalid trace position');
 if(form.op==='ge'||form.op==='le'){
  const v=trace[t][form.metric];if(!finite(v)||!finite(form.value))throw Error('missing measured metric '+form.metric);
  return form.op==='ge'?v-form.value:form.value-v;
 }
 if(form.op==='not')return -robustness(form.arg,trace,t);
 if(form.op==='and'||form.op==='or'){
  if(!form.args?.length)throw Error('empty connective');
  const values=form.args.map(f=>robustness(f,trace,t));return (form.op==='and'?Math.min:Math.max)(...values);
 }
 if(form.op==='always'||form.op==='eventually'){
  const lo=t+form.start,hi=t+form.end;
  if(!Number.isInteger(lo)||!Number.isInteger(hi)||lo<t||hi<lo||hi>=trace.length)throw Error('incomplete temporal window');
  const values=[];for(let i=lo;i<=hi;i++)values.push(robustness(form.arg,trace,i));
  return (form.op==='always'?Math.min:Math.max)(...values);
 }
 throw Error('unsupported temporal operator');
}
export function evaluate(specs,trace){
 if(!Array.isArray(specs)||!specs.length)throw Error('explicit specifications required');
 const checks=specs.map(s=>{
  try{const margin=robustness(s.formula,trace);return {id:s.id,kind:s.hard?'required':'objective',margin,passed:margin>=0};}
  catch(error){return {id:s.id,kind:s.hard?'required':'objective',passed:false,margin:null,reason:error.message};}
 });
 const valid=checks.every(c=>c.kind!=='required'||c.passed);
 const scored=checks.filter(c=>c.margin!==null),quality=scored.length?scored.reduce((s,c)=>s+Math.max(0,Math.min(1,.5+c.margin/2)),0)/scored.length:0;
 return {valid,quality,reward:valid?quality:0,checks};
}
export function normalizedDirection(values,descriptors){
 return Object.fromEntries(descriptors.map(d=>{
  if(!finite(values[d.metric])||!finite(d.low)||!finite(d.high)||d.high<=d.low||![1,-1].includes(d.sign))throw Error('bad domain measurement');
  return [d.primitive,d.sign*(Math.max(0,Math.min(1,(values[d.metric]-d.low)/(d.high-d.low))))];
 }));
}
export function transferDirections(source,target,before,after){
 const a=normalizedDirection(before,source),b=normalizedDirection(after,source);
 const delta=Object.fromEntries(Object.keys(a).map(k=>[k,b[k]-a[k]]));
 const predictions=target.map(d=>{
  if(!Object.hasOwn(delta,d.primitive)||!finite(d.low)||!finite(d.high)||d.high<=d.low||![1,-1].includes(d.sign))throw Error('unmapped objective');
  return {metric:d.metric,delta:delta[d.primitive]*(d.high-d.low)*d.sign,primitive:d.primitive};
 });
 return {predictions,scope:'explicit aligned primitives; requires target validation'};
}
export function selectPolicy(actions,scores,iteration){
 if(!actions.length)throw Error('no actions');
 const unseen=actions.find(a=>!(scores[a]?.n));if(unseen)return unseen;
 return [...actions].sort((a,b)=>(scores[b].mean+Math.sqrt(2*Math.log(iteration+1)/scores[b].n))-(scores[a].mean+Math.sqrt(2*Math.log(iteration+1)/scores[a].n))||a.localeCompare(b))[0];
}
export function updatePolicy(previous,reward){
 if(!finite(reward)||reward<0||reward>1)throw Error('invalid reward');
 const n=(previous?.n??0)+1;return {n,mean:(previous?.mean??0)+(reward-(previous?.mean??0))/n};
}
