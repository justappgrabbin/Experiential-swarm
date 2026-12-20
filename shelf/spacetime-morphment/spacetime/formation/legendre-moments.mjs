/**
 * Recovered computational subset of Consciousness Swarm v3.0.0 (MIT).
 * Original archive: consciousness-swarm-v3.0.0.zip, swarm.js ImageMomentEngine.
 * The source's JavaScript-invalid pseudo-Zernike code, independent scheduler,
 * arbitrary-code executor and address inference are deliberately NOT imported.
 * This measures 2D sample clouds; it is NOT a 5D ontology or a physical claim.
 */
export class LegendreFormationMoments {
  constructor(maxOrder = 4) {
    if(!Number.isInteger(maxOrder) || maxOrder < 1 || maxOrder > 8) throw new RangeError('order must be 1..8');
    this.maxOrder=maxOrder;
  }
  legendrePolynomial(m,x){
    if(m===0)return 1;
    if(m===1)return x;
    let p0=1,p1=x;
    for(let i=2;i<=m;i++){
      const p2=((2*i-1)/i)*x*p1-((i-1)/i)*p0;
      p0=p1;p1=p2;
    }
    return p1;
  }
  calculateLegendreMoments(points){
    if(!Array.isArray(points)) throw new TypeError('points must be an array');
    const moments={}; const n=points.length;
    if(n===0)return moments;
    for(const p of points){
      if(!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || Math.abs(p.x)>1 || Math.abs(p.y)>1)
        throw new RangeError('finite 2D coordinates in [-1,1] are required');
    }
    for(let order=1;order<=this.maxOrder;order++){
      for(let p=0;p<=order;p++){
        const q=order-p;let sum=0;
        for(const pt of points)sum+=this.legendrePolynomial(p,pt.x)*this.legendrePolynomial(q,pt.y);
        moments[`L${p}_${q}`]=((2*p+1)*(2*q+1))/4*sum/n;
      }
    }
    return moments;
  }
  momentError(a,b){
    let sum=0; for(const k of new Set([...Object.keys(a),...Object.keys(b)])){
      const d=(a[k]??0)-(b[k]??0);sum+=d*d;
    }return Math.sqrt(sum);
  }
}
