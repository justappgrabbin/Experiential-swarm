// Host-side bridge: predictions never substitute for fresh world perception.
export async function enactPlan({actor,contact,perceive,goal,maxActions=8}) {
  if (!Number.isInteger(maxActions)||maxActions<1||maxActions>64) throw Error('invalid action budget');
  const trace=[];
  for(let i=0;i<=maxActions;i++) {
    const view=await perceive();
    if(goal.every(f=>view.facts.includes(f))) return {status:'goal-observed',trace};
    if(i===maxActions) return {status:'budget',trace};
    const plan=actor.plan({...view,goal});
    if(!plan?.length) return {status:'no-plan',trace};
    const step=plan[0];
    const contract=view.actions.find(a=>a.id===step.id);
    if(!contract||!contract.requires.every(f=>view.facts.includes(f))||!contract.contact) throw Error('invalid enacted contract');
    const receipt=await contact.contact(contract.contact);
    trace.push({action:contract.id,receipt});
    if(!receipt.ok) return {status:'contact-failed',trace};
  }
}
