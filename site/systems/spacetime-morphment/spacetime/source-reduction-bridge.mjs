/** Additive source inspection bridge. Never claims tokenized source is executable IR. */
import {normalizeArtifact} from './donors/primitive-bridge/artifact-normalizer.mjs';
import {PrimitiveReducer} from './donors/primitive-bridge/primitive-reducer.mjs';
import {FiveFieldCompiler} from './donors/primitive-bridge/five-field-compiler.mjs';
export class SourceReductionBridge {
  constructor({reducer=new PrimitiveReducer(),compiler=new FiveFieldCompiler()}={}){this.reducer=reducer;this.compiler=compiler;this.records=[];}
  async inspect(id,input,context={}){
    if(typeof id!=='string'||!id||this.records.some(r=>r.id===id))throw Error('invalid or duplicate source ID');
    const normalized=await normalizeArtifact(input,context);
    const decomposition=await this.reducer.reduce(normalized);
    const fieldMap=this.compiler.compile(decomposition);
    const record={id,source:{name:normalized.name,kind:normalized.kind,size:normalized.size},decomposition,fieldMap,executableIR:false};
    this.records.push(structuredClone(record));return structuredClone(record);
  }
  export(){return structuredClone(this.records);}
  static restore(records){if(!Array.isArray(records))throw Error('invalid source reduction records');const b=new SourceReductionBridge();b.records=structuredClone(records);return b;}
}
