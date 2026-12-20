/**
 * Additive, append-only formation view over an EXISTING AssembledSwarm instance.
 * It creates no second state-space, worker, agent topology, or execution engine.
 * Geometry is explicitly supplied: it is never fabricated from gate/dimension.
 * Existing ledger owns identities/membership; existing journal owns coordinates.
 * Projection state is reconstructed from the journal on every query.
 */
import {LegendreFormationMoments} from './legendre-moments.mjs';
import {expressPosition} from '../state/positioned-state-space.mjs';
const clone=x=>structuredClone(x);
const nonEmpty=x=>{if(typeof x!=='string'||!x.trim())throw new TypeError('nonempty ID required');return x;};
const point=x=>{
 if(!x||!Number.isFinite(x.x)||!Number.isFinite(x.y)||Math.abs(x.x)>1||Math.abs(x.y)>1)throw new RangeError('point must have finite x,y in [-1,1]');
 return {x:x.x,y:x.y};
};
const validPoints=x=>{
 if(!Array.isArray(x)||!x.length)throw new RangeError('nonempty target point array required');
 return x.map(point);
};
const formationType=['Movement','Evolution','Being','Design','Space'];
export class FormationBridge {
 constructor(swarm,{maxMomentOrder=4}={}){
  if(!swarm?.state?.ledger||!swarm?.journal?.entries||typeof swarm.journal.append!=='function')
   throw new TypeError('existing assembled Synthia swarm required');
  this.swarm=swarm; this.moments=new LegendreFormationMoments(maxMomentOrder);
 }
 _projection(){
  const coords=new Map(),active=new Map(),targets=new Map();
  for(const entry of this.swarm.journal.entries){
   const p=entry.payload;
   if(entry.type==='particle-coordinate'){
     coords.set(p.id,point(p.point));if(!active.has(p.id))active.set(p.id,true);
   } else if(entry.type==='particle-activation')active.set(p.id,p.active);
   else if(entry.type==='formation-target')targets.set(p.id,validPoints(p.points));
  }
  return {coords,active,targets};
 }
 registerParticle({id,dimension,point:position}){
  nonEmpty(id); if(!formationType.includes(dimension))throw new RangeError('dimension must use Synthia identity key');
  const at=point(position);
  this.swarm.state.register({id,dimension});
  this.swarm.journal.append('particle-coordinate',{id,point:at,source:'consciousness-swarm-v3.0.0:Legendre sample geometry'});
  return this.swarm.state.ledger.get(id);
 }
 moveParticle(id,newPoint){
  if(!this.swarm.state.ledger.get(nonEmpty(id)))throw new Error('unknown state-space identity');
  const p=this._projection();if(!p.coords.has(id))throw new Error('identity has no explicit particle geometry');
  const at=point(newPoint);
  this.swarm.journal.append('particle-coordinate',{id,point:at,source:'explicit-movement'});
  return at;
 }
 activateParticle(id,active){
  const p=this._projection();if(!p.coords.has(nonEmpty(id)))throw new Error('unknown particle');
  if(typeof active!=='boolean')throw new TypeError('active must be boolean');
  this.swarm.journal.append('particle-activation',{id,active});
  return active;
 }
 createFormation({id,dimension,memberIds,targetPoints}){
  nonEmpty(id);if(!formationType.includes(dimension))throw new RangeError('dimension required');
  if(!Array.isArray(memberIds)||!memberIds.length||new Set(memberIds).size!==memberIds.length)throw new Error('unique members required');
  const p=this._projection();
  for(const m of memberIds){if(!p.coords.has(m)||!this.swarm.state.ledger.get(m))throw new Error(`unknown particle ${m}`);}
  const target=validPoints(targetPoints);
  // Identity and constituents are recorded in the EXISTING positional ledger.
  this.swarm.state.register({id,dimension,components:memberIds});
  // Target samples belong to the EXISTING append-only journal, not a second store.
  this.swarm.journal.append('formation-target',{id,points:target,dimension,memberIds:clone(memberIds),operation:'measure 2D Legendre shape only'});
  return this.measure(id);
 }
 /** Existing Synthia trimodal renderer, requiring explicit positional address. */
 expressParticle(id,address){
  const node=this.swarm.state.ledger.get(nonEmpty(id));
  if(!node || !this._projection().coords.has(id))throw new Error('particle identity required');
  if(address?.dimension!==node.dimension)throw new RangeError('explicit address dimension must preserve identity');
  const expression=expressPosition(address);
  this.swarm.journal.append('particle-expression',{id,address:clone(address),source:'existing positioned-state-space.mjs'});
  return expression;
 }
 measure(id){
  const node=this.swarm.state.ledger.get(nonEmpty(id));
  const p=this._projection(),target=p.targets.get(id);
  if(!node||!target)throw new Error('unknown formation or no measured target');
  const included=node.components.filter(i=>p.active.get(i)!==false);
  const missing=included.filter(i=>!p.coords.has(i));
  if(missing.length)throw new Error(`missing point geometry: ${missing.join(',')}`);
  const positions=included.map(i=>p.coords.get(i));
  const actual=this.moments.calculateLegendreMoments(positions);
  const desired=this.moments.calculateLegendreMoments(target);
  const error=this.moments.momentError(actual,desired);
  return {id,dimension:node.dimension,registeredMemberIds:[...node.components],activeMemberIds:included,
   inactiveMemberIds:node.components.filter(i=>!included.includes(i)),error,momentOrder:this.moments.maxOrder,
   actualMoments:actual,targetMoments:desired,meaning:'2D shape-distribution distance; no claim of 5D cognition, repair, or emergence'};
 }
 recordMeasurement(id){
  const value=this.measure(id);
  this.swarm.journal.append('formation-measure',{id,error:value.error,activeMemberIds:value.activeMemberIds,momentOrder:value.momentOrder});
  return value;
 }
}
