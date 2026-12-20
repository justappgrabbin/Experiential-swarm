import {RULES} from './bantu-spacetime-rules.js'
import * as words from './black-book-lexicon.js'
export function requireRule(id){
 const r=RULES.find(row=>row.id===id)
 if(r?.status!=='PASSED')throw Error((r?.status??'UNKNOWN')+' '+id)
 return structuredClone(r)
}
export function term(table,...path){
 if(table.endsWith('_SECONDARY'))throw Error('UNVERIFIED '+table)
 let x=words
 for(const key of [table,...path]){
   if(x==null || typeof x!=='object'|| !Object.hasOwn(x,key)) return null
   x=x[key]
 }
 if(typeof x==='function')throw Error('Expected lexicon data')
 return structuredClone(x??null)
}
