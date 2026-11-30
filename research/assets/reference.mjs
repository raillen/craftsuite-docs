// Original, dependency-free numerical references for CraftSuite Docs; not product code.
export function seed32(parts) {
  let h=2166136261;
  for(const b of new TextEncoder().encode(JSON.stringify(parts))) h=Math.imul(h^b,16777619);
  return h>>>0;
}
export function rng(seed) {
  let s=seed>>>0;
  return ()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),s|1);
    t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
}
function hash(x){x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);return (x^(x>>>16))>>>0;}
const wrap=(x,p)=>((x%p)+p)%p;
const mix=(a,b,t)=>a+(b-a)*t;
const fade=t=>t*t*t*(t*(t*6-15)+10);
export function tileNoise(u,v,cells,seed=0) {
  if(![u,v,cells,seed].every(Number.isFinite)||!Number.isInteger(cells)||cells<1||cells>128)throw Error('noise parameters');
  const x=u*cells,y=v*cells,i=Math.floor(x),j=Math.floor(y);
  const sample=(a,b)=>(hash(wrap(a,cells)^hash(wrap(b,cells)^(seed>>>0)))>>>8)/16777216;
  return mix(mix(sample(i,j),sample(i+1,j),fade(x-i)),mix(sample(i,j+1),sample(i+1,j+1),fade(x-i)),fade(y-j));
}
export function gerstner(x,z,t,waves) {
  let p=[x,0,z],dx=[1,0,0],dz=[0,0,1],steep=0;
  for(const w of waves){
    if(![w.dx,w.dz,w.A,w.k,w.omega,w.Q,w.phase].every(Number.isFinite)||w.A<0||w.k<=0)throw Error('wave');
    const len=Math.hypot(w.dx,w.dz);if(len===0)throw Error('direction');
    steep+=Math.abs(w.Q*w.A*w.k);
    const a=w.dx/len,b=w.dz/len,theta=w.k*(a*x+b*z)-w.omega*t+w.phase,s=Math.sin(theta),c=Math.cos(theta);
    const d=[w.Q*w.A*a*c,w.A*s,w.Q*w.A*b*c],g=[-w.Q*w.A*a*s,w.A*c,-w.Q*w.A*b*s];
    for(let i=0;i<3;i++){p[i]+=d[i];dx[i]+=g[i]*w.k*a;dz[i]+=g[i]*w.k*b;}
  }
  if(steep>=1)throw Error('steepness');
  const n=[dz[1]*dx[2]-dz[2]*dx[1],dz[2]*dx[0]-dz[0]*dx[2],dz[0]*dx[1]-dz[1]*dx[0]];
  const len=Math.hypot(...n);return {p,dx,dz,normal:n.map(a=>a/len)};
}
export function superellipse(a,b,n,count) {
  if(![a,b,n,count].every(Number.isFinite)||a<=0||b<=0||n<2||!Number.isInteger(count)||count<8||count>4096)throw Error('profile');
  const f=v=>Math.sign(v)*Math.abs(v)**(2/n);
  return Array.from({length:count},(_,i)=>{const t=2*Math.PI*i/count;return [a*f(Math.cos(t)),b*f(Math.sin(t))];});
}
export function polygonArea(points) {
  return Math.abs(points.reduce((s,p,i)=>{const q=points[(i+1)%points.length];return s+p[0]*q[1]-p[1]*q[0];},0))/2;
}
export function poisson2D(width,height,r,seed,maxPoints=10000,k=30) {
  if(![width,height,r,maxPoints,k].every(Number.isFinite)||width<=0||height<=0||r<=0||!Number.isInteger(maxPoints)||maxPoints<1||maxPoints>100000||!Number.isInteger(k)||k<1||k>100)throw Error('sampling');
  const random=rng(seed),cell=r/Math.SQRT2,grid=new Map(),points=[],active=[];
  const key=(x,y)=>x+','+y;
  const insert=p=>{const i=points.length;points.push(p);active.push(i);grid.set(key(Math.floor(p[0]/cell),Math.floor(p[1]/cell)),i);};
  insert([random()*width,random()*height]);
  while(active.length&&points.length<maxPoints){
    const a=Math.floor(random()*active.length),p=points[active[a]];let accepted=false;
    for(let i=0;i<k;i++){
      const theta=2*Math.PI*random(),d=r*Math.sqrt(1+3*random());
      const q=[p[0]+d*Math.cos(theta),p[1]+d*Math.sin(theta)];
      if(q[0]<0||q[0]>=width||q[1]<0||q[1]>=height)continue;
      const cx=Math.floor(q[0]/cell),cy=Math.floor(q[1]/cell);let ok=true;
      for(let x=cx-2;x<=cx+2&&ok;x++)for(let y=cy-2;y<=cy+2&&ok;y++){
        const j=grid.get(key(x,y));if(j!==undefined&&Math.hypot(q[0]-points[j][0],q[1]-points[j][1])<r)ok=false;
      }
      if(ok){insert(q);accepted=true;break;}
    }
    if(!accepted){active[a]=active.at(-1);active.pop();}
  }
  return points;
}
export function projectedError(e,z,h,fov){
  if(![e,z,h,fov].every(Number.isFinite)||e<0||z<=0||h<=0||fov<=0||fov>=Math.PI)throw Error('projection');
  return e*h/(2*z*Math.tan(fov/2));
}
