import {contacts} from './mesh.mjs'
import {describe,changeLine,changingLines} from './native/hexagram.js'
import {xnor} from './native/klein4.js'
export const version='seed/1'
export const schemas={
 rules1:'planetary dimension gate line color tone base degree minute second arcSecond zodiac house',
 nsnf1:'gate line color tone base degree minute second axis zodiac house',
 opening1:'dimension planet gate line zodiac gateline color tone base degree minute second house'
}
const ranges={gate:[1,64],line:[1,6],color:[1,6],tone:[1,6],base:[1,5],degree:[0,29],minute:[0,59],second:[0,59],arcSecond:[0,99]}
export function parse(schema,raw){
 const fail=(field,value,range)=>{throw Error(JSON.stringify({operation:'parse',schema,field,value,range,raw}))}
 if(!Object.hasOwn(schemas,schema))fail('schema',schema,Object.keys(schemas))
 if(typeof raw!=='string'||raw.length>512)fail('address',raw,'text up to 512')
 const names=schemas[schema].split(' '), parts=raw.split('.'),fields={}
 if(parts.length!==names.length)fail('arity',parts.length,names.length)
 names.forEach((k,i)=>{
  const v=parts[i],r=ranges[k]
  if(v==='?'||v==='')fields[k]=null
  else if(r){
   if(!/^\d+$/.test(v)||+v<r[0]||+v>r[1])fail(k,v,r)
   fields[k]=+v
  }else fields[k]=v
 })
 return Object.freeze({schema,raw,fields:Object.freeze(fields)})
}
export const serialize=a=>a.raw
export function compare(a,b){
 const components=Array.from(new Set([...Object.keys(a.fields),...Object.keys(b.fields)])).map(field=>{
 const left=a.fields[field]??null,right=b.fields[field]??null
 return {field,left,right,status:a.schema!==b.schema?'different schema':left===null||right===null?'unknown':left===right?'equal':'different'}
 })
 return {exactRecord:a.schema===b.schema&&a.raw===b.raw,components}
}
export function mask(v){
 if(!Number.isInteger(v)||v<0||v>63)throw RangeError('Expected a six-bit integer, received '+v)
 return v
}
export const binary=v=>mask(v).toString(2).padStart(6,'0')
const pack=lines=>lines.reduce((n,v,i)=>n|(v<<i),0)
export function op(name,a,b){
 mask(a)
 switch(name){
 case 'flip':if(!Number.isInteger(b)||b<1||b>6)throw Error('Line outside 1–6')
 return changeLine(a,b)
 case 'reverse':return pack(describe(a).lines.reverse())
 case 'exchange':return (a>>3)|((a&7)<<3)
 case 'nuclear':return pack([1,2,3,2,3,4].map(i=>(a>>i)&1))
 case 'complement':case 'NOT':return a^63
 }
 mask(b)
 switch(name){
 case 'AND':return a&b
 case 'OR':return a|b
 case 'XOR':return a^b
 case 'XNOR':return pack(xnor(describe(a).lines,describe(b).lines))
 case 'NAND':return 63^(a&b)
 case 'NOR':return 63^(a|b)
 default:throw Error('Unknown operator')
 }
}
const universe=Uint8Array.from({length:64},(_,i)=>i)
export function compile(request,levelOfReuse=0){
 if(levelOfReuse>3)throw Error("Reuse depth exceeded")
 const {schema,raw,pairs,peer}=request,address=parse(schema,raw)
 if(!Array.isArray(pairs)||!pairs.length||pairs.length>64)throw Error('Supply 1–64 examples')
 const evidence=new Map()
 for(const pair of pairs){
  if(!Array.isArray(pair)||pair.length!==2)throw Error('Expected input and output')
  const [x,y]=pair.map(mask)
  if(evidence.has(x)&&evidence.get(x)!==y)throw Error('Conflicting observations for '+binary(x))
  evidence.set(x,y)
 }
 const line=address.fields.line
 const ops=['reverse','exchange','nuclear','complement'].map(name=>({name}))
 if(line!==null)ops.push({name:'flip',arg:line})
 if(peer!=null)ops.push({name:'XNOR',arg:mask(peer)})
 let prior
 if(request.prior){
  prior=compile(request.prior,levelOfReuse+1)
  if(!prior.run||!compare(address,prior.address).exactRecord)throw Error("Reuse requires a resolved tool at the same address record")
  ops.push({name:"reuse"})
 }
 const apply=(s,v)=>s.name==="reuse"?prior.run(v).output:op(s.name,v,s.arg)
 const field={address,evidence,ops,seen:new Set(),tested:0,operations:0}
 // All four projections read the same field. A node is a callable map from
 // six bits to six bits. Its parent stays available for nested evaluation.
 const Being=table=>Array.from(table).join(',')
 const Movement=(parent,step)=>{
  const table=parent.table.map(v=>apply(step,v))
  field.operations+=64
  return {table,step,parent}
 }
 const Evolution=node=>[...field.evidence].every(([x,y])=>node.table[x]===y)
 const Design=node=>field.ops.filter(s=>s.name!=='flip'||s.arg===field.address.fields.line)
 const distributed=request.mode==='ring'||request.mode==='isolated'
 if(request.mode!=null&&!distributed)throw Error('Unknown mode')
 const catalog=[]
 let log
 let level=[{table:universe}],matches=[],depth=0
 for(;depth<=5;depth++){
  const unique=[]
  for(const node of level){
   field.tested++
   const key=Being(node.table)
   if(field.seen.has(key))continue
   field.seen.add(key)
   unique.push(node)
   if(distributed)catalog.push({...node,depth})
   else if(Evolution(node))matches.push(node)
  }
  if(matches.length||depth===5)break
  level=unique.flatMap(node=>Design(node).map(step=>Movement(node,step)))
 }
 if(distributed){
  const result=contacts(catalog,[...evidence],request.mode==='ring')
  log=result.log
  matches=(result.ids??[]).map(id=>catalog[id])
  depth=matches[0]?.depth??5
 }
 const space={version:distributed?'seed/2':version,...(log?{log}:{}),address,allowed:ops,depth,generated:field.tested,unique:field.seen.size,operations:field.operations,consistentShortest:matches.length}
 if(log?.consensusAt===-1)return {...space,status:'incomplete'}
 if(!matches.length)return {...space,status:'unresolved'}
 if(matches.length>1){
  const probe=universe.find(x=>matches.some(m=>m.table[x]!==matches[0].table[x]))
  return {...space,status:'ambiguous',probe,alternatives:[...new Set(matches.map(m=>m.table[probe]))]}
 }
 const tree=node=>node.parent?{step:node.step,input:tree(node.parent)}:{port:'mask6'}
 const program=tree(matches[0])
 function run(value){
  const trace=[]
  function visit(node){
   if(!node.step)return mask(value)
   const from=visit(node.input),{name,arg}=node.step,child=name==="reuse"?prior.run(from):null,to=child?child.output:apply(node.step,from)
   trace.push({index:trace.length,from:binary(from),name,arg,child,to:binary(to),changed:changingLines(from,to).lines})
   return to
  }
  const output=visit(program)
  return {value,output,trace}
 }
 for(const x of universe)if(run(x).output!==matches[0].table[x])throw Error('Compilation mismatch')
 return {...space,status:'ready',program,run}
}
export function record(request,value){
 const {run,...decision}=compile(request)
 return JSON.parse(JSON.stringify({request,value:mask(value),decision,result:run?.(value)}))
}
export function replay(event){
 const next=record(event.request,event.value)
 if(JSON.stringify(next)!==JSON.stringify(event))throw Error('Replay mismatch or unsupported version')
 return next
}

// Portable finite function. Generate only numeric table entries, never user text.
export function portable(event){
 const verified=replay(event),tool=compile(verified.request)
 if(!tool.run)throw Error('Resolve a tool before exporting')
 const table=[...universe].map(x=>mask(tool.run(x).output))
 return '// Synthia Contact 2 | mask6 → mask6 | generated truth table\n'+
 'const table=Uint8Array.of('+table.join(',')+')\n'+
 'export default function transform(input){\n'+
 " if(!Number.isInteger(input)||input<0||input>63)throw RangeError('Expected integer 0–63')\n"+
 ' return table[input]\n}\n'
}
