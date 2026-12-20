/** Five *rendering projections* of the original Synthia LivingSubstrate.
 * Five identities do not equate to five Cartesian coordinates.
 * Geometry is 2D canonical (existing FormationBridge); depth is derived for display.
 * This module has no network, dynamic code, workers or separate state ledger.
 */
import {LivingSubstrate} from './living-substrate.mjs';

export const VIEW_IDENTITIES=Object.freeze([
 {name:'Movement',question:'WHEN',term:'Axiom',vowel:'I',glyph:'/',rgb:[255,100,50]},
 {name:'Evolution',question:'WHAT',term:'Axion',vowel:'A',glyph:'~',rgb:[100,255,100]},
 {name:'Being',question:'WHERE',term:'Arc-second',vowel:'E',glyph:'#',rgb:[100,100,255]},
 {name:'Design',question:'WHY',term:'Axis',vowel:'U',glyph:'+',rgb:[255,255,100]},
 {name:'Space',question:'WHO',term:'Axon',vowel:'O',glyph:'.',rgb:[200,100,255]}
]);
export const LEVELS=Object.freeze(['ASCII / Binary','Unicode + Color','Sound / Sonification','2.5D Composite','3D Projection']);
const bound=x=>Math.min(1,Math.max(-1,x));
const hash=x=>{let h=2166136261;for(const c of String(x)){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0};
const unit=x=>hash(x)/4294967295;
const q=x=>Math.round(x*1e6)/1e6;
const normalPoint=p=>({x:q(bound(p.x)),y:q(bound(p.y))});
const safeArray=x=>Array.isArray(x)?x:[];
const signed=(id,t)=>unit(id+':'+t)*2-1;

export class RealityProjection {
 constructor(runtime,{seed=211,particleCount=200,initialize=false}={}){
  if(!(runtime instanceof LivingSubstrate))throw new TypeError('LivingSubstrate instance required');
  if(!Number.isInteger(seed)||!Number.isInteger(particleCount)||particleCount<1||particleCount>400)throw new RangeError('bounded integer seed and particle count 1..400 required');
  this.runtime=runtime;this.seed=seed;this.particleCount=particleCount;
  this.tick=runtime.journal().filter(e=>e.type==='particle-coordinate-batch'&&e.payload.source==='renderer-flock').length;
  this._trails=new Map();
  if(initialize)this.seedParticles();
  this.rebuildTrails();
 }
 seedParticles(){
  const projection=this.runtime.forms._projection();let created=0;
  for(let i=0;i<this.particleCount;i++){
   const id='reality-p'+String(i).padStart(3,'0');
   if(this.runtime.swarm.state.ledger.get(id))continue;
   const spec=VIEW_IDENTITIES[i%5];
   this.runtime.register({id,symbol:spec.vowel,point:{x:q(unit('x'+this.seed+':'+i)*1.8-.9),y:q(unit('y'+this.seed+':'+i)*1.8-.9)},motion:'FREE'});
   created++;
  }
  return {created,existing:projection.coords.size};
 }
 ids(){return [...this.runtime.forms._projection().coords.keys()].filter(id=>id.startsWith('reality-p')).sort();}
 point(id){return this.runtime.forms._projection().coords.get(id)??null;}
 // This returns an explicitly derived visual depth; the ontology does not assert z.
 depth(id,t=this.tick){return Math.sin(2*Math.PI*unit('z'+id)+t*.012)*.42 + (unit('depth'+id)*2-1)*.5;}
 frame(){
  const projection=this.runtime.forms._projection();
  return this.ids().map(id=>{
   const node=this.runtime.swarm.state.ledger.get(id),at=projection.coords.get(id),kind=VIEW_IDENTITIES.find(x=>x.name===node.dimension);
   return {id,dimension:node.dimension,question:kind.question,term:kind.term,point:at,
    z:this.depth(id),energy:this.energy(id),glyph:kind.glyph,rgb:[...kind.rgb],trail:this._trails.get(id)??[],
    active:projection.active.get(id)!==false};
  });
 }
 energy(id){return Math.min(1,.2+.65*unit('energy:'+id+':'+this.tick));}
 rebuildTrails(){
  this._trails.clear();for(const entry of this.runtime.swarm.journal.entries){
   if(entry.type==='particle-coordinate'&&entry.payload.id.startsWith('reality-p'))this.addTrail(entry.payload.id,entry.payload.point);
   if(entry.type==='particle-coordinate-batch')for(const m of entry.payload.moves)if(m.id.startsWith('reality-p'))this.addTrail(m.id,m.point);
  }
 }
 addTrail(id,point){const list=this._trails.get(id)??[];list.push({x:point.x,y:point.y});if(list.length>16)list.shift();this._trails.set(id,list);}
 /** Deterministic local flocking; EVERY actual geometry change is committed
  * through LivingSubstrate.moveMany, which validates identity and motion constraints.
  * No force law is permanently assigned to a named dimension.
  */
 step({attractor=null,strength=.018}={}){
  if(attractor&&(Math.abs(attractor.x)>1||Math.abs(attractor.y)>1))throw new RangeError('attractor must be in [-1,1]');
  const points=this.frame().filter(p=>p.active);
  const cellSize=.20,cells=new Map(),key=(x,y)=>Math.floor((x+1)/cellSize)+':'+Math.floor((y+1)/cellSize);
  for(const p of points){const k=key(p.point.x,p.point.y),bucket=cells.get(k)??[];bucket.push(p);cells.set(k,bucket);}
  const updates=[];
  for(const p of points){
   const cx=Math.floor((p.point.x+1)/cellSize),cy=Math.floor((p.point.y+1)/cellSize);
   let sx=0,sy=0,cohX=0,cohY=0,n=0;
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    for(const other of cells.get((cx+i)+':'+(cy+j))??[]){
     if(other.id===p.id)continue;
     const dx=other.point.x-p.point.x,dy=other.point.y-p.point.y,d2=dx*dx+dy*dy;
     if(d2>.06||d2<1e-12)continue;
     if(d2<.007){sx-=dx/(d2+.002);sy-=dy/(d2+.002);}
     cohX+=dx;cohY+=dy;n++;
    }
   }
   const k=this.tick+1;
   let dx=sx*.0015+(n?cohX/n*.038:0)+signed(p.id+this.seed,k)*.006;
   let dy=sy*.0015+(n?cohY/n*.038:0)+signed(p.id+this.seed+':y',k)*.006;
   if(attractor){dx+=(attractor.x-p.point.x)*strength;dy+=(attractor.y-p.point.y)*strength;}
   const speed=Math.hypot(dx,dy);if(speed>.038){dx*=.038/speed;dy*=.038/speed;}
   updates.push({id:p.id,point:normalPoint({x:p.point.x+dx,y:p.point.y+dy})});
  }
  if(!updates.length)return {count:0,tick:this.tick};
  const outcome=this.runtime.moveMany(updates,{sound:null,source:'renderer-flock'});
  for(const m of updates)this.addTrail(m.id,m.point);
  this.tick++;
  return {...outcome,tick:this.tick};
 }
 setActive(id,active){return this.runtime.activate(id,active);}
 describe(){return {identities:VIEW_IDENTITIES.map(({name,question,term})=>({name,question,term})),views:[...LEVELS],
    particleCount:this.ids().length,tick:this.tick,journalEntries:this.runtime.swarm.journal.entries.length,
    canonical:'existing LivingSubstrate positional ledger and journal',geometry:'real canonical XY points only; depth and colors are visual projections',
    sound:'not an inferred physical property; explicit procedural sonification requires user gesture'};}
 /** Connect actual inherited shape optimization, only if the user explicitly requests it. */
 optimizeRing({members=24,steps=12,seed=31}={}){
  const ids=this.ids().slice(0,members);if(ids.length<4)throw new Error('at least four particles required');
  const id='reality-target-ring';
  if(!this.runtime.swarm.state.ledger.get(id)){
   const target=ids.map((_,i)=>({x:q(Math.cos(i/ids.length*2*Math.PI)*.55),y:q(Math.sin(i/ids.length*2*Math.PI)*.55)}));
   this.runtime.createFormation({id,dimension:'Space',memberIds:ids,targetPoints:target});
  }
  const result=this.runtime.pulse(id,{targetError:.001,steps,seed,population:12});
  this.rebuildTrails();
  return {before:result.beforeError,after:result.afterError,action:result.action,method:result.method??null};
 }
}
