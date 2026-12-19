// Host-owned action boundary. The monitor is injected by the trusted world host.
export class WorldContact {
  #monitor; #authorize; #journal; #events=[]; #forecast=new Map(); #busy=new Set();
  constructor({monitor,authorize,journal}) {
    if(typeof monitor!=='function'||typeof authorize!=='function') throw TypeError('host monitor and authorization required');
    this.#monitor=monitor; this.#authorize=authorize; this.#journal=journal;
    if(journal){
      this.#events=structuredClone(journal.read());
      for(const [i,e] of this.#events.entries()){
        if(e.id!==i+1)throw Error('Invalid journal sequence');
        if(e.kind==='forecast')this.#forecast.set(e.agent,e.id);
      }
      // An interrupted outside action must not be silently replayed.
      const completed=new Set(this.#events.filter(e=>['consequence','denied','monitor-error','interrupted'].includes(e.kind)).map(e=>e.attempt));
      for(const e of [...this.#events])if(e.kind==='attempt'&&!completed.has(e.id))this.#record({kind:'interrupted',agent:e.agent,attempt:e.id});
    }
  }
  #record(event) { const e=structuredClone({...event,id:this.#events.length+1}); this.#journal?.append(e); this.#events.push(e); return e.id; }
  actor(agent) {
    return Object.freeze({forecast: prediction=>this.#predict(agent,prediction), contact: action=>this.#contact(agent,action), recall: text=>this.#recall(agent,text)});
  }
  #predict(agent,prediction) {
    if(typeof prediction!=='string'||this.#forecast.has(agent)) throw Error('forecast already recorded or invalid');
    this.#forecast.set(agent,this.#record({kind:'forecast',agent,prediction}));
  }
  async #contact(agent,action) {
    if(!this.#forecast.has(agent)) throw Error('forecast required');
    if(!action||!['phone','street'].includes(action.channel)||typeof action.target!=='string') throw Error('invalid action');
    if(this.#busy.has(agent)) throw Error('action pending');
    const request={channel:action.channel,target:action.target};
    const id=this.#record({kind:'attempt',agent,forecast:this.#forecast.get(agent),action:request});
    this.#busy.add(agent);
    try {
      if(!await this.#authorize(agent,structuredClone(request))) {this.#record({kind:'denied',agent,attempt:id}); return {ok:false};}
      const result=await this.#monitor(agent,structuredClone(request));
      if(!result||typeof result.observation!=='string'||typeof result.enacted!=='boolean') throw Error('invalid monitor receipt');
      this.#record({kind:'consequence',agent,attempt:id,enacted:result.enacted,observation:result.observation,helper:typeof result.helper==='string'?result.helper:null});
      return {ok:result.enacted,observation:result.observation};
    } catch(e) {this.#record({kind:'monitor-error',agent,attempt:id}); return {ok:false};} finally {this.#busy.delete(agent);}
  }
  #recall(agent,text) {
    if(typeof text!=='string'||!this.#forecast.has(agent)) throw Error('invalid recall');
    const attempt=this.#events.findLast(e=>e.agent===agent&&e.kind==='attempt');
    const outcome=attempt&&this.#events.find(e=>e.attempt===attempt.id&&['consequence','denied','monitor-error','interrupted'].includes(e.kind));
    if(!outcome||this.#busy.has(agent)) throw Error('terminal outcome required');
    this.#record({kind:'recall',agent,attempt:attempt.id,text});
  }
  evidence(){return structuredClone(this.#events);}
}
