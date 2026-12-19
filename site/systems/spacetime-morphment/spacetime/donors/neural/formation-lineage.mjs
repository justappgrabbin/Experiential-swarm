/** Additive, main-thread, append-only formation ledger. No replacement runtime. */
import {executeNeuralFormation} from './neural-formation-adapter.mjs';
import {varyFormation} from './neural-architecture-bridge.mjs';
const snapshot=x=>structuredClone(x);
export class FormationLineage {
  #entries=[];
  #formations=new Map();
  register(formation,{source='foundry',parentId=null}={}) {
    if (!formation?.id||!formation?.program?.nodes) throw new TypeError('executable formation required');
    if(this.#formations.has(formation.id)) throw new Error('formation ID already registered');
    if(parentId&&!this.#formations.has(parentId)) throw new Error('unknown parent');
    const copy=snapshot(formation);
    this.#formations.set(copy.id,copy);
    this.#entries.push(snapshot({seq:this.#entries.length,type:'register',formationId:copy.id,parentId,address:copy.address??null,source,formation:copy}));
    return snapshot(copy);
  }
  get(id){const x=this.#formations.get(id);return x?snapshot(x):null;}
  history(){return snapshot(this.#entries);}
  mutate(id,options){const parent=this.get(id);if(!parent)throw new Error('unknown formation');const child=varyFormation(parent,options);return this.register(child,{source:'mutation',parentId:id});}
  async execute(vm,id,input){const formation=this.get(id);if(!formation)throw new Error('unknown formation');const result=await executeNeuralFormation(vm,formation,input);this.#entries.push(snapshot({seq:this.#entries.length,type:'execute',formationId:id,address:formation.address??null,input,output:result.output}));return result;}
}
/** Non-executing integration contracts: real implementations must be supplied by caller. */
export function defineFoundryConnections({modelMaker,atoEngine,toolFactory}={}) {
  for(const [name,provider] of Object.entries({modelMaker,atoEngine,toolFactory})) {
    if(provider!==undefined&&(provider===null||typeof provider!=='object'))throw new TypeError(`${name} provider must be object`);
  }
  return Object.freeze({modelMaker:modelMaker??null,atoEngine:atoEngine??null,toolFactory:toolFactory??null});
}
