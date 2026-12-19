import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const dir=path.dirname(fileURLToPath(import.meta.url)),base=path.resolve(dir,'../../integrations/synthia-living-organism-dec11');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'synthia-addressed-'));
const replace=(s,from,to)=>{if(!s.includes(from))throw Error('Original scene changed: '+from.slice(0,80));return s.replace(from,()=>to)};
try{
 fs.cpSync(base,temp,{recursive:true,filter:p=>!p.endsWith('.bundle')});
 fs.mkdirSync(path.join(temp,'addressed'));
 fs.writeFileSync(path.join(temp,'addressed/addressed-organism.mjs'),fs.readFileSync(path.join(dir,'addressed-organism.mjs'),'utf8').replaceAll('../../integrations/synthia-living-organism-dec11/','../'));
 fs.cpSync(path.join(dir,'authority'),path.join(temp,'addressed/authority'),{recursive:true});
 let js=fs.readFileSync(path.join(base,'organism-ui.mjs'),'utf8');
 js=replace(js,"import {Organism,FOODS} from './organism.mjs';","import {AddressedOrganism as Organism,FOODS,exampleAddressFor} from './addressed/addressed-organism.mjs';");
 js=js.replaceAll('SynthiaOrganismV1','SynthiaAddressedOrganismV2').replaceAll('synthia.organism.v1','synthia.addressed-organism.v2').replaceAll('synthia-organism-journal.json','synthia-addressed-organism-journal.json');
 js=replace(js,"function speech(text)",`function reportAddressed(){
   const s=o.snapshot(),a=s.addressed;
   $('address-status').textContent=a?('Gate '+a.packet.address.gate+' · '+a.packet.vocabulary.name+' · '+a.packet.address.dimension+' · '+a.packet.geometryStatus):'No addressed meal.';
   $('address-effects').textContent=a?('Accepted '+a.accepted.toFixed(2)+' / excess '+a.waste.toFixed(2)+' · '+a.counts.processed+' processed / '+a.counts.rejected+' rejected · tissue gained '+a.counts.tissueGained.toFixed(3)+'\\n'+s.differentiation.map(d=>'Cell '+d.unitId+' → '+d.form+' · '+d.growth.toFixed(3)).join('\\n')):'';
 }
 const originalRender=renderStats;renderStats=function(){originalRender();reportAddressed();};
 function setExample(){const unit=o.body.units.find(u=>u.kind===$('address-target').value)??o.body.units[0];$('address-json').value=JSON.stringify(exampleAddressFor(unit));}
 $('address-example').onclick=setExample;
 $('address-feed').onclick=()=>{try{const address=JSON.parse($('address-json').value),material=JSON.parse($('address-material').value);if(act({type:'feed-addressed',food:$('address-food').value,address,material}))act({type:'step'});}catch(e){error(e);}};
 function speech(text)`);
 js=replace(js,"ctx.fillText(u.kind.slice(0,17),x,y-4.5);","const form=s.differentiation.find(d=>d.unitId===u.id)?.form;ctx.fillText(form?(u.kind+'→'+form).slice(0,24):u.kind.slice(0,17),x,y-4.5);");
 js=replace(js,"await restore();for(const [channel,v]","await restore();$('address-target').replaceChildren(...o.body.units.map(u=>{const el=document.createElement('option');el.value=u.kind;el.textContent=u.kind+' · gate '+u.address.gate;return el;}));$('address-target').value='Lexer';setExample();for(const [channel,v]");
 fs.writeFileSync(path.join(temp,'organism-ui.mjs'),js);
 let html=fs.readFileSync(path.join(base,'organism-ui.html'),'utf8');
 html=replace(html,'<section class="card"><h2>Throat',`<section class="card wide"><h2>Addressed information</h2><p class="sub">Feed a digital resource with its complete ontological address. The existing gate topology routes uptake; actual processing determines growth and form.</p><div class="row"><select id="address-target" aria-label="Example cell"></select><button id="address-example">Use synthetic test address</button></div><label for="address-json" class="sub">Full address JSON (test address is not a natal chart)</label><textarea id="address-json" rows="4" style="width:100%;background:#0c1523;color:#dceaff;border:1px solid #273653;border-radius:7px;padding:8px"></textarea><label for="address-material" class="sub">Information payload (JSON)</label><textarea id="address-material" rows="2" style="width:100%;background:#0c1523;color:#dceaff;border:1px solid #273653;border-radius:7px;padding:8px">"living words"</textarea><div class="row"><select id="address-food"><option value="fruit">Citrus · 12 units</option><option value="protein" selected>Umami · 18 units</option><option value="mineral">Minerals · 7 units</option><option value="water">Water · 3 units</option></select><button id="address-feed" class="primary">Feed addressed material</button></div><p id="address-status" class="sub"></p><div id="address-effects" class="log"></div></section><section class="card"><h2>Throat`);
 fs.writeFileSync(path.join(temp,'organism-ui.html'),html);
 execFileSync(process.execPath,['build-organism.mjs'],{cwd:temp,stdio:'inherit'});
 fs.copyFileSync(path.join(temp,'Synthia-Living-Organism.html'),path.join(dir,'Synthia-Addressed-Organism.html'));
}finally{fs.rmSync(temp,{recursive:true,force:true});}
