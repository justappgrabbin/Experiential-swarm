// Each local evaluator receives one shard and the immutable hypothesis set.
// Synchronous delivery, no reads of an adjacent unit's examples.
export function contacts(catalog,observations,connected){
 const count=Math.min(7,observations.length), width=Math.ceil(catalog.length/8)
 const shards=Array.from({length:count},()=>[])
 observations.forEach((e,i)=>shards[i%count].push(e))
 const nodes=shards.map((examples,id)=>{
  const peers=connected?[...new Set([(id+count-1)%count,(id+1)%count])].filter(i=>i!==id):[]
  let coverage=1<<id,bits=new Uint8Array(width)
  catalog.forEach(({table},j)=>{
   if(examples.every(([x,y])=>table[x]===y))bits[j>>3]|=1<<(j&7)
  })
  function survivors(){
   const list=[]
   for(let j=0;j<catalog.length;j++)if(bits[j>>3]&(1<<(j&7)))list.push(j)
   return list
  }
  return {send:()=>({bits:bits.slice(),coverage}),peers,
   receive(messages){
    for(const m of messages){
     coverage|=m.coverage
     for(let j=0;j<width;j++)bits[j]&=m.bits[j]
    }
   },
   inspect(){
    const ids=survivors()
    return {id,peers,coverage,remaining:ids.length,observations:examples.length}
   },
   decide(){
    if(coverage!==((1<<count)-1))return null
    const ids=survivors(),d=catalog[ids[0]]?.depth
    return ids.filter(j=>catalog[j].depth===d)
   }}
 })
 const rounds=[nodes.map(n=>n.inspect())]
 let messages=0
 for(let r=1;r<=5;r++){
  const inbox=nodes.map(n=>n.peers.map(i=>nodes[i].send()))
  nodes.forEach((n,i)=>{messages+=inbox[i].length;n.receive(inbox[i])})
  rounds.push(nodes.map(n=>n.inspect()))
 }
 const decisions=nodes.map(n=>n.decide())
 if(decisions.some(x=>JSON.stringify(x)!==JSON.stringify(decisions[0])))throw Error('Inconsistent local decisions')
 const consensusAt=rounds.findIndex(row=>row.every(n=>n.coverage===((1<<count)-1)))
 return {ids:decisions[0],log:{policy:'mask-intersection/1',connected,rounds,messages,payloadBytes:messages*(width+1),consensusAt,candidates:catalog.length}}
}
