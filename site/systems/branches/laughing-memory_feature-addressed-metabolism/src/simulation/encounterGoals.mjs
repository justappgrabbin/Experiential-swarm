import {observeRelationships} from './relationshipHistory.mjs';
// User-defined measurable goal; contact is evidence, not permission or affinity.
export function observeGoal(swarm, unitId, goal, previous=null, radius=0.35) {
  const {targetId, minEncounters=1, minContactTime=0}=goal;
  if (targetId==null || targetId===unitId || !Number.isSafeInteger(minEncounters) || minEncounters<1 || !Number.isFinite(minContactTime) || minContactTime<0) throw Error('Invalid encounter goal');
  const definition={targetId,minEncounters,minContactTime};
  if(previous && JSON.stringify(previous.goal)!==JSON.stringify(definition)) throw Error('Goal changed');
  const observation=observeRelationships(swarm,unitId,previous?.observation??null,radius);
  const record=observation.relationships.find(r=>r.unitId===targetId);
  const encounters=record?.encounters??0, contactTime=record?.sampledContactTime??0;
  const met=encounters>=minEncounters && contactTime>=minContactTime;
  return {goal:definition,observation,encounters,contactTime,achievedAt:previous?.achievedAt??(met?observation.memory.time:null)};
}
