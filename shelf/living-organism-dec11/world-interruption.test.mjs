import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {WorldContact} from './world-contact.mjs';
import {FileWorldJournal} from './world-journal.mjs';
test('interrupted action is never replayed; recollection cannot precede a terminal outcome',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'interruption-'));
 try {
 const path=join(dir,'journal'); let calls=0;
 const journal=new FileWorldJournal(path);
 const options={journal,authorize:()=>true,monitor:async()=>{calls++;return {enacted:true,observation:'answered',helper:'resident'};}};
 let world=new WorldContact(options); let actor=world.actor('joe'); actor.forecast('answer');
 assert.throws(()=>actor.recall('invented outcome'),/outcome/);
 // Simulate the durable prefix left by a process terminated during outside contact.
 journal.append({id:2,kind:'attempt',agent:'joe',forecast:1,action:{channel:'phone',target:'resident'}});
 world=new WorldContact(options); actor=world.actor('joe');
 assert.equal(calls,0); assert.equal(world.evidence().at(-1).kind,'interrupted');
 world=new WorldContact(options); actor=world.actor('joe');
 assert.equal(world.evidence().filter(e=>e.kind==='interrupted').length,1);
 actor.recall('I do not know whether the call connected');
 assert.equal(world.evidence().at(-1).attempt,2);
 await actor.contact({channel:'phone',target:'resident'}); actor.recall('answered');
 assert.equal(calls,1); assert.equal(world.evidence().at(-1).attempt,5);
 } finally {rmSync(dir,{recursive:true,force:true});}
});
