import {inspect,describeGate} from "./families.js"
import {Exchange} from './exchange.js'
import {mountGoal} from './outcome.js'
import {parse,reviewGraph} from './analogy.js'
import {EmergentNet} from './emergent_net.js'
import data from './role-data.js'
const ops=['+','-','×','÷','% of']
const lex=s=>s.toLowerCase().match(/[a-z]+/g)||[]
export function calculate(a,b,op){
 if(!ops.includes(op)||![a,b].every(x=>/^\d{1,12}(\.\d{1,6})?$/.test(x)))throw Error('Use two nonnegative numbers, up to 12 digits and 6 decimal places.')
 const scale=1000000n,parse=x=>BigInt(x.split('.')[0])*scale+BigInt((x.split('.')[1]||'').padEnd(6,'0'))
 const x=parse(a),y=parse(b)
 if(op==='÷'&&!y)throw Error('Cannot divide by zero.')
 let [n,d]=[[x+y,scale],[x-y,scale],[x*y,scale*scale],[x,y],[x*y,100n*scale*scale]][ops.indexOf(op)]
 const gcd=(a,b)=>b?gcd(b,a%b):a
 let g=gcd(n<0n?-n:n,d); n/=g;d/=g
 let m=d;while(m%2n===0n)m/=2n;while(m%5n===0n)m/=5n
 if(m!==1n)return n+'/'+d
 let v=n<0n?-n:n,out=(n<0n?'-':'')+String(v/d);v%=d
 if(v)out+='.'
 while(v){v*=10n;out+=String(v/d);v%=d}
 return out
}
const features=s=>[...new Set(lex(s).filter(w=>!['i','a','the','have','is','and','of'].includes(w)))]
// Single-layer softmax classifier; replay last confirmed unique cases after a correction.
export function classify(s,rows){
 const W=new Map(),logits=f=>ops.map((_,j)=>f.reduce((v,w)=>v+(W.get(w)?.[j]||0),0))
 for(const r of rows.filter(r=>r.kind==='math')){
  const f=features(r.s),v=logits(f).map(Math.exp),sum=v.reduce((a,b)=>a+b,0)
  for(const w of f)W.set(w,ops.map((o,j)=>(W.get(w)?.[j]||0)+0.8*((o===r.op?1:0)-v[j]/sum)/f.length))
 }
 const v=logits(features(s)),m=Math.max(...v)
 return m>0.08&&v.filter(x=>m-x<0.05).length===1?ops[v.indexOf(m)]:null
}
export function math(s,rows){
 if(/,\d|(^|\s)[+-]\s*\d|\d[eE][+-]?\d|\.\d+\.\d|\d+\s*\/\s*\d+\s+\w+\s+\d/.test(s))return null
 const n=s.match(/\d*\.\d+|\d+/g)||[]
 if(n.length!==2)return null
 const hints=[/\+|\b(plus|added|more|combined|altogether)\b/i,/[-−]|\b(minus|lost|spent|left|gave)\b/i,/[×*]|\b(x|times|each|per)\b/i,/[÷/]|\b(shared|split|divided|equally)\b/i,/%|\bpercent\b/i]
 const picks=ops.filter((_,i)=>hints[i].test(s))
 const learned=classify(s,rows)
 return {n,op:picks.length===1?picks[0]:picks.length?null:learned,source:picks.length===1?'word or sign':!picks.length&&learned?'learned from feedback':'unclear'}
}
export function role(s,t){
 const sets=lex(s).join(' ').split(/\b(?:and|but)\b/).map(lex).filter(c=>c.includes(t)).map(c=>{
 const fits=Object.keys(data.dims).filter(r=>data.frames.some(f=>f.join()==c.map(w=>w===t?r:data.labels[w]).join()))
 const i=c.indexOf(t),near=fits.filter(r=>i&&data.samples.some(a=>lex(a)[i-1]===c[i-1]&&lex(a).map(w=>data.labels[w]).join()===c.map(w=>w===t?r:data.labels[w]).join()))
 return near.length?near:fits})
 return sets.length?sets[0].filter(r=>sets.every(a=>a.includes(r))):[]
}
export function fire(S,rules,route,dimensions,bank,learn){
 const U=dimensions.flatMap(d=>S.units.filter(u=>!u.broken&&!u.latent&&u.address.dimension===d).slice(0,3))
 const A=U.map(u=>u.address),net=new EmergentNet(A,rules)
 const key=e=>[route,...[e.i,e.j].map(i=>[U[i].id,A[i].gate,A[i].dimension].join(':')).sort(),e.level,e.channel].join('|')
 for(const e of net.syn.values())e.w=bank[key(e)]||0
 if(!learn)net.rate=net.decay=0
 const a=net.step(U.map(()=>1));net.step(U.map((_,i)=>i===0?1:0))
 if(learn)for(const e of net.syn.values())bank[key(e)]=e.w
 U.forEach((u,i)=>{u.situation={route,until:performance.now()+5000,signal:net.a[i]}})
 return {units:U.map(u=>u.id),dims:[...new Set(A.map(x=>x.dimension))],links:net.syn.size,nets:net.nets().length,spread:Math.max(0,...net.a.slice(1))}
}
const dim=r=>data.dims[r]?.split(' ')[0]
export function mount(S,rules){
 const el=id=>document.getElementById(id),input=el('situation'),out=el('reading'),opts=el('response'),trace=el('synapses'),who=el('owner')
 let rows=[],bank={},key,volatile=false
 inspect(S)
 const exchange=new Exchange(S,rules,log=>{
 el("lastKin").textContent=log.length?describeGate(log[0].gate):""
 el('localReceipt').textContent=log.length?log.map(r=>r.dst+' accepted '+r.src+' · '+r.label+' · '+r.code+' +'+r.gain.toFixed(3)).join('\n'):'No local feedback yet.'
 })
 function load(){
 exchange.reset()
 key='hx.situation.1:'+who.value.trim()
 try{rows=JSON.parse(localStorage.getItem(key)||'[]');volatile=false}catch{rows=[];volatile=true}
 rebuild();refresh()
 }
 const verified=new WeakSet()
 function rebuild(){
 bank={}
 for(const r of rows)if(verified.has(r))fire({units:r.addresses.map(x=>({id:x.id,address:x.address}))},rules,r.route,r.dims,bank,true)
 }
 function refresh(){
 opts.replaceChildren();out.textContent='';trace.textContent=''
 el('credits').textContent='Verified goals this session: '+rows.filter(r=>verified.has(r)).length
 const box=el('mathHistory');box.replaceChildren()
 for(const r of [...rows].reverse()){
 const b=document.createElement('button');b.textContent=r.summary
 if(r.kind==='screen'){b.onclick=()=>out.textContent='Past measurement only: '+r.summary;box.append(b);continue}
 b.onclick=()=>{input.value=r.s;el('term').value=r.t||'';run()};box.append(b)}
 el('storeState').textContent=volatile?'Memory only — storage unavailable.':rows.length+' saved locally'
 }
 function activate(route,dims){
 const f=fire(S,rules,route,dims,bank,false)
 trace.textContent=f.dims.join(' · ')+' | '+f.units.length+' active units · '+f.links+' eligible links · '+f.nets+' formed nets · spread '+f.spread.toFixed(3)
 return f.units.map(i=>S.units.find(u=>u.id===i)).map(u=>({id:u.id,address:{...u.address}}))
 }
 function save(r){
 if(r.kind==='role')exchange.offer('meaning',r.key,{guess:r.suggested,answer:r.answer})
 if(r.kind==='math')exchange.offer('arithmetic',r.key,{guess:r.suggested,answer:r.op})
 r.addresses??=activate(r.route,r.dims)
 rows=rows.filter(x=>x.key!==r.key).concat(r).slice(-48);rebuild()
 try{localStorage.setItem(key,JSON.stringify(rows))}catch{volatile=true}
 refresh();out.textContent=(verified.has(r)?'Measured: ':'Saved · no goal credit: ')+r.summary;activate(r.route,r.dims)
 }
 function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;opts.append(b)}
 function run(){
 refresh()
 const s=input.value.trim().toLowerCase(),t=el('term').value.trim().toLowerCase()
 if(!s)return
 const k=JSON.stringify([s,t]),past=rows.find(r=>r.key===k)
 if(past?.kind==='graph'&&past.status)el('goalStatus').textContent='Previous: '+past.status+' · '+past.message
 if(t){
 if(!lex(s).includes(t)||data.labels[t]){out.textContent='Choose an unfamiliar word in the sentence.';return}
 const options=role(s,t),pattern=lex(s).map((w,i,a)=>w===t?'*'+(a[i-1]||''):data.labels[w]||'?').join('/')
 const evidence=rows.filter(r=>r.kind==='role'&&r.pattern===pattern)
 const guess=options.length===1&&!evidence.some(r=>r.answer!==options[0])?options[0]:null
 out.textContent=past?'You said “'+t+'” answered '+past.answer+'. Still right?':guess?'I think “'+t+'” answers '+guess+'. Is that right?':'I’m unsure. Which question does “'+t+'” answer?'
 const dims=['Movement','Evolution',...options.map(dim)]
 activate('role:'+(past?.answer||guess||'?'),[...new Set([...dims,dim(past?.answer)].filter(Boolean))])
 for(const answer of Object.keys(data.dims))button(answer,()=>save({s,t,pattern,key:k,kind:'role',suggested:past?null:guess,answer,route:'role:'+answer,dims:[...new Set(['Movement','Evolution',dim(answer)])],summary:t+' → '+answer+' · '+s}))
 return
 }
 if(/\b(needs?|requires?|waits? for|depends? on|must precede)\b/.test(s)){const E=parse(s);if(!E){out.textContent="Use one-word names, up to six, like: A needs B; B needs C. I cannot safely read the full statement.";return}return reviewGraph(E,s,k,rows,activate,save,out,opts,button,exchange)}
 const m=math(s,rows)
 if(!m){out.textContent='I need two quantities in digits and one relationship. For a language question, enter an unfamiliar word below.';activate('inspect',['Movement']);return}
 let [a,b]=m.n
 function show(op){
 opts.replaceChildren()
 const dims=['Movement','Design','Evolution']
 if(/\b(today|tomorrow|yesterday|hours?|days?|minutes?)\b/.test(s))dims.push('Being')
 if(/\b(people|she|he|they|friends|i)\b/.test(s))dims.push('Space')
 activate('math:'+(op||'?'),dims)
 let result
 try{if(op)result=calculate(a,b,op)}catch(e){out.textContent=e.message}
 if(!op)out.textContent='How do '+a+' and '+b+' relate? Choose an operation.'
 if(result!==undefined){
 const summary=a+' '+op+' '+b+' = '+result
 out.textContent=(past?.op===op&&past.a===a?'Rechecked from memory':op===m.op?'Suggested by '+m.source:'Your selection')+': '+summary+'. Is that the calculation you meant?'
 button('Confirm & remember',()=>save({s,key:k,kind:'math',suggested:past||a!==m.n[0]?null:m.op,a,b,op,result,route:'math:'+op,dims,summary}))
 }
 for(const o of ops)button(o,()=>show(o))
 button('Swap numbers',()=>{[a,b]=[b,a];show(op)})
 button('Not a calculation',()=>{refresh();out.textContent='Not saved.'})
 }
 if(past)[a,b]=[past.a,past.b]
 show(past?.op||m.op)
 }
 mountGoal(el,r=>{verified.add(r);save(r)},activate,()=>key)
 el('interpret').onclick=run
 input.oninput=el('term').oninput=refresh
 who.oninput=load
 el('reuse').onclick=()=>{const last=rows.filter(r=>r.kind==='math').at(-1);if(!last)return
 if(last.result.includes('/')){out.textContent='This exact fraction needs fraction input support.';return}
 input.value=last.result+' ';el('term').value='';refresh();input.focus()}
 el('forgetMath').onclick=()=>{if(confirm('Remove this profile’s local situation history?')){rows=[];bank={};exchange.reset();try{localStorage.removeItem(key)}catch{}refresh()}}
 load()
}
