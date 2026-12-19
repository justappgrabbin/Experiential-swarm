// Explicit mesh and code media: bounded original geometry, SVG and MDCT overlap-add.
export const escapeXML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function makeMesh({radius=1,height=1.6,segments=8}={}){
 if(!Number.isInteger(segments)||segments<3||segments>24||!Number.isFinite(radius)||radius<=0||!Number.isFinite(height)||height<=0)throw Error('invalid mesh dimensions');
 const vertices=[[0,-height/2,0],[0,height/2,0]];
 for(let i=0;i<segments;i++){const a=2*Math.PI*i/segments;vertices.push([radius*Math.cos(a),0,radius*Math.sin(a)]);}
 const triangles=[];
 for(let i=0;i<segments;i++){const a=2+i,b=2+(i+1)%segments;triangles.push([0,a,b],[1,b,a]);}
 return {vertices,triangles,segments,radius,height};
}
export function meshMetrics(mesh){
 const {vertices,triangles}=mesh,edges=new Map();let degenerate=0;
 if(!vertices.every(v=>v.length===3&&v.every(Number.isFinite)))throw Error('invalid vertices');
 for(const f of triangles){
  if(f.length!==3||new Set(f).size!==3||f.some(i=>!Number.isInteger(i)||i<0||i>=vertices.length)){degenerate++;continue;}
  const [a,b,c]=f.map(i=>vertices[i]),u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);
  const cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  if(Math.hypot(...cross)<1e-9)degenerate++;
  for(let i=0;i<3;i++){const a=f[i],b=f[(i+1)%3],k=[Math.min(a,b),Math.max(a,b)].join(':');const r=edges.get(k)??{count:0,orientation:0};r.count++;r.orientation+=a<b?1:-1;edges.set(k,r);}
 }
 const adj=vertices.map(()=>[]);for(const key of edges.keys()){const [a,b]=key.split(':').map(Number);adj[a].push(b);adj[b].push(a);}
 const seen=new Set([0]),stack=[0];while(stack.length){for(const n of adj[stack.pop()])if(!seen.has(n)){seen.add(n);stack.push(n);}}
 return {vertices:vertices.length,faces:triangles.length,edges:edges.size,euler:vertices.length-edges.size+triangles.length,connected:seen.size===vertices.length,
  manifold:[...edges.values()].every(e=>e.count===2&&e.orientation===0),degenerate,integrity:degenerate===0&&seen.size===vertices.length&&[...edges.values()].every(e=>e.count===2&&e.orientation===0)?1:0};
}
export function meshOBJ(mesh,name='entity'){
 return 'o '+name.replace(/[^a-zA-Z0-9_-]/g,'_')+'\n'+mesh.vertices.map(v=>'v '+v.join(' ')).join('\n')+'\n'+mesh.triangles.map(f=>'f '+f.map(i=>i+1).join(' ')).join('\n')+'\n';
}
export function entitySVG(entity,{speed=1,color='#6bd3bd'}={}){
 const id=escapeXML(entity.id),mesh=entity.mesh,scale=55/Math.max(mesh.radius,mesh.height/2),duration=Math.max(.8,4/speed).toFixed(2);
 const colors=['#326c78',color,'#b9efe1','#4e8f96'];
 const values=Array.from({length:48},(_,i)=>'0 '+(-8*Math.sin(2*Math.PI*i/47)).toFixed(3)).join(';');
 const project=([x,y,z])=>[120+(x+.30*z)*scale,110+(y+.18*z)*scale];
 const faces=mesh.triangles.map((f,i)=>({f,i,z:f.reduce((s,j)=>s+mesh.vertices[j][2],0)})).sort((a,b)=>a.z-b.z);
 const polys=faces.map(({f,i})=>'<polygon points="'+f.map(j=>project(mesh.vertices[j]).map(x=>x.toFixed(2)).join(',')).join(' ')+'" fill="'+escapeXML(colors[i%colors.length])+'" stroke="#162a36" stroke-width="1.1"/>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 245" role="img" aria-label="Generated cohesive entity"><rect width="240" height="245" rx="16" fill="#101b2c"/><ellipse cx="120" cy="201" rx="54" ry="9" fill="#304755"/><g id="'+id+'"><animateTransform attributeName="transform" type="translate" values="'+values+'" dur="'+duration+'s" repeatCount="indefinite"/>'+polys+'</g><text x="120" y="231" fill="#b8d9d8" text-anchor="middle" font-size="11">'+id+'</text></svg>';
}
export function animationMetrics({speed,frames=48}){
 if(!Number.isFinite(speed)||speed<=0||!Number.isInteger(frames)||frames<5)throw Error('invalid animation sampling');
 const positions=Array.from({length:frames},(_,i)=>8*Math.sin(2*Math.PI*i/(frames-1)));
 const acceleration=positions.slice(2).map((x,i)=>Math.abs(x-2*positions[i+1]+positions[i]));
 return {maxStep:Math.max(...positions.slice(1).map((x,i)=>Math.abs(x-positions[i]))),maxAcceleration:Math.max(...acceleration),continuity:Math.abs(positions[0]-positions.at(-1))<1e-8?1:0,frames};
}
export function imdctOverlap(frames,{N=64}={}){
 if(!Number.isInteger(N)||N<4||N>256||!Array.isArray(frames)||!frames.length||frames.length>200)throw Error('invalid MDCT frame size');
 const audio=new Float32Array((frames.length+1)*N);
 for(let f=0;f<frames.length;f++){
  const c=frames[f];if(c.length!==N||!c.every(Number.isFinite))throw Error('invalid coefficient frame');
  for(let n=0;n<2*N;n++){
   let sample=0;for(let k=0;k<N;k++)sample+=c[k]*Math.cos(Math.PI/N*(n+.5+N/2)*(k+.5));
   audio[f*N+n]+=2/N*sample*Math.sin(Math.PI/(2*N)*(n+.5));
  }
 }
 const peak=audio.reduce((p,v)=>Math.max(p,Math.abs(v)),0);
 if(peak>1)for(let i=0;i<audio.length;i++)audio[i]/=peak;
 return audio;
}
export function soundTrace(events,N=64){
 const frames=events.slice(0,24).flatMap(e=>Array.from({length:4},(_,j)=>Array.from({length:N},(_,k)=>k===Math.min(N-1,2+Math.round(e.tension*8))?15*Math.sin(Math.PI*(j+1)/5):0)));
 return {rate:8000,N,frames};
}
