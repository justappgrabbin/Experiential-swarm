import {Organism, FOODS} from '../../integrations/synthia-living-organism-dec11/organism.mjs';
import {DynamicSwarm} from '../../integrations/synthia-living-organism-dec11/dynamic_swarm.mjs';
import {addressOf, ADDRESS_FIELDS, BODIES, CENTER, PARTNERS, matchDepth} from '../../integrations/synthia-living-organism-dec11/vendor_r65/address.js';
import {arrange} from '../../integrations/synthia-living-organism-dec11/dimensions.mjs';
import {validateStrictAddress} from './authority/strict-address.mjs';
import GATES from './authority/gates.json' with {type:'json'};

export {FOODS};
const dimensions=['Movement','Evolution','Being','Design','Space'];
const zodiac=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const isRange=(v,l,h)=>Number.isInteger(v)&&v>=l&&v<=h;
const present=v=>v!==undefined&&v!==null&&v!=='';
const identity=u=>JSON.stringify([u.id,u.kind,u.address]);
const clone=v=>structuredClone(v);

export function addressReceipt(raw) {
  if (!raw || Array.isArray(raw)||typeof raw!=='object') throw Error('An explicit addressed packet is required');
  const untouched=clone(raw);
  let schema;
  if(Object.hasOwn(raw,'arcAxis')){
    validateStrictAddress(raw);
    schema='GAS-strict-arcAxis';
  }else{
    if(!ADDRESS_FIELDS.every(k=>present(raw[k])))throw Error('All thirteen r65 coordinates must be supplied; unresolved address retained outside intake');
    if(!dimensions.includes(raw.dimension)||!BODIES.includes(raw.planetary)||!zodiac.includes(raw.zodiac))throw Error('Unrecognized r65 coordinate');
    for(const [k,a,b] of [['gate',1,64],['line',1,6],['color',1,6],['tone',1,6],['base',1,5],['degree',0,29],['minute',0,59],['second',0,59],['arc',0,99],['house',1,12]])if(!isRange(raw[k],a,b))throw Error('Invalid '+k);
    schema='r65-arc';
  }
  // No conversion between the conflicting arc and arcAxis schemas.
  const shape=dimensions.includes(raw.dimension)?arrange(raw,raw.dimension):null;
  return {address:untouched,schema,shape,geometryStatus:schema==='GAS-strict-arcAxis'?'legacy arranged arc unresolved; arcAxis retained verbatim':'existing r65 dimension arrangement',vocabulary:clone(GATES[raw.gate]),line:clone(GATES[raw.gate].lines.find(l=>l.line===raw.line))};
}

/** Every cell uses the donor's existing 64-gate topology and no-skip law.
 * Semantic descriptions stay vocabulary, never fabricated executable valence rules. */
export function localRule(unit,packet) {
  const own=unit.address, food=packet.address;
  const depth=matchDepth(own,food);
  const relation=own.gate===food.gate?'same-gate':PARTNERS[own.gate].has(food.gate)?'channel-partner':'unconnected';
  return {unitId:unit.id,unitKey:identity(unit),gate:own.gate,center:CENTER[own.gate],relation,depth,permitted:depth>0,ruleSource:'vendor_r65/address.js: PARTNERS, matchDepth',gateVocabulary:GATES[own.gate].name};
}
export function exampleAddressFor(unit){return {...addressOf(BODIES.indexOf(unit.address.planetary),unit.address.longitude,0),source:'synthetic ascendant 0: software test, not natal chart'};}

