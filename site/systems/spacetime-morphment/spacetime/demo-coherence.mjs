import {LivingSubstrate} from './substrate/living-substrate.mjs';
const s=new LivingSubstrate();
const dims=[['Movement','I'],['Evolution','A'],['Being','E'],['Design','U'],['Space','O']];
for(let d=0;d<dims.length;d++)for(let j=0;j<3;j++){
 const [dimension,symbol]=dims[d],id=`${dimension}:${j}`,x=-.4+d*.16+j*.018,y=-.12+j*.021;
 s.register({id,dimension,symbol,point:{x,y}});s.move(id,{x:x+.035,y},{sound:false});
}
const brief=async title=>{
 const r=await s.stepEmergence({sequence:['Space','Evolution','Being','Movement','Design']});
 console.log(title,{status:r.status,levels:r.measurement.levels.map(v=>Number(v.score.toFixed(3))),
  level1Interference:Number(r.measurement.interference.level1.toFixed(3)),
  level3Interference:Number(r.measurement.interference.level3.toFixed(3)),
  partialSequence:r.measurement.partialSequences.map(p=>p.question+'='+p.dimension),
  output:r.output});
};
await brief('Aligned → relationship network formed');
for(let j=0;j<3;j++){let id=`Being:${j}`,p=s.forms._projection().coords.get(id);s.move(id,{x:p.x-.07,y:p.y});}
await brief('Being movement interference → network deactivated');
for(let j=0;j<3;j++){let id=`Being:${j}`,p=s.forms._projection().coords.get(id);s.move(id,{x:p.x+.06,y:p.y});}
await brief('Realignment → network re-formed');
const cp=s.checkpoint();const r=LivingSubstrate.restore(cp);
console.log('Restored from same append-only journal:',r.measureCoherence().coherent,'Events:',r.journal().length);
