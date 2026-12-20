/**
 * Dream contact envelope.
 * Contact is broader than language. This module preserves modality and evidence
 * without pretending non-verbal evidence already has semantic meaning.
 */
const MODALITIES=new Set(['language','gesture','sign','body','pointer','touch','image','sound','symbol','environment','other']);
const clean=v=>String(v??'').trim();
function rawTokens(raw){
  if(!raw||typeof raw!=='object')return [];
  return Object.entries(raw).flatMap(([k,v])=>{
    if(v==null||typeof v==='object')return [];
    return [`${k}:${String(v).slice(0,80)}`];
  }).slice(0,24);
}
export function normalizeContact(contact={}){
  const requested=clean(contact.modality||'language').toLowerCase();
  const modality=MODALITIES.has(requested)?requested:'other';
  const meaning=clean(contact.meaning??contact.text??'');
  return {
    modality,
    source:clean(contact.source||'person'),
    target:clean(contact.target||'synthia'),
    meaning,
    raw:contact.raw??null,
    evidence:rawTokens(contact.raw),
    context:contact.context??null,
    semanticAvailable:Boolean(meaning)
  };
}
export function contactFeed(event){
  const tokens=[`contact:${event.modality}`,`source:${event.source}`,`target:${event.target}`,...(event.evidence||[])];
  if(event.meaning)tokens.push(event.meaning);
  return tokens.join(' ');
}
