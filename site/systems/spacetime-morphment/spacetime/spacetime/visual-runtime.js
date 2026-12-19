// Display-only camera and interpolation. The retained movement log is the authority.
class MorphScreen {
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.yaw=.4;this.pitch=-.18;this.frame=0;this.mesh=null;this.agents=[];this.history=[];this.visible=false;this.last=0;this.play=false;this.drag=null;
  canvas.addEventListener('pointerdown',e=>{this.drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(this.drag){this.yaw+=(e.clientX-this.drag[0])*.012;this.pitch=Math.max(-1.3,Math.min(1.3,this.pitch+(e.clientY-this.drag[1])*.012));this.drag=[e.clientX,e.clientY];this.draw();}});
  canvas.addEventListener('pointerup',()=>this.drag=null);
 }
 set(mesh,agents,history){this.mesh=mesh;this.agents=agents;this.history=history;this.frame=0;this.draw();}
 draw(t=0){
  if(!this.mesh)return;const c=this.canvas,ctx=this.ctx,w=c.width,h=c.height;ctx.fillStyle='#101b26';ctx.fillRect(0,0,w,h);
  let max=.1;for(const p of this.mesh.vertices)max=Math.max(max,Math.hypot(...p));const scale=Math.min(w,h)*.36/max;
  const cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),cp=Math.cos(this.pitch),sp=Math.sin(this.pitch);
  const project=p=>{const x=cy*p[0]+sy*p[2],z=-sy*p[0]+cy*p[2],y=cp*p[1]-sp*z,depth=sp*p[1]+cp*z;return [w/2+scale*x,h/2-scale*y,depth]};
  const points=this.mesh.vertices.map(project);
  const faces=this.mesh.triangles.map(f=>({f,z:f.reduce((n,i)=>n+points[i][2],0)})).sort((a,b)=>a.z-b.z);
  for(const {f} of faces){const [a,b,d]=f.map(i=>points[i]),shade=Math.max(0,Math.min(1,.5+(a[2]+b[2]+d[2])/(max*5)));
   ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fillStyle='rgb('+Math.round(35+80*shade)+','+Math.round(93+110*shade)+','+Math.round(104+105*shade)+')';ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.8;ctx.stroke();
  }
  let positions=this.agents.map(a=>[a.id,...a.position]);
  if(this.history.length&&this.play){const step=Math.min(this.history.length-1,this.frame),a=this.history[Math.floor(step)].points,b=this.history[Math.min(this.history.length-1,Math.ceil(step))].points,map=new Map(b.map(p=>[p[0],p]));positions=a.map(p=>{const q=map.get(p[0])??p,f=step%1;return [p[0],...p.slice(1).map((x,i)=>x+(q[i+1]-x)*f)];});}
  for(const p of positions){const [x,y,z]=project(p.slice(1));ctx.beginPath();ctx.arc(x,y,3+Math.max(0,z/max)*2,0,Math.PI*2);ctx.fillStyle='#d4fff1';ctx.fill();}
  ctx.fillStyle='#c2d9d6';ctx.font='13px system-ui';ctx.fillText(this.agents.length+' material units · '+this.mesh.triangles.length+' faces',12,h-17);
 }
 start(){if(this.visible)return;this.visible=true;const run=now=>{if(!this.visible)return;if(now-this.last>=42&&!document.hidden){this.last=now;if(!this.drag)this.yaw+=.008;if(this.play&&this.history.length)this.frame=(this.frame+.24)%(this.history.length);this.draw(now);}requestAnimationFrame(run);};requestAnimationFrame(run);}
 stop(){this.visible=false;this.play=false;}
}
