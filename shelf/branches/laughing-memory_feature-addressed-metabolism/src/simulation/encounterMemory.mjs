import {perceiveSwarm} from './swarmPerception.mjs';
// Caller-owned JSON snapshot; observations never authorize actions.
export function rememberEncounters(swarm, unitId, previous = null, radius = 0.35) {
  const observation = perceiveSwarm(swarm, unitId, radius);
  if (previous && (previous.unitId !== unitId || previous.radius !== radius || previous.time > observation.time)) throw Error('Incompatible encounter history');
  const before = new Set(previous?.active ?? []);
  const active = observation.neighbors.map(n => n.unitId);
  const now = new Set(active);
  const events = [...(previous?.events ?? []).map(e => ({...e}))];
  for (const id of active) if (!before.has(id)) events.push({type:'enter',unitId:id,time:observation.time});
  for (const id of before) if (!now.has(id)) events.push({type:'leave',unitId:id,time:observation.time});
  return {unitId,radius,time:observation.time,active,events};
}
