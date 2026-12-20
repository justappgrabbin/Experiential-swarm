// Trusted host only. Derive learning from independently recorded terminal outcomes.
export class VerifiedLearning {
  #world; #mesh; #evaluate; #namespace;
  constructor({world,mesh,evaluate,namespace}) {
    if(typeof evaluate!=='function'||typeof namespace!=='string'||!namespace) throw Error('Host evaluator and stable journal namespace required');
    this.#world=world; this.#mesh=mesh; this.#evaluate=evaluate; this.#namespace=namespace;
  }
  reconcile() {
    const events=this.#world.evidence();
    const attempts=new Map(events.filter(e=>e.kind==='attempt').map(e=>[e.id,e]));
    for(const outcome of events) {
      if(outcome.kind!=='consequence'||outcome.enacted!==true) continue;
      const attempt=attempts.get(outcome.attempt);
      if(!attempt||attempt.agent!==outcome.agent) continue;
      const id=JSON.stringify([this.#namespace,outcome.id]);
      if(this.#mesh.events.has(id)) continue;
      const gain=this.#evaluate(structuredClone(attempt),structuredClone(outcome));
      if(!gain) continue;
      this.#mesh.record({...gain,id,actor:outcome.agent});
    }
  }
}
