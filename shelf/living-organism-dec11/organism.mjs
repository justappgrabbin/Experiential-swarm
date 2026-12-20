import {DynamicSwarm} from './dynamic_swarm.mjs';
import {PRIMITIVES,spliceCache,sensoryPacket,cosineSim} from './sensory-splice.mjs';

// Virtual nutrients are digital resources, never measured chemistry. The existing
// DynamicSwarm remains responsible for executing primitives, bonding and growth.
export const FOODS=Object.freeze({
  fruit:{label:'Citrus',energy:12,profile:[.85,.12,.08,.25,.15,.8]},
  protein:{label:'Umami',energy:18,profile:[.18,.9,.48,.55,.65,.42]},
  mineral:{label:'Minerals',energy:7,profile:[.12,.22,.9,.52,.35,.18]},
  water:{label:'Water',energy:3,profile:[.04,.03,.09,.5,.02,.06]}
});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const DIMS=['Movement','Being','Evolution','Design'];
const CHANNELS=['light','motion','sound','touch','acceleration','chemical'];
export class Organism {
  constructor(){this.body=new DynamicSwarm();this.events=[];this.cells=new Map();this.intake=0;this.spent=0;this.waste=0;this.pressure=0;this.memory=new Map();this.activeFood=null;this.senses={};this.last=null;this.voice=null;this.syncCells();}
  syncCells(){const live=new Set(this.body.units.map(u=>u.id));for(const [id,c] of this.cells)if(!live.has(id)){this.waste+=c.reserve+c.tissue;this.cells.delete(id);}for(const u of this.body.units)if(!this.cells.has(u.id))this.cells.set(u.id,{reserve:0,tissue:0,cache:new Float32Array(8),affinity:{},signature:null,chain:null});}
  dispatch(event,record=true){
    if(!event||typeof event.type!=='string')throw Error('Invalid event');
    if(record&&this.events.length>=12000)throw Error('Session journal full. Export before continuing.');
    let result;
    if(event.type==='feed'){
      const f=FOODS[event.food];if(!f)throw Error('Unknown virtual food');
      this.syncCells();this.intake+=f.energy;this.activeFood=event.food;this.voice=null;
      // Each unit owns its own reserve; capacity limits excess intake. No central agent controls computation.
      const total=[...this.cells.values()].reduce((s,c)=>s+(c.affinity[event.food]??1),0);let accepted=0;
      for(const c of this.cells.values()){const share=f.energy*(c.affinity[event.food]??1)/total;let n=Math.min(share,2-c.reserve);c.reserve+=n;accepted+=n;}
      this.waste+=Math.max(0,f.energy-accepted);this.body.say([...f.profile],'respond');this.pressure=clamp(this.pressure+.22);
      result={source:'virtual food',food:event.food,accepted,waste:f.energy-accepted};
    }else if(event.type==='sense'){
      if(!CHANNELS.includes(event.channel)||!Number.isFinite(event.value)||event.value<0||event.value>1||!['device','virtual','touch'].includes(event.source))throw Error('Invalid sensor packet');
      this.senses[event.channel]={value:event.value,source:event.source,tick:this.body.t};this.pressure=clamp(this.pressure+event.value*.04);result={source:event.source,channel:event.channel};
    }else if(event.type==='clear-sense'){
      if(!CHANNELS.includes(event.channel))throw Error('Unknown channel');delete this.senses[event.channel];result={cleared:event.channel};
    }else if(event.type==='utter'){
      if(typeof event.text!=='string'||!event.text.trim()||event.text.length>240||!['human','tinyllama','qwen','deterministic'].includes(event.source))throw Error('Invalid utterance');
      this.activeFood=null;this.voice={text:event.text,source:event.source,tick:this.body.t};this.body.say(event.text,'build');this.pressure=0;result={source:event.source,directive:event.text};
    }else if(event.type==='step'){
      const fired=this.body.units.filter(u=>{const day=this.body.today();return u.tone===day.tone||u.sign===day.sign;});
      // Deliver the available sensory channels as actual material when not currently digesting food or a directive.
      if(!this.activeFood&&!this.voice&&Object.keys(this.senses).length){this.body.say(CHANNELS.map(k=>this.senses[k]?.value??0),'respond');}
      const before=this.body.units.length;const receipt=this.body.step();this.syncCells();
      const executions=[];const sensory=sensoryPacket(this.activeFood?FOODS[this.activeFood]:null,this.senses);const values=sensory.values.map(v=>v??0);const previous=new Map([...this.cells].map(([id,c])=>[id,Float32Array.from(c.cache)]));let spliceCount=0;
      for(const u of fired){const c=this.cells.get(u.id);if(!c)continue;
        const requested=u.out!==undefined,practiced=u.practiceOut!==undefined;
        // Local function buffer adapts on the measured result; no organizer or global cache.
        const similarity=c.signature?cosineSim(sensory.values,c.signature):null;
        const chain=requested?['PlanExecute','VoteSelect']:['Review'];
        let next=Float32Array.from(c.cache);for(const name of chain)next=PRIMITIVES[name](next,values);
        for(const edge of u.bonds){const other=edge.a===u.id?edge.b:edge.a;const prior=previous.get(other);if(prior){next=spliceCache(next,prior,2);spliceCount++;}}
        c.cache=Float32Array.from(next,v=>clamp(v,-3,3));c.chain=chain;c.signature=[...sensory.values];
        if(this.activeFood){const k=this.activeFood; c.affinity[k]=clamp((c.affinity[k]??1)+(requested?.06:-.04),.25,2);}
        executions.push({id:u.id,kind:u.kind,requested,practiced,chain,similarity});
        // Compute cost is simulated and does not disable the original swarm's rehearsal or gate.
        const cost=Math.min(c.reserve,.08);c.reserve-=cost;this.spent+=cost;
        if(requested&&c.reserve>0){const growth=Math.min(c.reserve,.045,1-c.tissue);c.reserve-=growth;c.tissue+=growth;}
        if(c.reserve<.00001&&c.tissue>0){const loss=Math.min(.018,c.tissue);c.tissue-=loss;this.spent+=loss;}
      }
      if(this.activeFood){const key=this.activeFood;const m=this.memory.get(key)??{attempts:0,successes:0,weight:1};m.attempts+=receipt.execution.requestAttempted;m.successes+=receipt.execution.requestSucceeded;
        // Outcome-based evidence, not a guessed reward from pre-action variance.
        const ratio=receipt.execution.requestAttempted?receipt.execution.requestSucceeded/receipt.execution.requestAttempted:0;m.weight=clamp(m.weight+(ratio-.5)*.12,.15,3);this.memory.set(key,m);}
      this.pressure=clamp(this.pressure+.025+receipt.fired/Math.max(1,before)*.12);
      this.last={tick:this.body.t,food:this.activeFood,receipt,executions,spliceCount,sensory,growth:this.body.units.length-before};result=this.last;
    }else if(event.type==='rest'){
      this.activeFood=null;this.voice=null;this.body.say(null,'respond');result={rest:true};
    }else if(event.type==='feedback'){
      if(!this.activeFood||!this.last||this.last.food!==this.activeFood||this.last.tick!==this.body.t||![-.35,.25].includes(event.delta)||!this.memory.has(this.activeFood))throw Error('Feedback requires an evaluated meal');
      const m=this.memory.get(this.activeFood);m.weight=clamp(m.weight+event.delta,.15,3);m.humanFeedback=(m.humanFeedback??0)+1;for(const e of this.last.executions){if(!e.requested)continue;const c=this.cells.get(e.id);if(c)c.affinity[this.activeFood]=clamp((c.affinity[this.activeFood]??1)+event.delta,.25,2);}result={food:this.activeFood,weight:m.weight};
    }else throw Error('Unknown event');
    if(record)this.events.push(structuredClone(event));return result;
  }
  snapshot(){
    const reserve=[...this.cells.values()].reduce((s,c)=>s+c.reserve,0),tissue=[...this.cells.values()].reduce((s,c)=>s+c.tissue,0);
    const bits=Array.from({length:6},(_,i)=>Number((this.last?.executions??[]).some(e=>e.requested&&this.body.units.find(u=>u.id===e.id)?.address.line===i+1)));
    const active=new Set(this.last?.executions.filter(e=>e.requested||e.practiced).map(e=>e.id)??[]);
    const dim=Object.fromEntries(DIMS.map(d=>{const group=this.body.units.filter(u=>u.address.dimension===d);return [d,group.length?group.filter(u=>active.has(u.id)).length/group.length:0];}));
    const bonds=[...new Map(this.body.units.flatMap(u=>u.bonds).map(b=>[`${b.a}:${b.b}`,b])).values()];
    const cross=bonds.filter(b=>{const a=this.body.units.find(u=>u.id===b.a)?.address.dimension,c=this.body.units.find(u=>u.id===b.b)?.address.dimension;return DIMS.includes(a)&&DIMS.includes(c)&&a!==c;}).length;
    const bins=Array.from({length:6},(_,i)=>clamp([...this.cells.values()].reduce((a,c)=>a+Math.abs(c.cache[i]),0)/Math.max(1,this.cells.size)));
    return {bits,bins,tick:this.body.t,units:this.body.units.length,bonds:bonds.length,crossDimensionBonds:cross,dim,spaceMapping:'unresolved; cross-dimensional bonds are an observed relation, not a chart mapping',reserve,tissue,intake:this.intake,spent:this.spent,waste:this.waste,pressure:this.pressure,last:this.last,food:this.activeFood,voice:this.voice,senses:structuredClone(this.senses),memory:Object.fromEntries(this.memory)};
  }
  export(){return {version:1,events:structuredClone(this.events),snapshot:this.snapshot()};}
  static restore(saved){if(saved?.version!==1||!Array.isArray(saved.events)||saved.events.length>12000)throw Error('Unsupported journal');const o=new Organism();for(const e of saved.events)o.dispatch(e);return o;}
}
