import test from 'node:test'; import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs'; import {tmpdir} from 'node:os'; import {join} from 'node:path';
import {WorldContact} from './world-contact.mjs'; import {FileWorldJournal} from './world-journal.mjs';
test('restart retains forecasts, assistance and independent recollection without exposing journal',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'world-')); try {
 const path=join(dir,'evidence.jsonl'); let calls=0;
 const options=()=>({journal:new FileWorldJournal(path),authorize:()=>true,monitor:async()=>{calls++;return {enacted:true,observation:'door opened',helper:'resident'};}});
 let world=new WorldContact(options()); let a=world.actor('joe'); a.forecast('closed'); await a.contact({channel:'phone',target:'door'});
 world=new WorldContact(options()); a=world.actor('joe'); assert.throws(()=>a.forecast('open'),/forecast/); a.recall('door opened'); assert.equal(a.evidence,undefined); assert.equal(a.journal,undefined);
 assert.deepEqual(world.evidence().map(e=>e.kind),['forecast','attempt','consequence','recall']); assert.equal(world.evidence()[2].helper,'resident'); assert.equal(calls,1);
 } finally {rmSync(dir,{recursive:true,force:true});}
});
