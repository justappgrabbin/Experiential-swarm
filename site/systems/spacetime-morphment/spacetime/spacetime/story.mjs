import {AutoNovelMemory,MessyMemory} from '../donors/ato/klein-tools.mjs';
import {escapeXML} from './media.mjs';
export const GENRES={
 action:{pace:1.6,risk:.8,trust:.2,clue:.3,energy:.8,color:'#d28c58',voice:'urgent',theme:'danger',gravity:1.15},
 fantasy:{pace:1.1,risk:.6,trust:.5,clue:.5,energy:.6,color:'#9b81d6',voice:'wondering',theme:'magic',gravity:.8},
 'science fiction':{pace:1.2,risk:.6,trust:.4,clue:.8,energy:.6,color:'#6cb8e7',voice:'precise',theme:'technology',gravity:.6},
 mystery:{pace:.75,risk:.45,trust:.35,clue:1,energy:.35,color:'#c7a86e',voice:'questioning',theme:'secrets',gravity:1},
 romance:{pace:.65,risk:.2,trust:1,clue:.4,energy:.2,color:'#d888a2',voice:'intimate',theme:'connection',gravity:1},
 comedy:{pace:1.2,risk:.25,trust:.75,clue:.45,energy:.4,color:'#eccd6e',voice:'playful',theme:'mishaps',gravity:.9},
 drama:{pace:.8,risk:.5,trust:.8,clue:.5,energy:.35,color:'#bf7992',voice:'reflective',theme:'conflict',gravity:1},
 survival:{pace:1.05,risk:.9,trust:.45,clue:.35,energy:1,color:'#85a16f',voice:'practical',theme:'scarcity',gravity:1.2},
 'life simulation':{pace:.6,risk:.15,trust:.8,clue:.3,energy:.45,color:'#80c5a1',voice:'casual',theme:'routine',gravity:1}
};
export function genreProfile(genres){
 if(!genres?.length||genres.some(g=>!Object.hasOwn(GENRES,g)))throw Error('select supported genre');
 const list=[...new Set(genres)].map(g=>GENRES[g]),p={};
 for(const k of ['pace','risk','trust','clue','energy','gravity'])p[k]=list.reduce((s,g)=>s+g[k],0)/list.length;
 p.color=list[0].color;p.voices=list.map(g=>g.voice);p.themes=list.map(g=>g.theme);return p;
}
export function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};}
const clamp=x=>Math.max(0,Math.min(1,x));
const stop=new Set('the a an and of in to is are was were this that with for as by at on from it they he she i you we his her their then so but not into can could would should'.split(' '));
const docsWords=t=>String(t).toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)||[];
export function extract(text){
 const sentences=String(text).match(/[^.!?\n]+[.!?]?/g)?.map(s=>s.trim()).filter(Boolean)??[];
 const words=docsWords(text),freq=new Map();
 for(const w of words)if(w.length>2&&!stop.has(w))freq.set(w,(freq.get(w)??0)+1);
 const terms=[...freq].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,40).map(([term,count])=>({term,count}));
 const names=new Map();
 for(const s of sentences){
  for(const m of s.matchAll(/\b([A-Z][a-z]{2,})(?=\s+(?:said|asked|walked|found|wanted|loved|feared|saw|carried|opened|ran|looked|must|is|was|has|had)\b)/g)){
   if(!['The','When','After','Before','Once','This','There'].includes(m[1]))names.set(m[1],s.slice(0,220));
  }
 }
 const locations=sentences.flatMap(s=>[...s.matchAll(/\b(?:in|at|inside|near|within) (?:the |a |an )?([\p{L}][\p{L} '-]{2,35})(?=[,.!;:]|\s+(?:and|while|where|when|with|before|after|as)\b|$)/giu)].map(m=>({name:m[1].trim(),evidence:s.slice(0,220)}))).slice(0,10);
 const cues=(re)=>sentences.filter(s=>re.test(s)).slice(0,10).map(s=>s.slice(0,240));
 return {terms,characters:[...names].slice(0,8).map(([name,evidence])=>({name,evidence,confidence:'heuristic'})), locations,
  goals:cues(/\b(want|wants|must|need|needs|seek|find|rescue|discover|escape)\b/i),
  traits:cues(/\b(brave|curious|kind|fearful|quiet|loyal|angry|clever|cautious|stubborn)\b/i),
  emotionalBeats:cues(/\b(fear|hope|love|anger|joy|sad|grief|excited|afraid|relief|despair|surprise)\b/i),
  rules:cues(/\b(always|never|must|cannot|only|unless|forbidden)\b/i),
  plot:sentences.slice(0,16).map(s=>s.slice(0,240)),wordCount:words.length,method:'explicit lexical and phrase evidence; not deep semantic parsing'};
}
// Recursive, seeded grammar expansion with depth budget (Tracery-style).
export function expand(grammar,start,random,bindings={},depth=0){
 if(depth>12)throw Error('grammar depth limit');
 return String(start).replace(/#([\w-]+)#/g,(_,key)=>{
  if(Object.hasOwn(bindings,key))return String(bindings[key]);
  const rules=grammar[key];if(!Array.isArray(rules)||!rules.length)throw Error('unknown grammar symbol '+key);
  return expand(grammar,rules[Math.floor(random()*rules.length)],random,bindings,depth+1);
 });
}
export function buildPremise(sources,concept,genres){
 const facts=extract(concept+'\n'+sources.filter(s=>s.kind==='text').map(s=>s.excerpt).join('\n')),p=genreProfile(genres);
 for(const source of sources.filter(s=>s.kind==='text'&&s.analysis)){for(const key of ['characters','locations','goals','traits','emotionalBeats','rules','plot']){const seen=new Set(facts[key].map(x=>JSON.stringify(x)));for(const value of source.analysis[key]??[])if(!seen.has(JSON.stringify(value))&&facts[key].length<32){facts[key].push(value);seen.add(JSON.stringify(value));}}}
 const title=facts.terms.slice(0,3).map(t=>t.term.charAt(0).toUpperCase()+t.term.slice(1)).join(' ')||'Uncharted Relations';
 const names=[...new Set(facts.characters.map(c=>c.name))];
 const protagonist=names[0]??'Ari',companion=names[1]??'Sol',location=facts.locations[0]?.name??'the threshold';
 const objective=facts.goals[0]??(concept.trim()?concept.trim().slice(0,240):'Discover what lies beyond the threshold.');
 const automata=new AutoNovelMemory();
 automata.register({id:'adventure',primitives:[{id:'premise'},{id:'setting'},{id:'actor'},{id:'goal'}],combinators:[
 {id:'01',inputs:['premise','setting'],output:'world',type:'locate'},
 {id:'02',inputs:['actor','goal'],output:'intent',type:'motivate'},
 {id:'03',inputs:['world','intent'],output:'adventure',type:'weave'}]});
 const structure=automata.generate({domain:'adventure',seeds:[{type:'premise',value:concept},{type:'setting',value:location},{type:'actor',value:protagonist},{type:'goal',value:objective}],maxDepth:4});
 return {title,protagonist,companion,location,objective,profile:p,genres,facts,structure,sourceIds:sources.map(s=>s.id)};
}
export const ACTIONS=['explore','investigate','connect','rest','confront'];
const ACTIONS_TEXT={
 explore:{verbs:['followed the path','crossed the unfamiliar boundary'],dialogue:['What waits beyond this place?','There is more ahead.']},
 investigate:{verbs:['searched for an overlooked clue','compared signs and evidence'],dialogue:['Something does not fit.','Let us look again.']},
 connect:{verbs:['shared a confidence','asked for help'],dialogue:['I cannot do this alone.','Tell me what you see.']},
 rest:{verbs:['paused to recover','found a quiet interval'],dialogue:['We have time to breathe.','Let us make sense of this.']},
 confront:{verbs:['stood against the mounting pressure','chose to face the obstacle'],dialogue:['We have to decide.','No more waiting.']}
};
export function initialAdventure(premise){return {tick:0,progress:0,tension:.35,trust:.4,energy:1,clues:0,position:0,events:[],premise};}
export function turn(world,action,seed){
 if(!ACTIONS.includes(action))throw Error('unknown action');
 const {premise}=world,p=premise.profile,random=rng((seed??13)+world.tick*719),next={...world,tick:world.tick+1,events:[...world.events]};
 if(world.energy<.18&&action!=='rest')action='rest';
 // NPC response is computed from evolving simulation variables, not a dialogue tree.
 const sim=new MessyMemory().simulate({agents:[{id:'companion',features:{trust:world.trust,tension:world.tension}}],ticks:1,rules:[
  {when:a=>action==='connect',apply:a=>({...a,features:{...a.features,trust:clamp(a.features.trust+.12*p.trust)}})},
  {when:a=>action==='confront'&&a.features.trust<.6,apply:a=>({...a,features:{...a.features,tension:clamp(a.features.tension+.11*p.risk)}})}
 ]});
 next.trust=sim.finalState[0].features.trust;next.tension=sim.finalState[0].features.tension;
 const cost=action==='rest'?-0.22:.035+.045*p.energy;
 next.energy=clamp(world.energy-cost);
 const gain={explore:.1*p.pace,investigate:.1*p.clue,connect:.09*p.trust,rest:.025,confront:.12*p.risk}[action]*(.75+random()*.5);
 next.progress=clamp(world.progress+gain);
 if(action==='explore')next.position+=Math.min(.18,p.pace*.12/p.gravity);
 if(action==='investigate')next.clues=clamp(world.clues+.12*p.clue);
 next.tension=clamp(next.tension+(action==='rest'||action==='connect'?-.09:.04*p.risk)+(random()-.5)*.04);
 const style=p.voices[next.tick%p.voices.length],theme=p.themes[next.tick%p.themes.length],terms=premise.facts.terms;
 const motif=terms[(next.tick-1)%Math.max(terms.length,1)]?.term??theme;
 const vocab=ACTIONS_TEXT[action];
 const grammar={beat:['#hero# #verb# near #place#. #companion# responded in a #style# voice: “#line#” The memory of #motif# shaped the next decision.',
  'At #place#, #hero# #verb#. “#line#” #companion# sounded #style#. The significance of #motif# lingered.'],verb:vocab.verbs,line:vocab.dialogue};
 const prose=expand(grammar,'#beat#',random,{hero:premise.protagonist,companion:premise.companion,place:premise.location,style,motif});
 const event={tick:next.tick,action,prose,progress:next.progress,tension:next.tension,trust:next.trust,energy:next.energy,position:next.position,clues:next.clues,gain:next.progress-world.progress,motif};
 next.events.push(event);return next;
}
export function simulate(premise,seed,choose,ticks=12){
 let world=initialAdventure(premise);for(let i=0;i<ticks&&world.progress<1;i++)world=turn(world,choose(world,i),seed);return world;
}
export function novelHTML(world){
 const p=world.premise,chapters=[];
 for(let i=0;i<world.events.length;i+=4){const lines=world.events.slice(i,i+4);chapters.push('<section><h2>Chapter '+(i/4+1)+'</h2>'+lines.map(e=>'<p>'+escapeXML(e.prose)+'</p>').join('')+'</section>');}
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>'+escapeXML(p.title)+'</title><style>body{max-width:660px;margin:36px auto;padding:16px;font:18px/1.8 Georgia;color:#283033;background:#faf5ed}h1,h2{line-height:1.2}h2{margin-top:50px}section{page-break-before:always}blockquote{font-style:italic}</style><h1>'+escapeXML(p.title)+'</h1><p>'+escapeXML(p.genres.join(' / '))+'</p><blockquote>'+escapeXML(p.objective)+'</blockquote>'+chapters.join('')+'<section><h2>End of this sequence</h2><p>Progress: '+Math.round(world.progress*100)+'%. '+(world.progress>=1?'The undertaking reaches its resolution.':'The world remains open for another chapter.')+'</p></section></html>';
}
