// Factored from assimilation.js. Six-bit ATO is XOR on the packed registers.
const binary=x=>/^[01]{6}$/.test(x)
const integer=x=>/^-?(0|[1-9]\d*)$/.test(x)
const bits=x=>x.toString(2).padStart(6,'0')
const check=x=>{if(typeof x!=='string'||x.length>512)throw Error('Expected text up to 512 characters');return x}
export function split(a,b){
 const x=Array.from(check(a)),y=Array.from(check(b))
 let left=0,right=0
 while(left<x.length&&x[left]===y[left])left++
 while(right<Math.min(x.length,y.length)-left&&x.at(-1-right)===y.at(-1-right))right++
 return {prefix:x.slice(0,left).join(''),removed:x.slice(left,x.length-right).join(''),inserted:y.slice(left,y.length-right).join(''),suffix:x.slice(x.length-right).join('')}
}
export function assemble(d,previous=false){
 return d.prefix+(previous?d.removed:d.inserted)+d.suffix
}
function perform(r,x){
 check(x)
 if(r.op==='ato'){
  if(!binary(x))return null
  const n=parseInt(x,2),m=(r.a^r.b^n)
  return {output:bits(m),lines:[1,2,3,4,5,6].filter(i=>(n^m)&(1<<(i-1)))}
 }
 if(r.op==='affine'){
  if(!integer(x))return null
  const n=BigInt(x)*BigInt(r.slope)+BigInt(r.offset),d=BigInt(r.den)
  return n%d===0n?{output:String(n/d)}:null
 }
 const i=r.side==='start'?0:x.length-r.remove.length
 if(i<0||!x.startsWith(r.remove,i))return null
 return {output:x.slice(0,i)+r.insert+x.slice(i+r.remove.length)}
}
export function parsePairs(text){
 if(text.length>32000)throw Error('Split this collection into smaller sets')
 return text.split(/\r?\n/).filter(x=>x.trim()).map(x=>{
  const p=x.split(/\s*(?:=>|→)\s*/)
  if(p.length!==2)throw Error('Enter one pair per line using → or =>')
  return p
 })
}
export function learn(rows){
 if(!Array.isArray(rows)||rows.length>128||rows.some(p=>!Array.isArray(p)||p.length!==2))throw Error('Use up to 128 pairs')
 const examples=rows.map(([x,y])=>split(x,y))
 const seen=new Map()
 for(const [x,y] of rows){
  if(seen.has(x)&&seen.get(x)!==y)throw Error('Conflicting outcomes for the same input')
  seen.set(x,y)
 }
 if(seen.size<3)throw Error('Three distinct inputs are needed, including a check case')
 const [[a,b],[c,d]]=[...seen],choices=[]
 if(rows.every(p=>p.every(binary)))choices.push({op:'ato',a:parseInt(a,2),b:parseInt(b,2)})
 else if(rows.every(p=>p.every(integer))){
  const den=BigInt(c)-BigInt(a),slope=BigInt(d)-BigInt(b)
  if(den)choices.push({op:'affine',den:String(den),slope:String(slope),offset:String(BigInt(b)*den-BigInt(a)*slope)})
 }else{
  // Anchor edits independently at each end, including repeated letters.
  for(const side of ['start','end']){
   const x=Array.from(a),y=Array.from(b)
   if(side==='start'){x.reverse();y.reverse()}
   let i=0
   while(i<x.length&&x[i]===y[i])i++
   const rest=t=>(side==='start'?t.slice(i).reverse():t.slice(i)).join('')
   choices.push({op:'edit',side,remove:rest(x),insert:rest(y)})
  }
 }
 const rules=choices.filter(r=>rows.every(([x,y])=>perform(r,x)?.output===y))
 if(!rules.length)throw Error('No consistent rule in the available grammar')
 return {rules,examples}
}
export function apply(model,input){
 const matches=model.rules.map(r=>perform(r,input)).filter(Boolean)
 if(!matches.length||new Set(matches.map(m=>m.output)).size!==1)return {unresolved:'Outside the learned domain or competing results'}
 return {...matches[0],parts:split(input,matches[0].output)}
}
