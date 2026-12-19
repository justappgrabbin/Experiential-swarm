// New reconstruction. Least significant place first. No assumed epoch.
export function exact(x){
 if(typeof x==='bigint'||Number.isSafeInteger(x)||typeof x==='string'&&/^\d+$/.test(x))return BigInt(x)
 throw RangeError('exact integer required')
}
export function digit(n){
 if(!Number.isInteger(n)||n<0||n>=20)throw RangeError('digit')
 return {bars:Math.floor(n/5),dots:n%5,shell:n===0}
}
export function value(d){
 const n=d.bars*5+d.dots,c=digit(n)
 if(c.bars!==d.bars||c.dots!==d.dots||c.shell!==d.shell)throw RangeError('noncanonical digit')
 return n
}
const radix=(i,tun)=>tun&&i===1?18:20
export function places(n,tun=false){
 n=exact(n);if(n<0n)throw RangeError('negative')
 const p=[]
 do{const r=BigInt(radix(p.length,tun));p.push(digit(Number(n%r)));n/=r}while(n)
 return p
}
function at(p,i,tun){
 if(!p.length)throw RangeError('empty')
 const n=i<p.length?value(p[i]):0
 if(n>=radix(i,tun))throw RangeError('uinal')
 return n
}
export function total(p,tun=false){
 if(!p.length)throw RangeError('empty')
 return p.reduceRight((n,d,i)=>n*BigInt(radix(i,tun))+BigInt(at(p,i,tun)),0n)
}
export function add(a,b,tun=false,sign=1){
 if(![1,-1].includes(sign))throw RangeError()
 const p=[];let carry=0
 for(let i=0;i<Math.max(a.length,b.length);i++){
  const r=radix(i,tun),v=at(a,i,tun)+sign*at(b,i,tun)+carry
  carry=Math.floor(v/r);p.push(digit(v-carry*r))
 }
 if(carry<0)throw RangeError('underflow')
 if(carry)p.push(digit(carry))
 while(p.length>1&&p.at(-1).shell)p.pop()
 return p
}
export const subtract=(a,b,tun=false)=>add(a,b,tun,-1)
const mod=(n,r)=>Number((exact(n)%r+r)%r)
export const cycle=t=>[mod(t,13n),mod(t,20n)]
export const jump=(a,b)=>mod(40n*(exact(b[0])-exact(a[0]))+221n*(exact(b[1])-exact(a[1])),260n)
export const longCount=t=>places(t,true).reverse().map(value)
export function periods(t,period){
 t=exact(t);period=exact(period);if(t<0n||period<=0n)throw RangeError()
 return {completed:t/period,elapsed:t%period}
}
export const venus=t=>periods(t,584)
export function holdFactor(p,mode){
 if(mode==='none')return 1
 if(mode==='fixed')return .2
 if(mode==='tzolkin')return 1/(1+Number(total(p)))
 if(mode!=='bars'&&mode!=='marks')throw RangeError('hold mode')
 // Trial: a whole bar survives five boundaries, or one in equal-mark control.
 return p.reduceRight((f,d)=>d.shell?f:f/(1+d.bars+d.dots),1)
}
export function settle(prev,returns,mode){
 if(!Number.isInteger(returns)||returns<0||returns>13)throw RangeError()
 if(!['bars','marks'].includes(mode))return places(returns)
 const aged=prev.map(d=>digit(Math.max(0,value(d)-(mode==='marks'&&d.bars?5:1))))
 return add(aged,places(returns))
}
// Teeple's 405-moon table and its 81-moon subdivision. Calendar integers only.
export const eclipseTable=t=>({table:periods(t,11960),subdivision:periods(t,2392)})
export function epochOffset(a,b){return total(a.slice().reverse().map(digit),true)-total(b.slice().reverse().map(digit),true)}
