import {test} from 'node:test';
import assert from 'node:assert/strict';
import {AddressedOrganism,exampleAddressFor,addressReceipt,localRule} from './addressed-organism.mjs';
import {ADDRESS_FIELDS,PARTNERS} from '../../integrations/synthia-living-organism-dec11/vendor_r65/address.js';
const balance=o=>{const s=o.snapshot();assert.ok(Math.abs(s.intake-s.reserve-s.tissue-s.waste-s.spent)<1e-8)};
test('all 64 gate routes use actual local connection rules; no semantic valence invented',()=>{
 const o=new AddressedOrganism(),a=exampleAddressFor(o.body.units[0]);
 for(let gate=1;gate<=64;gate++){const p=addressReceipt({...a,gate});assert.equal(p.vocabulary.number,gate);assert.equal(p.vocabulary.lines.length,6);for(const u of o.body.units){const r=localRule(u,p);assert.equal(r.permitted,u.address.gate===gate||PARTNERS[u.address.gate].has(gate));}}
});
test('full addresses roundtrip untouched including structured arcAxis and extra semantic vocabulary',()=>{
 const o=new AddressedOrganism(),a=exampleAddressFor(o.body.units[0]);const raw={...a,extra:{word:'test',position:[1,2]}};assert.deepEqual(addressReceipt(raw).address,raw);
 const strict={...raw,arcAxis:{arc:raw.arc,context:'explicit test'}};delete strict.arc;assert.deepEqual(addressReceipt(strict).address,strict);
 const missing={...raw};delete missing.house;assert.throws(()=>addressReceipt(missing),/thirteen/);
});
test('food routed to real cells; local actual output determines differentiated form and adverse outcomes',()=>{
 const o=new AddressedOrganism(),u=o.body.units.find(u=>u.kind==='Lexer'),a=exampleAddressFor(u);
 const r=o.dispatch({type:'feed-addressed',address:a,food:'protein',material:'living words'});
 assert.deepEqual(r.packet.address,a);assert.ok(r.accepted>0);assert.ok(r.routes.some(x=>!x.permitted));assert.ok(r.routes.every(x=>x.permitted||x.accepted===0));for(let i=0;i<35;i++)o.dispatch({type:'step'});
 const s=o.snapshot();assert.ok(s.addressed.counts.processed>0);assert.ok(s.differentiation.length>0);assert.ok(s.addressed.counts.rejected>0);assert.ok(s.last.executions.filter(x=>x.requested).every(x=>r.routes.find(v=>v.unitId===x.id)?.permitted));assert.ok(s.differentiation.every(d=>d.latest.address.gate===a.gate&&d.form));balance(o);
 const restored=AddressedOrganism.restore(JSON.parse(JSON.stringify(o.export())));assert.deepEqual(restored.snapshot(),s);
 console.log(JSON.stringify({gate:a.gate,accepted:r.accepted,waste:r.waste,processed:s.addressed.counts.processed,rejected:s.addressed.counts.rejected,differentiated:s.differentiation.map(d=>({id:d.unitId,form:d.form,growth:d.growth})),tissue:s.tissue,reserve:s.reserve,bonds:s.bonds}));
});
test('address selects recipient tissue, not just a label; unsupported data is not ingested',()=>{
 const a=new AddressedOrganism(),b=new AddressedOrganism();
 const first=exampleAddressFor(a.body.units[0]);const second=exampleAddressFor(b.body.units.find(u=>u.address.gate!==first.gate&&!PARTNERS[first.gate].has(u.address.gate)));
 const x=a.dispatch({type:'feed-addressed',food:'fruit',material:[.2,.4],address:first}),y=b.dispatch({type:'feed-addressed',food:'fruit',material:[.2,.4],address:second});
 assert.notDeepEqual(x.routes.filter(r=>r.accepted).map(r=>r.unitId),y.routes.filter(r=>r.accepted).map(r=>r.unitId));
 const before=a.export();assert.throws(()=>a.dispatch({type:'feed-addressed',food:'fruit',material:[1],address:{gate:1}}));assert.deepEqual(a.export(),before);balance(a);balance(b);
});
