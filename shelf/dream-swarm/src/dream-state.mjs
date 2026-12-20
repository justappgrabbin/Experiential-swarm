import { BIOMES } from '../vendor/persistent-player/morph/kleinOperators.js';
import { contactFeed } from './contact-model.mjs';
const WORDS=Object.freeze({Movement:['where','motion','path','contact','seeing','environment'],Evolution:['memory','change','history','learning','growth','trajectory'],Being:['state','body','felt','matter','presence','now'],Design:['purpose','task','structure','goal','build','form']});
function words(value){return String(value||'').split(/\s+/).map(w=>w.replace(/[^\p{L}\p{N}_:-]/gu,'')).filter(Boolean)}
function compact(items,max=110){return [...new Set(items.flatMap(words))].slice(0,max).join(' ')}
function gatePair(address){return [{gate:Number(address?.gate||1),line:Number(address?.line||1)}]}
function trinityTokens(t){if(!t)return [];return [`mind:${t.trinityChart.mind}`,`body:${t.trinityChart.body}`,`heart:${t.trinityChart.heart}`,`role:${t.dominantRole}`,`readiness:${t.readiness}`,t.placement];}
export function buildDreamState({userState,synthiaResponse=null,physiology=null}={}){
  const runtime=synthiaResponse?.runtime||userState.lastRuntime||null,conversation=synthiaResponse?.conversation||null,address=runtime?.address||null;
  const perspective=conversation?.perspective?.dimensions||[],p=Object.fromEntries(perspective.map(d=>[d.label,d.weight]));
  const biome=BIOMES[userState.world?.biome]?userState.world.biome:'cosmic',biomeSpec=BIOMES[biome];
  const completed=userState.completed.slice(-16).map(x=>x.sentence),goals=userState.goals.filter(g=>g.status==='active').slice(-16).map(g=>g.text),openTasks=userState.tasks.filter(t=>t.status!=='complete').slice(-16).map(t=>t.text);
  const contacts=userState.contacts.slice(-16).map(contactFeed),journal=userState.journal.slice(-12).map(j=>j.content),felt=physiology?.felt||runtime?.physiology?.felt||null,inner=physiology?.innerLife||runtime?.physiology?.innerLife||null,lastText=synthiaResponse?.conversation?.user?.text||'';
  const trinity=trinityTokens(userState.profile?.trinity),profileWords=[userState.profile?.dream,...(userState.profile?.skills||[]),...(userState.profile?.focusAreas||[])];
  const feeds={
    Movement:compact([WORDS.Movement,lastText,contacts,userState.world?.setting,userState.world?.elements]),
    Evolution:compact([WORDS.Evolution,completed,journal,inner?.text||'',conversation?.woven?.utterance||'']),
    Being:compact([WORDS.Being,trinity,felt?.feltState||'',felt?.dominantWant||'',address?`gate ${address.gate} line ${address.line}`:'']),
    Design:compact([WORDS.Design,profileWords,goals,openTasks,userState.purpose])
  };
  return {version:'dream.visible-state.v2',userId:userState.userId,purpose:userState.purpose,profile:userState.profile,ontologicalAddress:userState.ontologicalAddress,canonicalAddress:address,addressText:runtime?.addressText||null,perspective:p,physiology:physiology||runtime?.physiology||null,cultivation:{goals:userState.goals,tasks:userState.tasks,completed:userState.completed.slice(-40),journal:userState.journal.slice(-40),ledgerLength:userState.ledger.length},world:{...userState.world,biome,texture:biomeSpec.texture,posture:biomeSpec.posture,movement:biomeSpec.movement},swarm:{agent:{playerId:userState.userId,name:'Synthia + Person',humanDesignState:{gates:gatePair(address),channels:[]},trinity:userState.profile?.trinity||null},scene:{id:`${userState.world.id}:${biome}`,setting:userState.world.setting,elements:[...(userState.world.elements||[]),biomeSpec.texture],mood:userState.world.mood,motion:userState.world.motion||biomeSpec.movement,profileRole:userState.profile?.trinity?.dominantRole||null},primitiveFeeds:feeds},lastResponse:synthiaResponse?.text||userState.lastResponse||null};
}
