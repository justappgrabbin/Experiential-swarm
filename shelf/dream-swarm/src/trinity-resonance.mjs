/**
 * Trinity Resonance donor logic adapted from AIAgentResonance-1/shared/trinity-resonance-engine.ts.
 * The numeric algorithm is preserved; persistence is Dream-local JSON rather than Drizzle/Postgres.
 */
export const ROLES = Object.freeze(['Generator','Amplifier','Anchor','Catalyst','Harmonizer']);
export const PLACEMENTS = Object.freeze([
  'Core Receiver (Dream Focus)',
  'Distributor (Daily Support Exchange)',
  'Peer Mirror (Mutual Reflection)',
  'Guide (Lived Experience Mentor)',
  'Circle (Group Resonance)'
]);
const clamp=(n,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(Number(n)||0)));
const assess=(a,k)=>Math.max(1,Math.min(10,Number(a?.[k]??5)));
export function chartFromAssessment(a={}){
  const clarity=assess(a,'clarity'), discipline=assess(a,'discipline'), compassion=assess(a,'compassion');
  const adaptability=assess(a,'adaptability'), vitality=assess(a,'vitality'), connection=assess(a,'connection');
  return {
    mind:clamp(clarity*10+discipline*5+adaptability*5+connection*3),
    body:clamp(discipline*5+vitality*10),
    heart:clamp(compassion*10+adaptability*5+connection*5)
  };
}
export function roleFromChart({mind,body,heart}){
  if(mind>=70&&body>=70&&heart>=70&&Math.max(mind,body,heart)-Math.min(mind,body,heart)<=15)return 'Catalyst';
  const variance=Math.max(mind,body,heart)-Math.min(mind,body,heart);
  if(variance<=20&&Math.max(mind,body,heart)<70)return 'Harmonizer';
  if(Math.max(mind,body,heart)>=70){
    if(mind>=70&&body>=70&&mind>=heart&&body>=heart)return 'Generator';
    if(heart>=70&&mind>=70&&heart>=body&&mind>=body)return 'Amplifier';
    if(body>=70&&heart>=70&&body>=mind&&heart>=mind)return 'Anchor';
    if(mind>=body&&mind>=heart)return 'Generator';
    if(heart>=mind&&heart>=body)return 'Amplifier';
    if(body>=mind&&body>=heart)return 'Anchor';
  }
  return 'Harmonizer';
}
export function readinessIndex({mind,body,heart}){
  const avg=(mind+body+heart)/3;
  const penalty=(Math.abs(mind-avg)+Math.abs(body-avg)+Math.abs(heart-avg))/3;
  return clamp(avg-penalty);
}
export function placementSuggestion(profile){
  if(profile.readiness>=75)return PLACEMENTS[0];
  if(profile.dominantRole==='Amplifier')return PLACEMENTS[1];
  if(profile.dominantRole==='Anchor')return PLACEMENTS[4];
  if(profile.dominantRole==='Catalyst')return PLACEMENTS[2];
  return PLACEMENTS[3];
}
const COMPLEMENTS={Generator:['Amplifier','Harmonizer'],Amplifier:['Generator','Anchor'],Anchor:['Catalyst','Amplifier'],Catalyst:['Anchor','Harmonizer'],Harmonizer:['Generator','Catalyst']};
function cosine(a,b){const A=[a.mind,a.body,a.heart],B=[b.mind,b.body,b.heart];const dot=A.reduce((s,x,i)=>s+x*B[i],0);const m1=Math.sqrt(A.reduce((s,x)=>s+x*x,0)),m2=Math.sqrt(B.reduce((s,x)=>s+x*x,0));return m1&&m2?dot/(m1*m2):0;}
function jaccard(a=[],b=[]){if(!a.length&&!b.length)return 0;const A=new Set(a.map(String)),B=new Set(b.map(String));let i=0;for(const x of A)if(B.has(x))i++;return i/new Set([...A,...B]).size;}
export function compatibilityEnergy(a,b){const base=cosine(a.trinityChart,b.trinityChart);const bonus=COMPLEMENTS[a.dominantRole]?.includes(b.dominantRole)?0.08:0;return (base+1)/2+bonus;}
export function overallCompatibility(a,b,weights={energy:.85,skills:.1,tasks:.05}){return clamp((weights.energy*compatibilityEnergy(a,b)+weights.skills*jaccard(a.skills,b.skills)+weights.tasks*jaccard(a.tasks,b.tasks))*100);}
export function profileFromAssessment(userId,assessment,extra={}){
  const trinityChart=chartFromAssessment(assessment); const dominantRole=roleFromChart(trinityChart); const readiness=readinessIndex(trinityChart);
  const profile={userId:String(userId),trinityChart,dominantRole,readiness,placement:null,skills:[...(extra.skills||[])],tasks:[...(extra.tasks||[])],dream:extra.dream||''};
  profile.placement=placementSuggestion(profile); return profile;
}
export function findTopMatches(user,candidates,limit=10){return candidates.filter(c=>c.userId!==user.userId).map(profile=>({profile,compatibility:overallCompatibility(user,profile)})).sort((a,b)=>b.compatibility-a.compatibility).slice(0,limit);}
