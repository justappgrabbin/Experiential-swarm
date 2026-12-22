// The automaton, first pass: single-job pieces. It is NOT told any kinds of transformation.
// It gets only the page (by position) and the most basic comparisons. Kinds are whatever recurs.
// Reader -> Comparer -> Pattern-finder -> Verifier -> Recorder. Each does one job.
export const PAGE115 = { // source: Black Book p.115, word for word, by position
 Movement:  {renamed:'Individuality', chain:['Movement','Energy','Creation','Seeing','Landscape','Environment'], natures:['Activity','Reaction','Limitation','Perspective','Relation']},
 Evolution: {renamed:'The Mind', chain:['Evolution','Gravity','Memory','Taste','Love','Light'], natures:['Character','Separation','Nature','Integration','Spirit']},
 Being:     {renamed:'The Body', chain:['Being','Matter','Matter is','Touch','Sex','Survival'], natures:['Biology','Chemistry','Objectivity','Geometry','Trajectory']},
 Design:    {renamed:'The Ego', chain:['Design','Structure','Progress','Smelt','Life','Art'], natures:['Homo Sapiens','Growth','Decay','Continuity','Manifestation']},
 Space:     {renamed:'Personality', chain:['Space','Form','Illusion','Hearing','Music','Freedom'], natures:['Type','Fantasy','Subjectivity','Rhythm','Timing']}};
const mask = w => [...w.toLowerCase().replace(/[^a-z]/g,'')].reduce((m,c)=>m^(c.charCodeAt(0)&63),0);
// READER: only finds pairs that the page itself places in relation
export function read(page){const pairs=[];for(const [dim,d] of Object.entries(page)){
  for(let i=0;i<d.chain.length-1;i++)pairs.push({dim,kind:'chain-step',pos:i+1,a:d.chain[i],b:d.chain[i+1]});
  d.natures.forEach((n,i)=>pairs.push({dim,kind:'universe-to-human',pos:i+1,a:d.chain[i+1],b:n}));}return pairs;}
// COMPARER: only measures what was kept and what changed (no names, no meanings)
export function compare(p){const a=p.a.toLowerCase(),b=p.b.toLowerCase();let pre=0;while(pre<a.length&&a[pre]===b[pre])pre++;
  const la=new Set(a.replace(/[^a-z]/g,'')),lb=new Set(b.replace(/[^a-z]/g,''));const shared=[...la].filter(x=>lb.has(x)).length/Math.max(la.size,lb.size);
  const x=mask(p.a)^mask(p.b);return {...p,change:x,linesChanged:[0,1,2,3,4,5].filter(i=>(x>>i)&1).map(i=>i+1),sharedRoot:pre>=3,sharedLetters:+shared.toFixed(2),sameCapital:p.a[0]===p.b[0]};}
// PATTERN-FINDER: only groups comparisons whose change is identical (same lines flip)
export function patterns(cs){const g=new Map();for(const c of cs){const k=c.change;if(!g.has(k))g.set(k,[]);g.get(k).push(c);}return g;}
// VERIFIER: a pattern counts only if it recurs in more than one dimension (it held somewhere it wasn't first seen)
export const verified=g=>[...g].filter(([,cs])=>new Set(cs.map(c=>c.dim)).size>1);
