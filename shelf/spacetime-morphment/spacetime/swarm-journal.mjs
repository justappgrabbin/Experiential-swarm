/** Browser-native append-only journal; deterministic checksum detects accidental changes, not malicious tampering. */
const clone = x => structuredClone(x);
const stable = value => JSON.stringify(value,(_key,v)=>v && typeof v==='object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))) : v);
function checksum(value){let h=2166136261;for(const c of stable(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(16).padStart(8,'0')}
export class SwarmJournal {
  constructor(){this.entries=[];}
  append(type,payload){if(typeof type!=='string'||!type)throw Error('journal type required');const previous=this.entries.at(-1)?.checksum??'GENESIS';const record={sequence:this.entries.length,previous,type,payload:clone(payload)};const entry={...record,checksum:checksum(record)};this.entries.push(entry);return clone(entry);}
  export(){return clone(this.entries)}
  static restore(entries){if(!Array.isArray(entries))throw Error('journal entries required');const journal=new SwarmJournal();for(const entry of entries){const {checksum:actual,...record}=entry??{};if(record.sequence!==journal.entries.length||record.previous!==(journal.entries.at(-1)?.checksum??'GENESIS')||actual!==checksum(record))throw Error('journal integrity failure');journal.entries.push(clone(entry));}return journal;}
}
