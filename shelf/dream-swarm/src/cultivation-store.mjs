import fs from 'node:fs/promises';
import path from 'node:path';
import { createAddress, recordEvent, verifyAddress } from '../vendor/persistent-player/state/ontologicalAddress.js';
import { normalizeContact } from './contact-model.mjs';
import { profileFromAssessment } from './trinity-resonance.mjs';

const safeId=(value)=>String(value||'local').replace(/[^a-zA-Z0-9._-]/g,'_').slice(0,80)||'local';
const now=()=>new Date().toISOString();
const strings=v=>Array.isArray(v)?v.map(x=>String(x).trim()).filter(Boolean):String(v||'').split(',').map(x=>x.trim()).filter(Boolean);
function defaultProfile(){return {dream:'',skills:[],focusAreas:[],assessment:null,trinity:null,updatedAt:null};}
function defaultState(userId){
  const identityRef=`dream:${userId}`;
  return {version:'dream.cultivation.v2',userId,createdAt:now(),updatedAt:now(),identityRef,purpose:'self-cultivation',profile:defaultProfile(),world:{id:'dream-home',biome:'cosmic',setting:'open field',mood:'listening',elements:['path','threshold','field'],motion:'responsive'},goals:[],tasks:[],completed:[],contacts:[],journal:[],ledger:[],ontologicalAddress:createAddress({entityId:`person:${userId}`,identityRef,worldId:'dream-home',purpose:'self-cultivation',lineageMarkers:[]}),lastRuntime:null,lastResponse:null};
}
export class CultivationStore{
  constructor(root){this.root=root;}
  fileFor(userId){return path.join(this.root,`${safeId(userId)}.json`);}
  async listUserIds(){try{return (await fs.readdir(this.root)).filter(x=>x.endsWith('.json')).map(x=>x.slice(0,-5));}catch{return [];}}
  async load(userId='local'){
    const id=safeId(userId);let parsed;
    try{parsed=JSON.parse(await fs.readFile(this.fileFor(id),'utf8'));}catch{return defaultState(id);}
    parsed.version='dream.cultivation.v2'; parsed.profile={...defaultProfile(),...(parsed.profile||{})}; parsed.journal=Array.isArray(parsed.journal)?parsed.journal:[];
    if(!parsed.ontologicalAddress||!verifyAddress(parsed.ontologicalAddress))parsed.ontologicalAddress=createAddress({entityId:`person:${id}`,identityRef:parsed.identityRef||`dream:${id}`,worldId:parsed.world?.id||'dream-home',purpose:parsed.purpose||'self-cultivation',lineageMarkers:[]});
    return parsed;
  }
  async save(state){state.updatedAt=now();await fs.mkdir(this.root,{recursive:true});const file=this.fileFor(state.userId),temp=`${file}.tmp`;await fs.writeFile(temp,JSON.stringify(state,null,2));await fs.rename(temp,file);return state;}
  append(state,type,payload={}){const entry={index:state.ledger.length,at:now(),type,payload};state.ledger.push(entry);if(state.ledger.length>4000)state.ledger.splice(0,state.ledger.length-4000);return entry;}
  contact(state,contact){const c=normalizeContact(contact);const event={id:`contact-${state.contacts.length+1}`,at:now(),...c};state.contacts.push(event);if(state.contacts.length>1000)state.contacts.splice(0,state.contacts.length-1000);this.append(state,'contact',event);recordEvent(state.ontologicalAddress,{tick:state.ledger.length,event:`contact:${event.modality}`,detail:event.meaning||event.evidence.join(' ')});return event;}
  updateProfile(state,patch={}){
    const dream=patch.dream!==undefined?String(patch.dream).trim():state.profile.dream;
    const skills=patch.skills!==undefined?strings(patch.skills):state.profile.skills;
    const focusAreas=patch.focusAreas!==undefined?strings(patch.focusAreas):state.profile.focusAreas;
    const assessment=patch.assessment||state.profile.assessment;
    const trinity=assessment?profileFromAssessment(state.userId,assessment,{skills,tasks:focusAreas,dream}):state.profile.trinity;
    state.profile={dream,skills,focusAreas,assessment,trinity,updatedAt:now()};
    if(dream)state.purpose=dream;
    this.append(state,'profile:update',{dream,skills,focusAreas,trinity});
    recordEvent(state.ontologicalAddress,{tick:state.ledger.length,event:'profile-update',detail:dream||[...skills,...focusAreas].join(' ')});
    return state.profile;
  }
  addJournal(state,content,tag='reflection'){
    const entry={id:`journal-${state.journal.length+1}`,at:now(),tag:String(tag||'reflection'),content:String(content||'').trim()};
    if(!entry.content)throw new Error('Journal entry cannot be empty');
    state.journal.push(entry);if(state.journal.length>1000)state.journal.splice(0,state.journal.length-1000);
    this.append(state,'journal:add',entry);recordEvent(state.ontologicalAddress,{tick:state.ledger.length,event:`journal:${entry.tag}`,detail:entry.content});return entry;
  }
  addGoal(state,text){const goal={id:`goal-${state.goals.length+1}`,text:String(text).trim(),status:'active',createdAt:now()};state.goals.push(goal);this.append(state,'goal:add',goal);return goal;}
  addTask(state,text,goalId=null){const task={id:`task-${state.tasks.length+1}`,text:String(text).trim(),goalId,status:'open',createdAt:now(),completedAt:null};state.tasks.push(task);this.append(state,'task:add',task);return task;}
  completeTask(state,taskId,sentence=''){const task=state.tasks.find(t=>t.id===taskId);if(!task)throw new Error(`Unknown task ${taskId}`);if(task.status==='complete')return state.completed.find(x=>x.taskId===taskId)||task;task.status='complete';task.completedAt=now();const completionSentence=String(sentence||`I completed: ${task.text}`).trim();const completion={taskId:task.id,text:task.text,sentence:completionSentence,at:task.completedAt};state.completed.push(completion);this.append(state,'task:complete',completion);recordEvent(state.ontologicalAddress,{tick:state.ledger.length,event:'task-complete',detail:completionSentence});return completion;}
  setWorld(state,patch={}){state.world={...state.world,...patch};const old=state.ontologicalAddress;const next=createAddress({entityId:old.entityId,identityRef:old.identityRef,worldId:state.world.id||old.worldId,purpose:old.purpose,lineageMarkers:old.lineageMarkers||[]});for(const item of old.history||[])recordEvent(next,item);state.ontologicalAddress=next;this.append(state,'world:set',state.world);return state.world;}
}
