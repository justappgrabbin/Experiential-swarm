/** Additive composition of recovered donor modules; originals remain intact. */
import {SourceReductionBridge} from './source-reduction-bridge.mjs';
import {ingestExecutablePrimitiveJSON} from './executable-source-bridge.mjs';
import {SwarmJournal} from './swarm-journal.mjs';
import {PrimitiveReconstruction} from './primitive-reconstruction.mjs';
import {SemanticSwarmIntegration} from './state/semantic-swarm-integration.mjs';
import {IntegratedToolFactory} from './donors/tool/integrated-tool-factory.mjs';
import {ATONativeBridge} from './donors/tool/ato-native-bridge.mjs';
import {Automaton,AutomataMesh} from './donors/ato/automaton.mjs';
import {PrimitiveExecutionVM} from './donors/neural/universal-primitive-execution-bridge.mjs';
import {FormationLineage} from './donors/neural/formation-lineage.mjs';
import {composeGeneratorMLP} from './donors/neural/neural-architecture-bridge.mjs';
export class AssembledSwarm {
  constructor(){
    this.state=new SemanticSwarmIntegration();
    this.factory=new IntegratedToolFactory();
    this.mesh=new AutomataMesh();
    this.ato=new ATONativeBridge({Automaton,mesh:this.mesh,factory:this.factory});
    this.vm=new PrimitiveExecutionVM();
    this.neural=new FormationLineage();
    this.events=[];
    this.replay=[];
    this.journal=new SwarmJournal();
    this.primitives=new PrimitiveReconstruction({vm:this.vm});
    this.sourceReducer=new SourceReductionBridge();
  }
  generateTool(request){const result=this.ato.generateAndMount(request);this.events.push({seq:this.events.length,type:'tool-mount',toolId:result.tool?.id??null});this.journal.append('tool-mount',{request,toolId:result.tool?.id??null});if(result.tool)this.replay.push({type:'tool-mount',request:structuredClone(request),id:result.tool.id});return result;}
  async runTool(id,input){const result=await this.ato.run(id,input);this.events.push({seq:this.events.length,type:'tool-run',toolId:id});this.journal.append('tool-run',{id,input,result});return result;}
  registerNeural({id,address=null}={}){const formation=this.neural.register(composeGeneratorMLP({id,address}),{source:'recovered-neural-generator'});this.events.push({seq:this.events.length,type:'neural-register',id:formation.id});this.journal.append('neural-register',{id:formation.id,address});this.replay.push({type:'neural-register',id,address:structuredClone(address)});return formation;}
  async runNeural(id,input){const result=await this.neural.execute(this.vm,id,input);this.events.push({seq:this.events.length,type:'neural-run',id});this.journal.append('neural-run',{id,input,result});return result;}
  async inspectSource(id,input,context={}){const r=await this.sourceReducer.inspect(id,input,context);this.journal.append('source-inspect',{id,kind:r.source.kind,primitiveCount:r.decomposition.primitiveCount});return r;}
  async ingestExecutablePrimitiveJSON(options){return ingestExecutablePrimitiveJSON(this,options);}
  reducePrimitiveProgram(id,program){const recipe=this.primitives.reduce(id,program);this.journal.append('primitive-reduce',{id,fingerprint:recipe.fingerprint});return recipe;}
  reconstructPrimitiveProgram(id){return this.primitives.reconstruct(id);}
  async runReconstructed(id,inputs={}){const result=await this.primitives.execute(id,inputs);this.journal.append('primitive-execute',{id,inputs,result:result.returnValue});return result;}
  checkpoint(){return {sourceReductions:this.sourceReducer.export(),primitiveCatalog:this.primitives.export(),schema:'assembled-swarm-v3',journal:this.journal.export(),state:this.state.checkpoint(),neuralHistory:this.neural.history(),events:structuredClone(this.events),toolManifest:this.ato.events.map(x=>({...x})),replay:structuredClone(this.replay)};}
  static restoreStateOnly(cp){
    if(cp?.schema!=='assembled-swarm-v3')throw Error('unsupported checkpoint');
    const s=new AssembledSwarm();s.state=SemanticSwarmIntegration.restore(cp.state);return s;
  }
  static restore(cp){
    if(cp?.schema!=='assembled-swarm-v3'||!Array.isArray(cp.replay)||!Array.isArray(cp.events))throw Error('invalid checkpoint');
    for(let i=0;i<cp.events.length;i++)if(cp.events[i].seq!==i)throw Error('invalid event sequence');
    const journal=SwarmJournal.restore(cp.journal);
    const mounts=journal.entries.filter(e=>e.type==='tool-mount'||e.type==='neural-register');
    if(mounts.length!==cp.replay.length)throw Error('journal replay mismatch');
    for(let i=0;i<mounts.length;i++){const e=mounts[i],a=cp.replay[i];if(e.type!==a.type||e.type==='tool-mount'&&e.payload.toolId!==a.id||e.type==='neural-register'&&e.payload.id!==a.id)throw Error('journal replay mismatch');}
    const s=AssembledSwarm.restoreStateOnly(cp);
    for(const action of cp.replay){
      if(action.type==='tool-mount'){
        const r=s.generateTool(action.request);
        if(r.tool?.id!==action.id)throw Error('tool replay divergence');
      }else if(action.type==='neural-register')s.registerNeural({id:action.id,address:action.address});
      else throw Error('unsupported replay action');
    }
    if(s.neural.history().filter(x=>x.type==='register').length!==cp.neuralHistory.filter(x=>x.type==='register').length)throw Error('neural replay divergence');
    s.events=structuredClone(cp.events);s.replay=structuredClone(cp.replay);s.journal=journal;
    if(cp.sourceReductions)s.sourceReducer=SourceReductionBridge.restore(cp.sourceReductions);
    if(cp.primitiveCatalog)s.primitives=PrimitiveReconstruction.restore(cp.primitiveCatalog,{vm:s.vm});
    return s;
  }
}
