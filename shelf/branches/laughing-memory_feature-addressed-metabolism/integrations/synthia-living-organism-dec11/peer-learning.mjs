// Host-owned interaction boundary. Agents receive only their own public inbox.
// No registry, executable code, episode memory or debug state is transferred.
export class PeerLearning {
  #agents = new Map(); #events = []; #near;
  constructor(areNeighbors) { if(typeof areNeighbors !== 'function') throw new TypeError('world adjacency required'); this.#near=areNeighbors; }
  register(id, swarm) { if(this.#agents.has(id)) throw Error('duplicate agent'); this.#agents.set(id,{swarm,inbox:[],knowledge:[]}); }
  #agent(id) { const a=this.#agents.get(id); if(!a) throw Error('unknown agent'); return a; }
  #record(event) { const e=structuredClone({...event,id:this.#events.length+1}); this.#events.push(e); return e; }
  speak(from,to,text) {
    this.#agent(from); const target=this.#agent(to);
    if(from===to || !this.#near(from,to)) return false;
    if(typeof text!=='string' || text.length>4096) throw Error('invalid utterance');
    const e=this.#record({kind:'speech',from,to,text}); target.inbox.push(e); return true;
  }
  perceive(id) { return structuredClone(this.#agent(id).inbox); }
  // Explicit learner action: try a composition using its own existing tools.
  practice(id, eventId, first, second) {
    const a=this.#agent(id), speech=a.inbox.find(e=>e.id===eventId);
    if(!speech) throw Error('utterance not perceived');
    if(typeof first!=='string'||typeof second!=='string') throw Error('invalid composition');
    const name=first+'>'+second;
    const existed=!!a.swarm.primitive(name);
    if(!existed && a.swarm.primitive(first) && a.swarm.primitive(second)) a.swarm._grow(first,second);
    const acquired=!existed && !!a.swarm.primitive(name);
    const e=this.#record({kind:'practice',agent:id,utterance:eventId,helper:speech.from,first,second,acquired});
    // The utterance is evidence of contact, not proof that its contents caused learning.
    a.knowledge.push({kind:'taught',event:eventId,helper:speech.from,text:speech.text});
    a.knowledge.push({kind:'practiced',event:e.id,capability:name,acquired});
    return {acquired,name};
  }
  knowledge(id) { return structuredClone(this.#agent(id).knowledge); }
  // Bind identity at the trusted host boundary; never expose the controller.
  actor(id) {
    this.#agent(id);
    return Object.freeze({
      speak: (to,text)=>this.speak(id,to,text),
      perceive: ()=>this.perceive(id),
      practice: (eventId,first,second)=>this.practice(id,eventId,first,second),
      knowledge: ()=>this.knowledge(id)
    });
  }
  // Host-only access; never pass this object to an agent/model.
  evidence() { return structuredClone(this.#events); }
}
