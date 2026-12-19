import test from 'node:test';
import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
import {FormationBridge} from '../formation/formation-bridge.mjs';
const seed=()=>{
  const swarm=new AssembledSwarm();const f=new FormationBridge(swarm);
  f.registerParticle({id:'movement-micro',dimension:'Movement',point:{x:-0.5,y:-0.5}});
  f.registerParticle({id:'evolution-micro',dimension:'Evolution',point:{x:0.5,y:0.5}});
  f.createFormation({id:'frame-a',dimension:'Space',memberIds:['movement-micro','evolution-micro'],targetPoints:[{x:-0.5,y:-0.5},{x:0.5,y:0.5}]});
  return {swarm,f};
};
test('donor moments are deterministic for an explicitly supplied shape',()=>{
  const {f}=seed();assert.equal(f.measure('frame-a').error,0);
});
test('movement changes formation distance and preserves original dimensional identity',()=>{
  const {swarm,f}=seed();f.moveParticle('movement-micro',{x:0,y:0});
  assert.ok(f.recordMeasurement('frame-a').error>0);
  assert.equal(swarm.state.ledger.get('movement-micro').dimension,'Movement');
  assert.equal(swarm.state.ledger.get('frame-a').dimension,'Space');
});
test('non-destructive deactivation and reactivation retain membership',()=>{
  const {f,swarm}=seed();f.activateParticle('movement-micro',false);
  assert.deepEqual(f.measure('frame-a').inactiveMemberIds,['movement-micro']);
  f.activateParticle('movement-micro',true);
  assert.equal(f.measure('frame-a').error,0);
  assert.equal(swarm.state.ledger.get('frame-a').components.length,2);
});
test('existing checkpoint restores formation history without a new state space',()=>{
  const {f,swarm}=seed();f.moveParticle('evolution-micro',{x:0.25,y:0.25});
  const before=f.recordMeasurement('frame-a');
  const cp=swarm.checkpoint(), restored=AssembledSwarm.restore(cp);
  const after=new FormationBridge(restored).measure('frame-a');
  assert.equal(after.error,before.error);
  assert.deepEqual(restored.journal.export(),cp.journal);
  assert.deepEqual(restored.state.ledger.get('frame-a').components,['movement-micro','evolution-micro']);
});
test('invalid geometry and unsupported shadow dimension are rejected rather than inferred',()=>{
  const {f}=seed();
  assert.throws(()=>f.moveParticle('movement-micro',{x:Infinity,y:0}));
  assert.throws(()=>f.registerParticle({id:'shadow',dimension:'STILLNESS',point:{x:0,y:0}}));
  assert.throws(()=>f.createFormation({id:'frame-b',dimension:'Space',memberIds:['unknown'],targetPoints:[{x:0,y:0}]}));
});
test('every geometry update is append-only; target and changes can be replayed',()=>{
  const {swarm,f}=seed();const n=swarm.journal.entries.length;
  f.moveParticle('movement-micro',{x:0,y:0});f.moveParticle('movement-micro',{x:-0.5,y:-0.5});
  assert.equal(swarm.journal.entries.length,n+2);
  assert.equal(f.measure('frame-a').error,0);
});

test('original Synthia positional renderer produces shape, sound, color without inferring a birth or zodiac address',()=>{
 const {swarm,f}=seed();const before=swarm.journal.entries.length;
 const address={gate:1,line:1,color:1,tone:1,base:1,dimension:'Movement',planet:1,zodiac:1,house:1,axis:'Vertical'};
 const out=f.expressParticle('movement-micro',address);
 assert.ok(Number.isFinite(out.sound.frequencyHz));
 assert.ok(out.color && out.shape);
 assert.equal(swarm.journal.entries.length,before+1);
 assert.throws(()=>f.expressParticle('movement-micro',{...address,dimension:'Design'}));
});
