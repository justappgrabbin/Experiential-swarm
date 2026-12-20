/** Additive, constrained source -> existing primitive VM -> reconstructed execution.
 * Supports JSON encoded Synthia primitive IR, not arbitrary JavaScript translation.
 * Never evals input and never modifies donor source.
 */
export async function ingestExecutablePrimitiveJSON(swarm,{id,source,samples=[]}) {
  if(typeof source!=='string') throw new TypeError('source must be JSON text');
  let program;
  try {program=JSON.parse(source);} catch {throw new Error('invalid JSON primitive source');}
  if(!program||typeof program!=='object'||Array.isArray(program))throw new Error('invalid primitive program');
  if(!swarm.vm.canRun(program))throw new Error('unsupported primitive program');
  // First prove the original IR runs for each requested input; no source evaluation.
  const expected=[];
  for(const inputs of samples)expected.push((await swarm.vm.run(program,{inputs})).returnValue);
  // Reduction, recipe registration, and journal are provided by existing modules.
  const inspection=await swarm.inspectSource(`source:${id}`,source,{name:`${id}.json`});
  const recipe=swarm.reducePrimitiveProgram(id,program);
  const reconstructed=swarm.reconstructPrimitiveProgram(id);
  const checks=[];
  for(let i=0;i<samples.length;i++){
    const actual=(await swarm.vm.run(reconstructed,{inputs:samples[i]})).returnValue;
    const equivalent=JSON.stringify(actual)===JSON.stringify(expected[i]);
    checks.push({inputs:structuredClone(samples[i]),equivalent});
    if(!equivalent)throw new Error(`behavioral divergence for sample ${i}`);
  }
  swarm.journal.append('source-to-primitive-verified',{id,recipeFingerprint:recipe.fingerprint,sampleCount:checks.length});
  return {id,inspectionId:inspection.id,recipeFingerprint:recipe.fingerprint,checks,executable:true};
}
