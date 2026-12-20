import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createVoiceSession} from './voice-session.mjs';
import {FileWorldJournal} from './world-journal.mjs';
test('multiple turns retain the same live body and durable correlated evidence',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'voice-'));try{
 const journal=new FileWorldJournal(join(dir,'evidence'));const prompts=[];
 const session=createVoiceSession({journal,generate:async p=>{const v=JSON.parse(p);prompts.push(v);return v.before?' {"forecast":"advance","action":"step"}':'fixture reply';}});
 assert.equal((await session.ask('move')).after.tick,1);assert.equal((await session.ask('again')).after.tick,2);
 assert.equal(prompts[2].before.tick,1);const rows=journal.read();assert.deepEqual(rows.map(r=>r.turn),[1,1,1,2,2,2]);assert.equal(new Set(rows.map(r=>r.session)).size,1);assert.deepEqual(rows.map(r=>r.kind),['forecast','consequence','recall','forecast','consequence','recall']);
 }finally{await rm(dir,{recursive:true,force:true});}
});
