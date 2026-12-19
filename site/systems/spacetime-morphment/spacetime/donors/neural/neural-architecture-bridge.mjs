/** Additive integration with the supplied neural-architecture-generator v7 MLP.
 * The generator stores weights output-neuron-first; the existing Synthia VM
 * matmul expects input-neuron-first. This bridge transposes without changing
 * the generator or the execution VM. All parameters below are from
 * neural-architecture-generator (7).zip:lib/neural-runtime.ts.
 */
import {composeDenseFormation,executeNeuralFormation} from './neural-formation-adapter.mjs';
const MLP1=[[.4,.2,-.3,.5],[-.2,.6,.4,-.1],[.3,-.5,.7,.2],[.5,.1,.2,.6],[-.4,.3,.1,.4],[.2,.7,-.2,.2],[.6,-.1,.4,-.4],[-.1,.5,.5,.3]];
const MLP2=[[.6,-.2,.4,.1,-.3,.5,.2,-.1],[-.1,.6,.2,-.4,.5,.1,-.3,.4],[.2,.1,.6,.4,-.2,-.1,.5,.3]];
const B1=[.1,.05,.1,0,.1,0,.05,.1], B2=[.1,-.05,.05];
const transpose=matrix=>matrix[0].map((_,i)=>matrix.map(row=>row[i]));
export function composeGeneratorMLP({id='generator-mlp',address=null}={}) {
  return composeDenseFormation({id,address,layers:[
    {weights:transpose(MLP1),bias:[...B1],activation:'relu'},
    {weights:transpose(MLP2),bias:[...B2],activation:'identity'}
  ]});
}
export function generatorMLPOracle(input) {
  if (!Array.isArray(input)||input.length!==4||!input.every(Number.isFinite)) throw new TypeError('four finite inputs required');
  const dense=(weights,bias,vector,activate)=>weights.map((row,i)=>{
    const z=row.reduce((sum,w,j)=>sum+w*vector[j],bias[i]);return activate?Math.max(0,z):z;
  });
  return dense(MLP2,B2,dense(MLP1,B1,input,true),false);
}
export async function verifyGeneratorMLP(vm,input,address=null) {
  const formation=composeGeneratorMLP({address});
  const execution=await executeNeuralFormation(vm,formation,input);
  const expected=generatorMLPOracle(input);
  const maxError=Math.max(...expected.map((x,i)=>Math.abs(x-execution.output[i])));
  return {...execution,expected,maxError};
}
/** Non-destructive topology variation: preserves previous formation and returns
 * a new version; caller controls address/history persistence. */
export function varyFormation(formation,{nodeId,delta,version}={}) {
  if (!Number.isFinite(delta)||!Number.isInteger(version)||version<1) throw new TypeError('finite delta and positive version required');
  const program=structuredClone(formation.program);
  const node=program.nodes.find(n=>n.id===nodeId&&n.op==='const'&&Array.isArray(n.value));
  if(!node) throw new Error('weight/bias node not found');
  const first=Array.isArray(node.value[0])?node.value[0]:node.value;
  if(!first.length||!Number.isFinite(first[0])) throw new Error('invalid parameter');
  first[0]+=delta;
  return {...formation,id:`${formation.id}:v${version}`,parentId:formation.id,program};
}
