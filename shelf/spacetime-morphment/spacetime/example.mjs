import {LivingSubstrate} from './substrate/living-substrate.mjs';

// Every operation below uses the SAME actual AssembledSwarm state and journal.
const universe=new LivingSubstrate();
for(const [id,symbol] of [['letter-I','I'],['letter-A','A'],['letter-E','E'],['letter-U','U'],['letter-O','O']]){
 universe.register({id,symbol});
}
const word=universe.compose({id:'seed-word',parts:['letter-I','letter-A','letter-E','letter-U','letter-O'],governingId:'letter-I'});
const frame=universe.register({id:'living-frame',symbol:'M'});
const relative=universe.place({subjectId:'seed-word',frameId:'living-frame',slot:'Axis'});
const causal=universe.qualify({id:'letter-I',gate:1,line:5,color:3,tone:3,base:1});

universe.register({id:'body-A',symbol:'M',point:{x:-.85,y:-.7}});
universe.register({id:'body-B',symbol:'A',point:{x:.8,y:.85}});
universe.createFormation({id:'form-1',dimension:'Space',memberIds:['body-A','body-B'],targetPoints:[{x:-.22,y:-.25},{x:.24,y:.18}]});
const before=universe.forms.measure('form-1');
const pulse=universe.pulse('form-1',{targetError:.02,seed:47,steps:20});
const after=universe.forms.measure('form-1');

const ir={inputs:{x:0,y:0},nodes:[{id:'sum',op:'add',inputs:['x','y']}],outputs:['sum']};
await universe.ingestExecutableJSON({id:'arithmetic',source:JSON.stringify(ir),samples:[{x:17,y:25}]});
const computed=await universe.executeProgram('arithmetic',{x:17,y:25});
const tool=universe.createTool({purpose:'orchestrate a workflow system',dimension:'Space',input:'sense build test mount'});
const toolOutput=await universe.runTool(tool.automaton.id,'sense build test mount');
const saved=JSON.stringify(universe.checkpoint());
const resumed=LivingSubstrate.restore(JSON.parse(saved));
console.log(JSON.stringify({
 grammar:universe.grammar().intrinsic,
 composedWord:{value:word.value,scale:word.scale,partCount:word.components.length},
 sourceIdentity:relative.subject.identity.dimension,relationalSlot:relative.placement.slot,
 causal:{gate:causal.gate,dimension:causal.dimension,resonanceWeight:causal.modifiers.resonanceWeight,sourceEdge:causal.linkStatus},
 formation:{before:before.error,after:after.error,pulse},
 arithmetic:computed.returnValue,
 tool:{id:tool.automaton.id,completed:toolOutput.visited.length>0},
 oneStateSpace:universe.forms.swarm===universe.swarm,
 journalLength:universe.journal().length,
 restoredJournalLength:resumed.journal().length,
 restoredWord:resumed.describe('seed-word').value,
 restoredFormationError:resumed.forms.measure('form-1').error
},null,2));
