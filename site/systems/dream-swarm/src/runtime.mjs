import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bootstrapCurrentSynthiaSwarm } from '../vendor/pure-synthia-swarm-body/src/synthia/swarm/bootstrap.mjs';
import morphChat from '../vendor/pure-synthia-swarm-body/src/synthia/morph-chat/runtime.mjs';
import { OpenAICompatibleProvider } from '../vendor/pure-synthia-swarm-body/src/synthia/morph-chat/providers.mjs';
import { JsonFileStore } from './json-store.mjs';
import { CultivationStore } from './cultivation-store.mjs';
import { CultivationLanguageProvider } from './cultivation-language-provider.mjs';
import { buildDreamState } from './dream-state.mjs';
import { findTopMatches } from './trinity-resonance.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'..');
function modelProviderFromEnv(){if(!process.env.DREAM_MODEL_ENDPOINT||!process.env.DREAM_MODEL_NAME)return null;return new OpenAICompatibleProvider({endpoint:process.env.DREAM_MODEL_ENDPOINT,model:process.env.DREAM_MODEL_NAME,apiKey:process.env.DREAM_MODEL_API_KEY||''});}
function runtimeSummary(response){return {address:response.runtime.address,addressText:response.runtime.addressText,addressKey:response.runtime.addressKey,summary:response.runtime.summary,physiology:response.runtime.physiology};}
export async function createDreamRuntime({dataDir=path.join(root,'data'),attachFoundry=true}={}){
  const checkpointStore=new JsonFileStore(path.join(dataDir,'synthia-checkpoint.json'));
  const {swarm,synthia,physiology,capabilityBridge}=await bootstrapCurrentSynthiaSwarm({store:checkpointStore,attachFoundry});
  morphChat.setProvider(modelProviderFromEnv()||new CultivationLanguageProvider());
  const cultivation=new CultivationStore(path.join(dataDir,'users'));
  async function state(userId='local'){const s=await cultivation.load(userId);return buildDreamState({userState:s,physiology:physiology.context()});}
  async function processAndPersist(s,text,surface,eventType='synthia:response'){
    const response=await synthia.talk(text,{surface});s.lastRuntime=runtimeSummary(response);s.lastResponse=response.text;cultivation.append(s,eventType,{text:response.text,addressText:response.runtime.addressText});await cultivation.save(s);await swarm.checkpoint(surface);return response;
  }
  async function chat(userId,text,contact={}){const s=await cultivation.load(userId);cultivation.contact(s,{modality:contact.modality||'language',source:'person',target:'synthia',meaning:text,raw:contact.raw,context:contact.context||null});const response=await processAndPersist(s,text,`dream:${contact.modality||'language'}`);return {response,state:buildDreamState({userState:s,synthiaResponse:response,physiology:physiology.context()})};}
  async function addGoal(userId,text){const s=await cultivation.load(userId),goal=cultivation.addGoal(s,text);await cultivation.save(s);return {goal,state:buildDreamState({userState:s,physiology:physiology.context()})};}
  async function addTask(userId,text,goalId=null){const s=await cultivation.load(userId),task=cultivation.addTask(s,text,goalId);await cultivation.save(s);return {task,state:buildDreamState({userState:s,physiology:physiology.context()})};}
  async function completeTask(userId,taskId,sentence=''){const s=await cultivation.load(userId),completion=cultivation.completeTask(s,taskId,sentence);const response=await processAndPersist(s,completion.sentence,'dream:task-completion','synthia:completion-response');return {completion,response,state:buildDreamState({userState:s,synthiaResponse:response,physiology:physiology.context()})};}
  async function setWorld(userId,patch){const s=await cultivation.load(userId),world=cultivation.setWorld(s,patch);await cultivation.save(s);return {world,state:buildDreamState({userState:s,physiology:physiology.context()})};}
  async function contact(userId,event){const s=await cultivation.load(userId),c=cultivation.contact(s,event);let response=null;if(c.semanticAvailable)response=await processAndPersist(s,c.meaning,`dream:contact:${c.modality}`);else await cultivation.save(s);return {contact:c,response,state:buildDreamState({userState:s,synthiaResponse:response,physiology:physiology.context()})};}
  async function updateProfile(userId,patch){const s=await cultivation.load(userId),profile=cultivation.updateProfile(s,patch);await cultivation.save(s);return {profile,state:buildDreamState({userState:s,physiology:physiology.context()})};}
  async function journal(userId,content,tag='reflection'){const s=await cultivation.load(userId),entry=cultivation.addJournal(s,content,tag);const response=await processAndPersist(s,content,`dream:journal:${entry.tag}`,'synthia:journal-response');return {entry,response,state:buildDreamState({userState:s,synthiaResponse:response,physiology:physiology.context()})};}
  async function matches(userId,limit=10){const ids=await cultivation.listUserIds(),me=await cultivation.load(userId);if(!me.profile?.trinity)return {matches:[],reason:'Complete the Trinity assessment first'};const candidates=[];for(const id of ids){if(id===me.userId)continue;const s=await cultivation.load(id);if(s.profile?.trinity)candidates.push({...s.profile.trinity,skills:s.profile.skills||[],tasks:s.profile.focusAreas||[],dream:s.profile.dream||''});}return {matches:findTopMatches({...me.profile.trinity,skills:me.profile.skills||[],tasks:me.profile.focusAreas||[],dream:me.profile.dream||''},candidates,limit)};}
  return Object.freeze({root,swarm,synthia,physiology,capabilityBridge,cultivation,state,chat,addGoal,addTask,completeTask,setWorld,contact,updateProfile,journal,matches});
}
