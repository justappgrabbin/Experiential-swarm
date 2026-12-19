import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

test('locally compiled browser source bundle exposes executable coherence adapter with no external imports',()=>{
 const js=fs.readFileSync(new URL('../browser/substrate-bundle.js',import.meta.url),'utf8');
 const c={TextDecoder,TextEncoder,structuredClone,Uint8Array,ArrayBuffer,crypto,console};c.globalThis=c;
 vm.runInNewContext(js,c,{timeout:3000});
 const S=c.SynthiaLivingSubstrate.LivingSubstrate;
 const s=new S();s.register({id:'actual-particle',symbol:'I',point:{x:0,y:0}});
 assert.equal(s.measureCoherence().neuralEligible,false);
 assert.equal(s.grammar().intrinsic.WHEN.term,'Axiom');
});
