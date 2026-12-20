/** Additive bridge over existing pass-05 modules. Does not replace their implementations. */
import {RecursivePrimitiveKernel} from './recursive-primitive-kernel.mjs';
import {PositionalRelationLedger} from './spec-locked-dimensional-relations.mjs';
const clone = x => structuredClone(x);
export class SemanticSwarmIntegration {
  constructor({kernel=new RecursivePrimitiveKernel(),ledger=new PositionalRelationLedger()}={}) {
    this.kernel=kernel; this.ledger=ledger; this.events=[]; this.bindings=new Map();
  }
  register({id,dimension,components=[]}) {
    const node=this.ledger.register({id,dimension,components});
    this.events.push({sequence:this.events.length,type:'register',id,dimension,components:[...components]});return node;
  }
  form({name,inputs,steps,output,parents=[],ontology={},nodeId}) {
    if(nodeId && !this.ledger.get(nodeId))throw Error('formation node must exist in state-space ledger');
    const formation=this.kernel.form({name,inputs,steps,output,parents,ontology});
    if(nodeId)this.bindings.set(name,nodeId);
    this.events.push({sequence:this.events.length,type:'formation',name,nodeId:nodeId??null,formationId:formation.id,hash:formation.address.structuralHash});
    return formation;
  }
  place({subjectId,frameId,slot}) {
    const reading=this.ledger.place({subjectId,frameId,slot});
    this.events.push({sequence:this.events.length,type:'place',subjectId,frameId,slot});return reading;
  }
  async execute(name,inputs) {
    const result=await this.kernel.execute(name,inputs);
    this.events.push({sequence:this.events.length,type:'execute',name,nodeId:this.bindings.get(name)??null,inputs:clone(inputs),value:clone(result.value)});
    return result;
  }
  checkpoint(){return clone({schema:'semantic-swarm-integration-v1',kernel:this.kernel.exportCheckpoint(),ledger:this.ledger.checkpoint(),bindings:[...this.bindings],events:this.events});}
  static restore(cp){
    if(cp?.schema!=='semantic-swarm-integration-v1'||!Array.isArray(cp.events)||!Array.isArray(cp.bindings))throw Error('invalid integration checkpoint');
    const instance=new SemanticSwarmIntegration({kernel:RecursivePrimitiveKernel.fromCheckpoint(cp.kernel),ledger:PositionalRelationLedger.restore(cp.ledger)});
    for(const [name,id] of cp.bindings){if(!instance.kernel.get(name)||!instance.ledger.get(id))throw Error('broken checkpoint binding');instance.bindings.set(name,id);}
    for(let i=0;i<cp.events.length;i++)if(cp.events[i].sequence!==i)throw Error('invalid event sequence');
    instance.events=clone(cp.events);return instance;
  }
}
