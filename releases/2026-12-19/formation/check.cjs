const assert = require('node:assert/strict');
const {SelfHealingConsciousnessSwarm} = require('./swarm.js');
(async()=>{
 for(const count of [9,3]){
  const s=new SelfHealingConsciousnessSwarm({maxTicksPerBatch:50});
  try {
   s.initialize(count);
   assert.equal(s.agents.size,count);
   const z=s.momentEngine.calculatePseudoZernikeMoments([{x:0,y:1}]).Z11;
   assert.ok(Math.abs(z.real)<1e-10 && Math.abs(z.imaginary+2)<1e-10);
   for (const [id,a] of s.agents) assert.equal(a.estimator.agentId,id);
   const moments=s.setFormation([{x:0,y:0},{x:0.5,y:0.5}]);
   assert.ok(Object.keys(moments).length && Object.values(moments).every(Number.isFinite));
   await new Promise(r=>setTimeout(r,65));
   assert.equal(s.scheduler.coroutines.size,count);
   for(const a of s.agents.values())assert.ok(Number.isFinite(a.position.x) && Number.isFinite(a.position.y));
   for(const c of s.scheduler.coroutines.values()){if(c.error)throw c.error;assert.ok(c.yieldCount>0)}
   console.log(count,'agents advanced, finite moments');
  } finally {s.shutdown()}
  assert.equal(s.scheduler.coroutines.size,0);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
