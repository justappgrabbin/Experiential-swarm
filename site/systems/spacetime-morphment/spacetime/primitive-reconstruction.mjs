/** Primitive IR decomposition/reassembly, using the existing Synthia VM.
 * Scope: VM-compatible primitive programs, NOT arbitrary source-code parsing.
 * Browser-safe; no workers, external services, or eval.
 */
import {PrimitiveExecutionVM} from './donors/neural/universal-primitive-execution-bridge.mjs';
const clone=x=>structuredClone(x);
const hash=x=>{let h=2166136261;for(const c of JSON.stringify(x))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(16).padStart(8,'0');};
export class PrimitiveReconstruction {
  #parts=new Map(); #recipes=new Map(); #events=[];
  constructor({vm=new PrimitiveExecutionVM()}={}){this.vm=vm;}
  reduce(id,program){
    if(typeof id!=='string'||!id||this.#recipes.has(id))throw Error('invalid or duplicate formation ID');
    if(!this.vm.canRun(program))throw Error('program cannot execute in existing primitive VM');
    const nodes=program.nodes??program.ops;
    const known=new Set(Object.keys(program.inputs??{}));
    const parts=[];
    for(let i=0;i<nodes.length;i++){
      const n=clone(nodes[i]); const name=String(n.id??n.output??`n${i}`);
      if(known.has(name))throw Error('duplicate node/input reference');
      for(const ref of n.inputs??n.args??[]){if(typeof ref==='string'&&!known.has(ref))throw Error(`unresolved dependency ${ref}`);}
      const part={...n,id:name,op:String(n.op??n.operator).toLowerCase()};delete part.operator;
      const key=hash(part);const existing=this.#parts.get(key);
      if(existing&&JSON.stringify(existing)!==JSON.stringify(part))throw Error('primitive fingerprint collision');
      this.#parts.set(key,part);parts.push(key);known.add(name);
    }
    const outputs=program.outputs??[nodes.at(-1)?.id??`n${nodes.length-1}`];
    if(outputs.some(o=>!known.has(o)))throw Error('unresolved output');
    const recipe={id,inputs:clone(program.inputs??{}),parts,outputs:clone(outputs)};
    recipe.fingerprint=hash(recipe);
    this.#recipes.set(id,recipe);this.#events.push({type:'reduce',id,fingerprint:recipe.fingerprint});
    return clone(recipe);
  }
  reconstruct(id){
    const recipe=this.#recipes.get(id);if(!recipe)throw Error('unknown formation');
    const {fingerprint,...data}=recipe;if(hash(data)!==fingerprint)throw Error('recipe integrity failure');
    const nodes=recipe.parts.map(key=>{const part=this.#parts.get(key);if(!part||hash(part)!==key)throw Error(`missing or corrupt primitive ${key}`);return clone(part);});
    const program={inputs:clone(recipe.inputs),nodes,outputs:clone(recipe.outputs)};
    if(!this.vm.canRun(program))throw Error('reconstruction not executable');
    return program;
  }
  async execute(id,inputs={}){const result=await this.vm.run(this.reconstruct(id),{inputs});this.#events.push({type:'execute',id,outputs:clone(result.returnValue)});return result;}
  export(){return clone({schema:'primitive-reconstruction-v1',parts:[...this.#parts],recipes:[...this.#recipes],events:this.#events});}
  static restore(data,opts={}){
    if(data?.schema!=='primitive-reconstruction-v1'||!Array.isArray(data.parts)||!Array.isArray(data.recipes)||!Array.isArray(data.events))throw Error('invalid primitive catalog');
    const r=new PrimitiveReconstruction(opts);r.#parts=new Map(clone(data.parts));r.#recipes=new Map(clone(data.recipes));r.#events=clone(data.events);
    for(const id of r.#recipes.keys())r.reconstruct(id);
    return r;
  }
}
