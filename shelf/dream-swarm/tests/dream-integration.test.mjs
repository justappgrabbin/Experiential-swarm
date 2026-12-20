import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createDreamRuntime } from '../src/runtime.mjs';
import { verifyAddress } from '../vendor/persistent-player/state/ontologicalAddress.js';

async function tempRuntime(){const dir=await fs.mkdtemp(path.join(os.tmpdir(),'dream-swarm-'));return {dir,runtime:await createDreamRuntime({dataDir:dir,attachFoundry:false})};}

test('chat follows verified Synthia/Klein path and returns visible swarm state', async()=>{
  const {runtime}=await tempRuntime();
  const out=await runtime.chat('tester','I finished something difficult. What changed?');
  assert.ok(out.response.text.length>10);
  assert.ok(out.response.conversation.semantic);
  assert.ok(out.response.conversation.perspective.dimensions.length>=4);
  assert.ok(out.response.runtime.address?.gate>=1);
  assert.ok(out.state.swarm.primitiveFeeds.Movement.length>0);
  assert.ok(out.state.swarm.primitiveFeeds.Evolution.length>0);
  assert.equal(out.state.cultivation.ledgerLength>=2,true);
  await runtime.swarm.sleep('test');
});

test('completed task becomes append-only cultivation history and moves ontological address', async()=>{
  const {runtime}=await tempRuntime();
  const before=await runtime.state('person-a');
  const added=await runtime.addTask('person-a','write one real paragraph');
  const after=await runtime.completeTask('person-a',added.task.id,'I wrote one real paragraph instead of planning it.');
  assert.equal(after.completion.sentence,'I wrote one real paragraph instead of planning it.');
  assert.ok(after.state.ontologicalAddress.history.some(x=>x.event==='task-complete'));
  assert.notEqual(after.state.ontologicalAddress.addressHash,before.ontologicalAddress.addressHash);
  assert.ok(verifyAddress(after.state.ontologicalAddress));
  assert.match(after.state.swarm.primitiveFeeds.Evolution,/wrote|paragraph/i);
  await runtime.swarm.sleep('test');
});

test('contact model accepts non-language modalities without pretending they are language', async()=>{
  const {runtime}=await tempRuntime();
  const out=await runtime.contact('person-b',{modality:'gesture',source:'person',target:'world',meaning:'raised hand means stop'});
  assert.equal(out.contact.modality,'gesture');
  assert.equal(out.contact.source,'person');
  assert.ok(out.response?.conversation?.semantic);
  await runtime.swarm.sleep('test');
});

test('world context changes the page texture vocabulary', async()=>{
  const {runtime}=await tempRuntime();
  const out=await runtime.setWorld('person-c',{id:'woods',biome:'forest',setting:'old forest',elements:['roots','rain']});
  assert.equal(out.state.world.texture,'mottled-canopy');
  assert.match(out.state.swarm.scene.elements.join(' '),/mottled-canopy/);
  await runtime.swarm.sleep('test');
});
