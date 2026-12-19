import test from 'node:test';import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
import {SwarmJournal} from '../swarm-journal.mjs';
test('journal round-trip and mutation isolation',()=>{const j=new SwarmJournal();const input={x:1};j.append('sample',input);input.x=99;assert.equal(j.export()[0].payload.x,1);assert.deepEqual(SwarmJournal.restore(JSON.parse(JSON.stringify(j.export()))).export(),j.export());});
test('journal detects changed entries and broken chain',()=>{const j=new SwarmJournal();j.append('a',{v:1});j.append('b',{v:2});const cp=j.export();cp[0].payload.v=7;assert.throws(()=>SwarmJournal.restore(cp),/integrity/);});
test('assembled checkpoint includes journal and restores mounted formations',()=>{const s=new AssembledSwarm();s.registerNeural({id:'test'});const cp=JSON.parse(JSON.stringify(s.checkpoint()));const restored=AssembledSwarm.restore(cp);assert.deepEqual(restored.journal.export(),cp.journal);});
test('assembled restore rejects mismatched replay manifest',()=>{const s=new AssembledSwarm();s.registerNeural({id:'test'});const cp=s.checkpoint();cp.replay[0].id='fake';assert.throws(()=>AssembledSwarm.restore(cp),/journal replay mismatch/);});
