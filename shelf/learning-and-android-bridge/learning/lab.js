(()=>{
const $=id=>document.getElementById(id),{fields,dims,pack}=Chain13,db=DATASET,labels=['Gate name','Hexagram','Gate statement','Juxtaposition Cross',...Array.from({length:6},(_,i)=>'Line '+(i+1)),'Blue line','White Book','Other source'];
const storage='morphment.chain13.v1';let memory={rules:{}},state={},active='Conflict',edges=[];
try{memory=JSON.parse(localStorage.getItem(storage))||memory}catch{}
function persist(){try{localStorage.setItem(storage,JSON.stringify(memory))}catch{$('traceMessage').textContent='Local storage unavailable. Export your readings before closing.'}}
function make(t,s){let x=document.createElement(t);x.textContent=s;return x}
const norm=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const index=[];
db.gates.forEach((r,g)=>r.forEach((v,i)=>index.push({gate:g+1,line:i>=4?i-3:null,kind:labels[i],text:v,page:2*g+([0,3].includes(i)?8:7)+([0,3].includes(i)?-2:0),source:'Complete Rave I Ching'})));
db.samples.forEach((s,i)=>index.push({gate:1+Math.floor(i/6),line:1+i%6,kind:'Companion excerpt',text:s,page:db.pages[i],source:'Line Companion'}));
function find(term){
 let n=norm(term);if(!n)return [];
 return index.filter(r=>(' '+norm(r.text)+' ').includes(' '+n+' ')).map(r=>({...r,exact:norm(r.text)===n})).sort((a,b)=>Number(b.exact)-Number(a.exact)||a.text.length-b.text.length)
}
function opt(el,v,s){el.add(new Option(s,v))}
function field(k){return $('f_'+k)}
for(const group of [fields.slice(0,3),fields.slice(3,8),fields.slice(8,11),fields.slice(11)]){
 let row=make('div','');row.className='slotgroup';$('placeFields').append(row);
 for(let k of group){let l=make('label',k==='arcSecond'?'Arc-second':k[0].toUpperCase()+k.slice(1)),f=make(k==='dimension'?'select':'input','');f.id='f_'+k;if(k==='dimension'){opt(f,'','Unassigned');dims.forEach(v=>opt(f,v,v))}else f.placeholder='—';f.onchange=read;l.append(f);row.append(l)}
}
let observer=make('select','');observer.id='observer';opt(observer,'','Unassigned');dims.forEach(v=>opt(observer,v,v));observer.onchange=read;$('placeFields').prepend(make('label','Observing perspective'),observer);
function partial(){return Object.fromEntries(fields.map(k=>[k,String(field(k).value).trim()||null]))}
function key(){return JSON.stringify([norm(active),observer.value,partial()])}
let choices=[];
function display(){
 let a=choices[+$('sourceChoice').value];$('surface').textContent=a?(a.text+' · '+a.source+' · PDF '+a.page):'Manual source. Add text and a reference below.';
}
function read(){
 let a=partial(),g=Number(a.gate),l=Number(a.line),saved=memory.rules[key()];
 choices=index.filter(x=>x.gate===g&&(!x.line||x.line===l));let f=$('sourceChoice');f.replaceChildren();
 choices.forEach((r,i)=>opt(f,i,r.kind));labels.slice(10).forEach(v=>opt(f,v,v));
 if(saved)f.value=saved.choice;
 $('manualText').value=saved?.manual||'';$('citeText').value=saved?.cite||'';
 $('contextInfo').textContent=active+' · '+(saved?'Saved source restored':'Choose the reading for this context');
 $('ruleStatus').textContent='';display()
}
$('sourceChoice').onchange=display;
function inspect(word,r){
 active=word;let old=memory.rules[memory.recent?.[norm(word)]];
 fields.forEach(k=>field(k).value=(!r&&old?old.address[k]:r?.[k])??'');
 observer.value=(!r&&old?old.observer:'')||'';read();
 if(r){$('sourceChoice').value=choices.findIndex(x=>x===r||x.kind===r.kind&&x.line===r.line);display()}
}
function trace(){
 const raw=$('chaintext').value.trim();edges=[];let terms=new Set();
 for(const line of raw.split(/\n/)){
 let m=line.trim().replace(/[.;]$/,'').match(/^(.+?)\s+(is|then|needs|so|thus|->|→)\s+(.+)$/i);
 if(m){edges.push(m.slice(1));terms.add(m[1]);terms.add(m[3])}else if(line.trim())terms.add(line.trim())
 }
 let area=$('traces');area.replaceChildren();state={};
 for(let w of terms){
 let hits=find(w),box=make('article','');state[w]=hits;
 box.append(make('small',hits.filter(r=>r.exact).length+' exact · '+hits.filter(r=>!r.exact).length+' in text'),make('h3',w));
 let seen=0;
 function more(){
 for(let r of hits.slice(seen,seen+4)){
 let btn=make('button',r.gate+(r.line?'.'+r.line:'')+' · '+r.kind+' · p. '+r.page);
 btn.onclick=()=>{inspect(w,r);$('placeFields').scrollIntoView({block:'center'})};box.append(btn);
 if(!r.exact){let p=r.text.toLowerCase().indexOf(w.toLowerCase());box.append(make('div',r.text.slice(Math.max(0,p-34),Math.max(0,p)+60)))}
 }
 seen+=4;if(seen<hits.length){let b=make('button','More matches');b.onclick=()=>{b.remove();more()};box.append(b)}
 }
 more();
 let rawPages=db.pagesIndex[norm(w)];
 if(rawPages){let det=make('details','');det.append(make('summary','Full-book word index'));for(let [title,pp] of Object.entries(rawPages))det.append(make('div',title+' · PDF pages '+pp.join(', ')));box.append(det)}
 let b=make('button',memory.recent?.[norm(w)]?'Open saved reading':'Inspect address');b.onclick=()=>{inspect(w);$('placeFields').scrollIntoView({block:'center'})};box.append(b);area.append(box);
 }
 let links=[];
 for(let [a,op,b] of edges){
 let parents=state[a].filter(r=>r.exact&&!r.line);
 for(let r of state[b].filter(r=>r.exact&&r.line))if(parents.some(p=>p.gate===r.gate))links.push(a+' '+op+' '+b+' · '+r.gate+'.'+r.line)
 }
 $('traceMessage').textContent=links.length?'Shared Gate candidates — '+links.join(' / '):'No exact Gate-to-Line pair found. Text matches remain available.';
 memory.raw=raw;persist()
}
$('traceRun').onclick=trace;
$('keepRule').onclick=()=>{
 let choice=$('sourceChoice').value,manual=$('manualText').value,cite=$('citeText').value,record=choices[+choice];
 if(!record&&(!manual.trim()||!cite.trim()))return $('ruleStatus').textContent='Manual readings need text and source.';
 let k=key();memory.rules[k]={address:partial(),observer:observer.value,word:active,choice,manual,cite,record};memory.recent??={};memory.recent[norm(active)]=k;persist();trace();$('ruleStatus').textContent='Reading retained for this context.'
};
$('sendAddress').onclick=()=>{try{let a=pack(partial());$('addressValue').value=JSON.stringify(a);$('addressEvidence').value=$('citeText').value||$('surface').textContent;$('addressValue').closest('details').open=true;$('addressValue').scrollIntoView({block:'center'})}catch(e){$('ruleStatus').textContent=e.message}};
$('traceSave').onclick=()=>{let a=make('a','');a.href=URL.createObjectURL(new Blob([JSON.stringify({fields,edges,links,matches:state,...memory},null,2)],{type:'application/json'}));a.download='address-trace.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('auditTable').append(make('p','Companion test · Compare each ambiguous passage against the five other Line positions in each competing Gate. 87 of 94 matched. With shorter passages and catalog words removed, 68 matched. Exploratory text retrieval only.'));
for(let [i,r] of db.full.entries())$('auditTable').append(make('div',r[0]+' · '+r[1]+' vs '+r[2]+' · '+r[5]+' / stricter '+db.masked[i][5]));
$('chaintext').value=memory.raw||$('chaintext').value;trace();inspect('Conflict',find('Conflict').find(x=>x.kind==='Hexagram'));
$('restoreTrace').onchange=async e=>{
 try{
 const doc=JSON.parse(await e.target.files[0].text());
 if(JSON.stringify(doc.fields)!==JSON.stringify(fields)||!doc.rules)throw Error('Different address format');
 for(const r of Object.values(doc.rules)){
 if(typeof r.word!=='string'||!r.address||!fields.every(f=>Object.hasOwn(r.address,f)))throw Error('Invalid reading');
 let k=JSON.stringify([norm(r.word),r.observer,r.address]);if(!memory.rules[k])memory.rules[k]=r;
 memory.recent??={};memory.recent[norm(r.word)]=k;
 }
 if(typeof doc.raw==='string')$('chaintext').value=doc.raw;
 trace();$('ruleStatus').textContent='Imported missing readings. Current readings kept.'
 }catch(ex){$('traceMessage').textContent=ex.message}
};
function bridges(){
 const links=[];
 for(let r of index.filter(r=>r.line&&r.source==='Complete Rave I Ching')){
 for(let h of index.filter(h=>!h.line&&h.kind!=='Gate statement'&&h.gate!==r.gate&&h.text.toLowerCase()===r.text.toLowerCase())){
 let old=links.find(x=>x.gate===r.gate&&x.line===r.line&&x.to===h.gate);
 if(old)old.roles.push(h.kind);else links.push({gate:r.gate,line:r.line,word:r.text,to:h.gate,roles:[h.kind]})
 }}
 return links
}
const links=bridges();
function explore(){
 let root=Number($('pathGate').value),out=$('paths');out.replaceChildren();
 function walk(g,seen,box){
 for(let r of links.filter(r=>r.gate===g)){
 let p=make('article','');p.append(make('small',r.roles.join(' + ')+' at Gate '+r.to),make('h3',r.gate+'.'+r.line+' · '+r.word+' → '+r.to));
 let btn=make('button','Inspect '+r.gate+'.'+r.line);btn.onclick=()=>{inspect(r.word,index.find(x=>x.gate===r.gate&&x.kind==='Line '+r.line));$('placeFields').scrollIntoView()};p.append(btn);
 let dest=db.gates[r.to-1];p.append(make('p',dest[2]),make('div',dest.slice(4).map((x,i)=>r.to+'.'+(i+1)+' '+x).join(' · ')));
 box.append(p);if(!seen.includes(r.to))walk(r.to,[...seen,r.to],p)
 }}
 walk(root,[root],out);
 if(!out.children.length)out.append(make('p','No exact bridge from this Gate. Try a Gate with a dot.'));
}
for(let i=1;i<=64;i++)opt($('pathGate'),i,(links.some(x=>x.gate===i)?'● ':'')+i+' · '+db.gates[i-1][1]);
$('pathGate').value='6';$('pathGate').onchange=explore;explore();
$('pathCount').textContent=links.length+' exact Line-to-other-Gate links. Dots mark starting Gates. Each step compares a Line title with a Gate name, hexagram title or Juxtaposition Cross. These are word matches, with no inferred causal direction.';
window.addressLab={find,pack,fields,inspect,trace,links};
})();
