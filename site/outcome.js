// A measured page change is evidence only for this narrow goal, not for user satisfaction.
export function assess(before,after,target){
 return [before,after,target].every(Number.isFinite)&&before>target+1&&target>=320&&after>0&&Math.abs(after-target)<=1
}
export function mountGoal(el,save,activate,profile){
 const canvas=el('c'),msg=el('goalStatus'),apply=el('compactGoal'),undo=el('undoGoal')
 const h=()=>canvas.getBoundingClientRect().height
 let prior=null,busy=false
 apply.onclick=async()=>{
 if(busy)return
 const before=h(),target=360,owner=profile()
 if(before<=target+1){msg.textContent='No reduction needed or possible here. No new reward.';return}
 const previous=canvas.style.height
 const route='screen:compact:360',dims=['Movement','Design','Evolution']
 const addresses=activate(route,dims)
 busy=true;apply.disabled=true
 try{
 canvas.style.height=target+'px';window.dispatchEvent(new Event('resize'))
 const wait=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 await wait();const first=h();await wait();const after=h()
 if(owner!==profile()||!assess(before,first,target)||!assess(before,after,target)){
 canvas.style.height=previous;window.dispatchEvent(new Event('resize'))
 msg.textContent='Change not verified. Restored the previous setting. No reward.';return}
 prior=previous;undo.disabled=false
 const summary='Canvas height: '+Math.round(before)+' → '+Math.round(after)+' CSS px'
 save({kind:'screen',s:'',key:route,route,dims,addresses,summary,before,after,target,first})
 msg.textContent=summary+'. Checked twice. One credit for this goal; repeats do not stack.'
 }finally{busy=false;apply.disabled=false}
 }
 undo.onclick=()=>{if(prior===null||busy)return;canvas.style.height=prior;window.dispatchEvent(new Event('resize'));prior=null;undo.disabled=true;msg.textContent='Previous height restored. The earlier measurement is historical.'}
}
export function limits(N,meanings,opts){
 const fields=N.map(n=>{
 const label=document.createElement('label');label.style.display='block';label.style.margin='8px 0'
 const select=document.createElement('select')
 select.add(new Option('Unknown','unknown'));select.add(new Option('Available','yes'));select.add(new Option('Unavailable','no'))
 label.append(meanings[n]+' can be done here: ',select);opts.append(label);return select})
 return fields
}
