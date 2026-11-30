// Original static-mesh reference kernel. No dependencies or product code.
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a);if(!Number.isFinite(l)||l<1e-12)throw Error('degenerate vector');return mul(a,1/l);};
const validVec=(p,n)=>Array.isArray(p)&&p.length===n&&p.every(Number.isFinite);
export function inspectMesh(m){
  const p=m.positions,i=m.indices;const errors=[];
  if(!Array.isArray(p)||!Array.isArray(i)||p.length%3||i.length%3||p.length<9||i.length<3)return {valid:false,errors:['shape']};
  if(!p.every(Number.isFinite)||!i.every(x=>Number.isInteger(x)&&x>=0&&x<p.length/3))return {valid:false,errors:['buffer']};
  const bounds={min:[Infinity,Infinity,Infinity],max:[-Infinity,-Infinity,-Infinity]};
  for(let j=0;j<p.length;j++){const k=j%3;bounds.min[k]=Math.min(bounds.min[k],p[j]);bounds.max[k]=Math.max(bounds.max[k],p[j]);}
  const edge=new Map();let degenerate=0,volume=0;
  const at=j=>p.slice(j*3,j*3+3);
  for(let j=0;j<i.length;j+=3){const ids=i.slice(j,j+3),[a,b,c]=ids.map(at);if(Math.hypot(...cross(sub(b,a),sub(c,a)))<=1e-12)degenerate++;
    volume+=dot(a,cross(b,c))/6;
    for(let k=0;k<3;k++){const x=ids[k],y=ids[(k+1)%3],key=x<y?x+','+y:y+','+x;const e=edge.get(key)||[0,0];e[0]++;e[1]+=x<y?1:-1;edge.set(key,e);}
  }
  const boundary=[...edge.values()].filter(e=>e[0]===1).length,nonManifold=[...edge.values()].filter(e=>e[0]>2).length,
    orientationErrors=[...edge.values()].filter(e=>e[0]===2&&e[1]!==0).length;
  if(degenerate)errors.push('degenerate');if(nonManifold)errors.push('non-manifold edge');if(orientationErrors)errors.push('edge winding');
  return {valid:errors.length===0,errors,vertices:p.length/3,triangles:i.length/3,bounds,boundary,nonManifold,orientationErrors,signedVolume:volume};
}
export function normals(m){
  const n=Array(m.positions.length).fill(0),p=m.positions,i=m.indices;
  for(let j=0;j<i.length;j+=3){const [a,b,c]=i.slice(j,j+3),v=id=>p.slice(id*3,id*3+3),q=cross(sub(v(b),v(a)),sub(v(c),v(a)));
    for(const id of [a,b,c])for(let k=0;k<3;k++)n[id*3+k]+=q[k];}
  for(let j=0;j<n.length;j+=3)n.splice(j,3,...norm(n.slice(j,j+3)));return n;
}
export function box(w,h,d,center=[0,h/2,0]){
  if(![w,h,d].every(x=>Number.isFinite(x)&&x>0)||!validVec(center,3))throw Error('box');
  const p=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(v=>add(v.map((x,k)=>x*[w,h,d][k]/2),center)).flat();
  return {positions:p,indices:[0,2,1,0,3,2,4,5,6,4,6,7,0,4,7,0,7,3,1,2,6,1,6,5,0,1,5,0,5,4,3,7,6,3,6,2]};
}
// Frames via minimal rotation, reject near reversal; open sweep only, circular sections.
export function sweep(points,radii,sides=12,cap=true){
  if(!Array.isArray(points)||points.length<2||points.length>4096||!points.every(p=>validVec(p,3))||radii.length!==points.length||!radii.every(r=>Number.isFinite(r)&&r>0)||!Number.isInteger(sides)||sides<3||sides>128)throw Error('sweep');
  const seg=points.slice(1).map((p,i)=>norm(sub(p,points[i])));
  const ts=points.map((_,i)=>i===0?seg[0]:i===points.length-1?seg.at(-1):norm(add(seg[i-1],seg[i])));
  let n=norm(cross(ts[0],Math.abs(ts[0][1])<.9?[0,1,0]:[1,0,0]));
  const positions=[],indices=[];
  for(let i=0;i<points.length;i++){
    const t=ts[i];
    if(i){const a=ts[i-1],v=cross(a,t),c=dot(a,t);if(c<-.9999)throw Error('reversal');
      n=add(add(n,cross(v,n)),mul(cross(v,cross(v,n)),1/(1+c)));n=norm(sub(n,mul(t,dot(n,t))));}
    const b=cross(t,n);
    for(let j=0;j<sides;j++){const a=2*Math.PI*j/sides;positions.push(...add(points[i],mul(add(mul(n,Math.cos(a)),mul(b,Math.sin(a))),radii[i])));}
  }
  for(let i=0;i<points.length-1;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides,c=a+sides,d=b+sides;indices.push(a,b,c,b,d,c);}
  if(cap){const first=positions.length/3;positions.push(...points[0],...points.at(-1));const last=(points.length-1)*sides;for(let j=0;j<sides;j++){const k=(j+1)%sides;indices.push(first,k,j,first+1,last+j,last+k);}}
  return {positions,indices};
}
export function lathe(profile,sides=24){
  if(!Array.isArray(profile)||profile.length<2||profile.length>4096||!profile.every(p=>validVec(p,2)&&p[0]>0)||!Number.isInteger(sides)||sides<3||sides>128)throw Error('lathe');
  for(let i=1;i<profile.length;i++)if(profile[i][1]<=profile[i-1][1])throw Error('ascending profile only');
  const positions=[],indices=[];
  for(const [r,y] of profile)for(let j=0;j<sides;j++){const a=2*Math.PI*j/sides;positions.push(r*Math.cos(a),y,r*Math.sin(a));}
  for(let i=0;i<profile.length-1;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides,c=a+sides,d=b+sides;indices.push(a,c,b,b,c,d);}
  const first=positions.length/3,last=(profile.length-1)*sides;positions.push(0,profile[0][1],0,0,profile.at(-1)[1],0);
  for(let j=0;j<sides;j++){const k=(j+1)%sides;indices.push(first,j,k,first+1,last+k,last+j);}
  return {positions,indices};
}
export function merge(meshes){
  const positions=[],indices=[];for(const m of meshes){const off=positions.length/3;for(const x of m.positions)positions.push(x);for(const x of m.indices)indices.push(x+off);}return {positions,indices};
}
// 4 visual fixtures, intentionally not generators: closed components may intersect.
export function fixtures(){
  const chair=merge([box(.48,.07,.46,[0,.48,0]),box(.48,.35,.065,[0,.71,-.2]),...[-.18,.18].flatMap(x=>[-.17,.17].map(z=>box(.055,.46,.055,[x,.23,z])))]);
  const barrel=lathe([[.25,0],[.31,.12],[.34,.36],[.31,.60],[.25,.72]],24);
  const house=merge([box(2,1.5,1.6),{positions:[-1,1.5,-.8,1,1.5,-.8,0,2.2,-.8,-1,1.5,.8,1,1.5,.8,0,2.2,.8],indices:[0,2,1,3,4,5,0,1,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,4]}]);
  const tree=merge([sweep([[0,0,0],[0,1,0],[.12,2,0]],[.16,.11,.045],10),...[-1,1].map(sign=>sweep([[0,.9,0],[sign*.38,1.48,.12],[sign*.75,1.82,.16]],[.085,.055,.016],8)),sweep([[.09,1.55,0],[.35,2.0,-.32],[.5,2.3,-.5]],[.065,.04,.012],8)]);
  const hair=merge(Array.from({length:7},(_,i)=>{const x=(i-3)*.12;return sweep([[x,.85,0],[x*.92,.99,.18],[x*.8,.72,.36],[x*.72,.45,.39]],[.065,.09,.06,.015],8);}));
  return {chair,barrel,house,tree,hair};
}
