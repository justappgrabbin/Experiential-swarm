// Bounded symbolic composition of perceived, host-authorized action contracts.
// Facts are opaque strings; no chart mappings or physical effects are inferred.
export function composePlans({facts, goal, actions, maxDepth=6, maxNodes=2048}) {
  if (!Number.isInteger(maxDepth)||maxDepth<1||maxDepth>12||!Number.isInteger(maxNodes)||maxNodes<1||maxNodes>10000) throw Error('Invalid search bounds');
  const valid = xs => Array.isArray(xs)&&xs.every(x=>typeof x==='string'&&x.length>0);
  if (!valid(facts)||!valid(goal)||!goal.length||!Array.isArray(actions)||actions.length>128) throw Error('Invalid perception');
  for(const a of actions) if (!a||!valid(a.requires)||!valid(a.add)||!valid(a.remove)||!a.id||a.add.some(x=>a.remove.includes(x))) throw Error('Invalid action contract');
  const queue=[{state:new Set(facts),steps:[]}], plans=[]; let visited=0;
  while(queue.length&&visited<maxNodes){
    const {state,steps}=queue.shift(); visited++;
    if(goal.every(x=>state.has(x))){if(steps.length)plans.push(steps);continue;}
    if(steps.length>=maxDepth)continue;
    for(const a of actions){
      if(!a.requires.every(x=>state.has(x)))continue;
      const next=new Set(state);for(const x of a.remove)next.delete(x);for(const x of a.add)next.add(x);
      if(next.size===state.size&&[...next].every(x=>state.has(x)))continue;
      if(queue.length+visited>=maxNodes)break;
      queue.push({state:next,steps:[...steps,a]});
    }
  }
  return plans;
}
