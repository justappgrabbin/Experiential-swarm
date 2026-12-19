import {limits} from './outcome.js'
// Small directed graphs. Exact isomorphism under node renaming, no embedding threshold.
export const nodes=E=>[...new Set(E.flat())]
export function parse(s){
 const parts=s.toLowerCase().replace(/[.!?]+$/,'').split(/\s*(?:[,;.]|\band\b)\s*/)
 const E=[]
 for(const part of parts){
 const m=part.trim().match(/^([\p{L}\d_-]+)\s+(needs?|requires?|waits? for|depends? on|must precede)\s+([\p{L}\d_-]+)$/u)
 if(!m)return null
 const edge=m[2]==='must precede'?[m[3],m[1]]:[m[1],m[3]]
 if(!E.some(e=>e.join()==edge.join()))E.push(edge)
 }
 return nodes(E).length<=6?E:null
}
export function match(A,B){
 const X=nodes(A),Y=nodes(B),M=new Map()
 if(A.length!==B.length||X.length!==Y.length)return null
 const exists=new Set(B.map(e=>e.join()))
 function search(i){
 if(i===X.length)return Object.fromEntries(M)
 for(const y of Y){
 if([...M.values()].includes(y))continue
 M.set(X[i],y)
 if(A.every(([a,b])=>!M.has(a)||!M.has(b)||exists.has([M.get(a),M.get(b)].join()))){
 const r=search(i+1);if(r)return r}
 M.delete(X[i])
 }
 return null
 }
 return search(0)
}
export function plan(E,allowed=[]){
 const N=nodes(E)
 function order(drop){
 let left=N.slice(),done=[]
 while(left.length){
 const ready=left.filter(n=>E.every(([a,b],i)=>i===drop||a!==n||done.includes(b)))
 if(!ready.length)return null
 done.push(...ready);left=left.filter(n=>!ready.includes(n))}
 return done
 }
 const original=order(-1)
 if(original)return {original}
 return {alternatives:E.flatMap((e,i)=>allowed.includes(i)&&order(i)?[{edge:e,order:order(i)}]:[])}
}
export function reviewGraph(E,s,key,rows,activate,save,out,opts,button,exchange){
 const N=nodes(E),cycle=!plan(E).original,route='relation:'+ (cycle?'cycle':'order'),dims=['Movement','Being','Space']
 activate(route,dims)
 const line=e=>e.join(' needs ')
 out.textContent='I read this as: '+E.map(line).join('; ')+'. What does each name stand for?'
 const inputs=N.map(n=>{
 const field=document.createElement('input');field.placeholder=n+' means…';field.maxLength=55;field.setAttribute('aria-label',n+' means');field.style.width='90%';opts.append(field);return field})
 const note=document.createElement('p');opts.append(note)
 button('Confirm these prerequisites',()=>{
 if(inputs.some(i=>!i.value.trim())){note.textContent='Please define each name before I suggest a plan.';return}
 const meanings=Object.fromEntries(N.map((n,i)=>[n,inputs[i].value.trim()]))
 const prior=rows.slice().reverse().find(r=>r.kind==='graph'&&r.key!==key&&match(r.E,E))
 const map=prior&&match(prior.E,E)
 const eventKey=JSON.stringify(E.map(e=>e.join('>')).sort())
 exchange.offer('structure',eventKey,{E,cycle})
 if(prior)exchange.offer('recall',eventKey,{E,prior:prior.E,map})
 const analogy=prior?' Same shape as “'+prior.s+'”. One possible pairing: '+Object.entries(map).map(([x,y])=>prior.meanings[x]+' → '+meanings[y]).join('; ')+'. Previous record: '+(prior.status||'pattern only')+'. I won’t carry over its permissions or assume it worked.':''
 dims.push('Evolution');activate(route,dims)
 opts.replaceChildren()
 const relation=([a,b])=>meanings[a]+' needs '+meanings[b]
 out.textContent=E.map(relation).join('; ')+'. '+(cycle?'There’s a circular dependency. If all start unfinished, that loop cannot start.':'No loop found.')+analogy
 const boxes=[]
 if(cycle){
 const p=document.createElement('p');p.textContent='Which requirements can be waived here? Leave mandatory ones unchecked.';opts.append(p)
 E.forEach((e,i)=>{const l=document.createElement('label'),b=document.createElement('input');b.type='checkbox';l.style.display='block';l.append(b,' May waive: '+relation(e));opts.append(l);boxes.push(b)})
 }
 const fields=limits(N,meanings,opts)
 const result=document.createElement('p')
 button('Check feasibility',()=>{
 const allowed=boxes.flatMap((b,i)=>b.checked?[i]:[])
 const r=plan(E,allowed),fmt=o=>o.map(n=>meanings[n]).join(' → ')
 result.textContent=r.original?'One possible order: '+fmt(r.original):r.alternatives.length?r.alternatives.map(a=>'If you can waive “'+relation(a.edge)+'”, one order is '+fmt(a.order)+'.').join(' '):'No permitted single change breaks the loop. Is anything already done, or is another route available?'
 const unavailable=N.filter((n,i)=>fields[i].value==='no'),unknown=N.filter((n,i)=>fields[i].value==='unknown')
 const feasible=!!(r.original||r.alternatives?.length)
 let state='proposed'
 if(!feasible)state='blocked'
 if(unavailable.length){state='blocked';result.textContent='Unavailable here: '+unavailable.map(n=>meanings[n]).join(', ')+'. A different method or resource is needed.'}
 else if(feasible&&unknown.length){state='unresolved';result.textContent='Can you actually do these steps here? '+unknown.map(n=>meanings[n]).join(', ')}
 const all=[...dims,'Design'];activate(route,all)
 exchange.offer('limit',eventKey,{state,values:fields.map(f=>f.value)})
 const message=result.textContent
 result.append(document.createElement('br'),state+' · No outcome verified. No goal credit.',document.createElement('br'))
 function record(label,status){
 const keep=document.createElement('button');keep.textContent=label
 keep.onclick=()=>save({kind:'graph',key,s,t:'',route,dims:all,E,meanings,allowed,availability:fields.map(f=>f.value),status,message,summary:status+' · '+s})
 result.append(keep)}
 record('Remember pattern only',state)
 if(state==='proposed'){record('Tried it — failed','failed');record('I observed success','reported, not independently verified')}
 })
 for(const b of [...fields,...boxes])b.onchange=()=>result.replaceChildren()
 opts.append(result)
 })
 button('That’s not what I meant',()=>{opts.replaceChildren();out.textContent='Edit the relationships above. Nothing was saved.'})
}
