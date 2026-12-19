import {PARTNERS} from './address.js'
import {maskFromKingWen,kingWenFromMask} from './kingwen.js'
import {triplet} from './exchange.js'
const entries=[[1,2,"FIRE"],[2,1,"WATER"],[3,50,"LIFE AND DEATH"],[4,49,"UNION"],[5,35,"LIGHT"],[6,36,"ALCHEMY"],[7,13,"UNION"],[8,14,"WATER"],[9,16,"LIGHT"],[10,15,"HUMANITY"],[11,12,"LIGHT"],[12,11,"SECRETS"],[13,7,"PURIFICATION"],[14,8,"FIRE"],[15,10,"SEEKING"],[16,9,"PROSPERITY"],[17,18,"HUMANITY"],[18,17,"MATTER"],[19,33,"GAIA"],[20,34,"LIFE AND DEATH"],[21,48,"HUMANITY"],[22,47,"DIVINITY"],[23,43,"LIFE AND DEATH"],[24,44,"LIFE AND DEATH"],[25,46,"HUMANITY"],[26,45,"LIGHT"],[27,28,"LIFE AND DEATH"],[28,27,"ILLUSION"],[29,30,"UNION"],[30,29,"PURIFICATION"],[31,41,"NO RETURN"],[32,42,"ILLUSION"],[33,19,"TRIALS"],[34,20,"DESTINY"],[35,5,"MIRACLES"],[36,6,"DIVINITY"],[37,40,"DIVINITY"],[38,39,"HUMANITY"],[39,38,"SEEKING"],[40,37,"ALCHEMY"],[41,31,"ORIGIN"],[42,32,"LIFE AND DEATH"],[43,23,"DESTINY"],[44,24,"THE ILLUMINATI"],[45,26,"PROSPERITY"],[46,25,"MATTER"],[47,22,"ALCHEMY"],[48,21,"MATTER"],[49,4,"THE WHIRLWIND"],[50,3,"THE ILLUMINATI"],[51,57,"HUMANITY"],[52,58,"SEEKING"],[53,54,"SEEKING"],[54,53,"SEEKING"],[55,59,"THE WHIRLWIND"],[56,60,"TRIALS"],[57,51,"MATTER"],[58,52,"SEEKING"],[59,55,"UNION"],[60,56,"GAIA"],[61,62,"GAIA"],[62,61,"NO RETURN"],[63,64,"DIVINITY"],[64,63,"ALCHEMY"]]
export function family(i){
 if(!Number.isInteger(i)||i<1||i>64)throw RangeError()
 const mask=maskFromKingWen(i),partner=kingWenFromMask(mask^63)
 if(entries[i-1][1]!==partner)throw Error('Partner mismatch')
 const ring=entries[i-1][2]
 return {gate:i,code:triplet(mask),partner,harmonic:[...PARTNERS[i]],ring,group:entries.filter(([n,j,r])=>i===12||r==='SECRETS'?[12,33,56].includes(i)&&[12,33,56].includes(n):ring===r).map(x=>x[0])}
}
export function describeGate(i){
 const r=family(i)
 return 'Gate '+i+' · '+r.code+' | Programming partner: '+r.partner+' | Harmonic: '+r.harmonic.join(', ')+' | '+(i===12?'SECRETS / TRIALS':'TRIALS'===r.ring?'TRIALS':r.ring)+': '+r.group.join(', ')
}
export function inspect(S){
 const sel=document.getElementById('kinGate'),show=()=>{
 const i=+sel.value,unit=S.units.find(u=>u.address.gate===i&&!u.broken&&!u.latent)
 document.getElementById('kinText').textContent=describeGate(i)+(unit?' · Present in '+unit.address.dimension:' · No active unit here')
 }
 for(let i=1;i<=64;i++)sel.add(new Option('Gate '+i,i))
 sel.onchange=show;document.getElementById('kinCheck').onclick=show;show()
}
