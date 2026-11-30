import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fixtures,inspectMesh} from '../research/assets/mesh.mjs';
import {encodeGLB,decodeReferenceGLB} from '../research/assets/glb.mjs';
const out=resolve(process.argv[2]||'dist/assets/fixtures');mkdirSync(out,{recursive:true});
const items=fixtures(),records=[];
function projection(m,axis){
 const project=p=>axis==='front'?[p[0],p[1],p[2]]:axis==='side'?[p[2],p[1],-p[0]]:[.82*p[0]-.57*p[2],.35*p[0]+.87*p[1]+.5*p[2],.5*p[0]-.5*p[1]+.75*p[2]];
 const p=Array.from({length:m.positions.length/3},(_,i)=>project(m.positions.slice(i*3,i*3+3)));
 const bounds=[Math.min(...p.map(x=>x[0])),Math.min(...p.map(x=>x[1])),Math.max(...p.map(x=>x[0])),Math.max(...p.map(x=>x[1]))];const scale=150/Math.max(bounds[2]-bounds[0],bounds[3]-bounds[1],.001);
 const xy=q=>[100+(q[0]-(bounds[0]+bounds[2])/2)*scale,105-(q[1]-(bounds[1]+bounds[3])/2)*scale];
 const faces=[];for(let i=0;i<m.indices.length;i+=3){const q=m.indices.slice(i,i+3).map(j=>p[j]);faces.push({q,z:q.reduce((s,v)=>s+v[2],0)/3});}
 faces.sort((a,b)=>a.z-b.z);return faces.map(({q})=>`<polygon points="${q.map(v=>xy(v).map(x=>x.toFixed(2)).join(',')).join(' ')}" fill="#c6d5dd" stroke="#526f83" stroke-width=".65"/>`).join('');
}
for(const [id,m] of Object.entries(items)){
 const b=encodeGLB(m);writeFileSync(resolve(out,id+'.glb'),b);const r=decodeReferenceGLB(b),stats=inspectMesh(m);const error=Math.max(...r.positions.map((v,i)=>Math.abs(v-m.positions[i])));
 records.push({id,...stats,bytes:b.length,roundTripMaxPositionError:error,scope:'synthetic documentation fixture'});
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 235" role="img" aria-label="${id}: projeções calculadas da malha de referência"><title>${id}: vistas da malha sintética</title><rect width="600" height="235" fill="#fff"/><g font-family="system-ui,sans-serif" font-size="13" fill="#24374a">${['front','side','iso'].map((a,i)=>`<g transform="translate(${200*i} 0)">${projection(m,a)}<text x="100" y="207" text-anchor="middle">${['Frente','Lateral','Oblíqua'][i]}</text></g>`).join('')}<text x="590" y="229" text-anchor="end" font-size="10">Fixture sintética · não é render de produto</text></g></svg>`;
 writeFileSync(resolve(out,id+'.svg'),svg);
}
writeFileSync(resolve(out,'manifest.json'),JSON.stringify({scope:'synthetic fixtures; no product meshes',records},null,2)+'\n');
console.log(JSON.stringify(records,null,2));
