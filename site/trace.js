import {bind} from './binding.js'
import {PARTNERS} from './address.js'
import {maskFromKingWen as mask,kingWenFromMask} from './kingwen.js'
// Offer only visible path endpoints. Accept only structurally surviving moves.
// No target ranking. A kind and target together identify a transformation.
export function meeting(ctx,candidates,event,rule='endpoint'){
 const fail=(missing,matches=[])=>({missing,matches})
 if(!event?.self||!event?.peer||!event.direct)return fail('missing direct contact')
 const {self,peer}=event
 if(self.owner===peer.owner||!peer.ref||!self.ref||self.ref!==ctx.head||
    self.gate!==kingWenFromMask(ctx.history.at(-1)))return fail('identity or stale source')
 const origin=rule==='origin'
 if(origin){
  if(peer.via){
   if(!Number.isInteger(peer.previous)||peer.previous<1||peer.previous>64||peer.via===peer.ref)return fail('missing earlier gate')
   rule='delta'
  }else if(self.ref===self.owner+'/0'&&peer.ref===peer.owner+'/0'&&peer.previous==null)rule='endpoint'
  else return fail('waiting for recorded change')
 }
 if(!['endpoint','channel','delta'].includes(rule))return fail('unknown rule')
 if(!Number.isInteger(peer.gate)||peer.gate<1||peer.gate>64||peer.address?.split('.')[2]!==String(peer.gate))return fail('invalid observation')
 if(rule==='delta'&&!peer.via)return fail('previous endpoint unobserved')
 const keys=candidates.map(c=>c.kind+'@'+c.gate)
 if(!event.offer||!event.accept)return fail('both promises required')
 const offered=candidates.filter(c=>event.offer.includes(c.kind)&&
  (rule==='delta' ? Boolean(peer.previous&&peer.via)&&(mask(peer.previous)^mask(peer.gate))===(mask(self.gate)^mask(c.gate))
   : c.gate===peer.gate||rule==='channel'&&PARTNERS[peer.gate]?.has(c.gate))).map(c=>c.kind+'@'+c.gate)
 const use=keys.filter((_,i)=>event.accept.includes(candidates[i].kind))
 const r=bind({from:peer.owner,to:self.owner,type:'EXPRESSES',body:offered,sign:'+',needs:origin&&peer.via?[peer.ref,peer.via]:[peer.ref]},
 {from:self.owner,to:peer.owner,type:'EXPRESSES',body:use,sign:'-',needs:[self.ref,...event.requires||[]]},
 new Set([self.ref,peer.ref,...(origin&&peer.via?[peer.via]:[]),...event.evidence||[]]))
 if(!r)return fail('no witnessed overlap or dependency missing')
 if(r.overlap.length!==1)return fail('competing transformations',r.overlap)
 return {key:r.overlap[0],binding:r,self,peer,rule,...(origin?{policy:'origin'}:{})}
}
