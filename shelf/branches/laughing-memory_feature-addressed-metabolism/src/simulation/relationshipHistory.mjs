import {rememberEncounters} from './encounterMemory.mjs';
// Observed contact only: no inferred affinity, chart meaning or permission.
export function relationshipHistory(memory) {
  const records = new Map();
  for (const event of memory.events) {
    const r = records.get(event.unitId) ?? {unitId:event.unitId, encounters:0, sampledContactTime:0, activeSince:null, lastSeen:null};
    if (event.type === 'enter') {
      if (r.activeSince !== null) throw Error('Duplicate entry');
      r.encounters++; r.activeSince=event.time;
    } else if (event.type === 'leave') {
      if (r.activeSince === null || event.time < r.activeSince) throw Error('Invalid departure');
      r.sampledContactTime += event.time-r.activeSince; r.lastSeen=event.time; r.activeSince=null;
    } else throw Error('Unknown encounter event');
    records.set(event.unitId,r);
  }
  return [...records.values()].map(r=>({...r, sampledContactTime:r.sampledContactTime+(r.activeSince===null?0:memory.time-r.activeSince), lastSeen:r.activeSince===null?r.lastSeen:memory.time}));
}
export function observeRelationships(swarm, unitId, previous=null, radius=0.35) {
  const memory=rememberEncounters(swarm,unitId,previous?.memory??null,radius);
  return {memory,relationships:relationshipHistory(memory)};
}
