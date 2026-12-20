const Chain13=(()=>{
const fields='dimension planet zodiac gate line color tone base degree minute second arcSecond house'.split(' '),dims=['Movement','Evolution','Being','Design','Space'];
function pack(a){
 if(!a||Object.keys(a).length!==13||!fields.every(k=>Object.hasOwn(a,k)&&['string','number'].includes(typeof a[k])&&String(a[k]).trim()))throw Error('All 13 places required');
 if(!dims.includes(a.dimension))throw Error('Unknown dimension');
 for(const k of fields.slice(3)){
 const v=Number(a[k]);if(!Number.isFinite(v)||v<0||(['gate','line','color','tone','base','house'].includes(k)&&(!Number.isInteger(v)||v<1))||k==='gate'&&v>64||['line','color','tone'].includes(k)&&v>6||['minute','second'].includes(k)&&v>=60)throw Error('Check '+k);
 }
 return Object.freeze(Object.fromEntries(fields.map(k=>[k,['dimension','planet','zodiac'].includes(k)?a[k]:Number(a[k])])));
}
return {fields,dims,pack,key:a=>'chain13:'+JSON.stringify(Object.values(pack(a)))}
})();