export class AddressedOrganism extends Organism {
  constructor(){super();this.addressed=null;this.addressedHistory=[];this.differentiation=new Map();this.body.requestGate=u=>!this.addressed||localRule(u,this.addressed.packet).permitted;}
  dispatch(event,record=true){
    if(event?.type==='feed-addressed'){
      if(record&&this.events.length>=12000)throw Error('Session journal full');
      const f=FOODS[event.food];if(!f)throw Error('Unknown virtual food');
      if(!Object.hasOwn(event,'material')||event.material==null)throw Error('Material required');
      // Restrict journal payload to plain JSON; never execute imported information as code.
      const material=JSON.parse(JSON.stringify(event.material));if(JSON.stringify(material).length>16384)throw Error('Material exceeds 16 KiB');
      const packet=addressReceipt(event.address);
      this.syncCells();
      const routes=this.body.units.map(u=>localRule(u,packet));
      const total=routes.reduce((s,r)=>s+r.depth,0);
      let accepted=0;
      for(const route of routes){
        const c=this.cells.get(route.unitId);
        route.accepted=route.permitted?Math.max(0,Math.min(2-c.reserve,f.energy*route.depth/total)):0;
        c.reserve+=route.accepted;accepted+=route.accepted;
      }
      this.intake+=f.energy;this.waste+=Math.max(0,f.energy-accepted);
      this.activeFood=event.food;this.voice=null;
      this.body.say(material,'respond');this.pressure=Math.min(1,this.pressure+.22);
      this.addressed={mealId:this.events.length,tick:this.body.t,food:event.food,packet,material,routes,accepted,waste:f.energy-accepted,outcomes:[]};
      this.addressedHistory.push(this.addressed);
      if(record)this.events.push(clone(event));
      return clone(this.addressed);
    }
    if(event?.type==='step'&&this.addressed){
      const meal=this.addressed;
      const start=new Map(this.body.units.map(u=>[identity(u),{reserve:this.cells.get(u.id)?.reserve??0,tissue:this.cells.get(u.id)?.tissue??0}]));
      const result=super.dispatch(event,record);
      for(const execution of result.executions){
        const u=this.body.units.find(v=>v.id===execution.id);if(!u)continue;
        const k=identity(u),route=meal.routes.find(r=>r.unitKey===k&&r.accepted>0);
        if(!route)continue;
        const prev=start.get(k),cell=this.cells.get(u.id);if(!prev||!cell)continue;
        const tissueDelta=cell.tissue-prev.tissue,reserveDelta=cell.reserve-prev.reserve;
        const outcome={tick:this.body.t,unitId:u.id,unitKey:k,gate:u.address.gate,unitAddress:clone(u.address),materialAddress:clone(meal.packet.address),requestSucceeded:execution.requested,practiceOnly:!execution.requested&&execution.practiced,tissueDelta,reserveDelta,classification:execution.requested?'processed':'rejected',form:execution.requested?DynamicSwarm.kindOf(u.out,Boolean(this.body.primitive(u.kind)?.source?.startsWith('grown'))):null,outputType:execution.requested?(Array.isArray(u.out)?'array':typeof u.out):null};
        meal.outcomes.push(outcome);
        // This is observed tissue differentiation, not a new fabricated gate->species lookup.
        // Attribute only new tissue on a matching actual request. Mixed prior reserves may contribute.
        if(outcome.requestSucceeded&&tissueDelta>0){
          const old=this.differentiation.get(k)??{unitId:u.id,unitAddress:clone(u.address),history:[]};
          old.history.push({mealId:meal.mealId,tick:this.body.t,address:clone(meal.packet.address),form:outcome.form,delta:tissueDelta});
          old.form=outcome.form;this.differentiation.set(k,old);
        }
      }
      const live=new Set(this.body.units.map(identity));
      for(const k of this.differentiation.keys())if(!live.has(k))this.differentiation.delete(k);
      return result;
    }
    const result=super.dispatch(event,record);
    if(['feed','utter','rest'].includes(event?.type))this.addressed=null;
    return result;
  }
  snapshot(){
    const base=super.snapshot(),meal=this.addressed;
    return {...base,addressed:meal?clone({mealId:meal.mealId,food:meal.food,packet:meal.packet,accepted:meal.accepted,waste:meal.waste,routes:meal.routes,outcomes:meal.outcomes.slice(-80),counts:{processed:meal.outcomes.filter(o=>o.requestSucceeded).length,rejected:meal.outcomes.filter(o=>!o.requestSucceeded).length,tissueGained:meal.outcomes.reduce((s,o)=>s+Math.max(0,o.tissueDelta),0)}}):null,differentiation:[...this.differentiation.values()].map(d=>({unitId:d.unitId,unitAddress:clone(d.unitAddress),form:d.form,growth:d.history.reduce((s,h)=>s+h.delta,0),latest:clone(d.history.at(-1))}))};
  }
  export(){return {version:2,events:clone(this.events),snapshot:this.snapshot()};}
  static restore(saved){if(![1,2].includes(saved?.version)||!Array.isArray(saved.events)||saved.events.length>12000)throw Error('Unsupported journal');const o=new AddressedOrganism();for(const e of saved.events)o.dispatch(e);return o;}
}
