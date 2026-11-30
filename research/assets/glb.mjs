// Minimal GLB 2.0 static mesh serializer + narrowly scoped reference reader.
import {inspectMesh,normals} from './mesh.mjs';
export function encodeGLB(m){
  const stats=inspectMesh(m);if(!stats.valid)throw Error(stats.errors.join(','));
  const p=Float32Array.from(m.positions),n=Float32Array.from(normals(m)),i=Uint32Array.from(m.indices);
  const bin=Buffer.alloc(p.byteLength+n.byteLength+i.byteLength);
  for(let j=0;j<p.length;j++)bin.writeFloatLE(p[j],j*4);
  for(let j=0;j<n.length;j++)bin.writeFloatLE(n[j],p.byteLength+j*4);
  for(let j=0;j<i.length;j++)bin.writeUInt32LE(i[j],p.byteLength+n.byteLength+j*4);
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];p.forEach((v,j)=>{min[j%3]=Math.min(min[j%3],v);max[j%3]=Math.max(max[j%3],v);});
  const doc={asset:{version:'2.0',generator:'CraftSuite Docs reference'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material:0}]}],materials:[{pbrMetallicRoughness:{baseColorFactor:[.56,.65,.72,1],metallicFactor:0,roughnessFactor:.72}}],buffers:[{byteLength:bin.length}],bufferViews:[{buffer:0,byteOffset:0,byteLength:p.byteLength,target:34962},{buffer:0,byteOffset:p.byteLength,byteLength:n.byteLength,target:34962},{buffer:0,byteOffset:p.byteLength+n.byteLength,byteLength:i.byteLength,target:34963}],accessors:[{bufferView:0,componentType:5126,count:p.length/3,type:'VEC3',min,max},{bufferView:1,componentType:5126,count:n.length/3,type:'VEC3'},{bufferView:2,componentType:5125,count:i.length,type:'SCALAR'}]};
  const raw=Buffer.from(JSON.stringify(doc)),json=Buffer.alloc(Math.ceil(raw.length/4)*4,0x20);raw.copy(json);
  const out=Buffer.alloc(12+8+json.length+8+bin.length);out.writeUInt32LE(0x46546c67,0);out.writeUInt32LE(2,4);out.writeUInt32LE(out.length,8);out.writeUInt32LE(json.length,12);out.writeUInt32LE(0x4e4f534a,16);json.copy(out,20);const offset=20+json.length;out.writeUInt32LE(bin.length,offset);out.writeUInt32LE(0x004e4942,offset+4);bin.copy(out,offset+8);return out;
}
export function decodeReferenceGLB(b){
  if(b.length<28||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('GLB header');
  const j=b.readUInt32LE(12),off=20+j;if(j%4||off+8>b.length||b.readUInt32LE(16)!==0x4e4f534a||b.readUInt32LE(off+4)!==0x004e4942||off+8+b.readUInt32LE(off)!==b.length)throw Error('GLB chunks');
  const d=JSON.parse(b.subarray(20,off).toString('utf8'));if(d.asset.version!=='2.0')throw Error('version');
  const bin=off+8,read=(id,size,componentType,type,fn)=>{const a=d.accessors[id],v=d.bufferViews[a.bufferView],start=bin+(v.byteOffset||0)+(a.byteOffset||0);
    if(a.componentType!==componentType||a.type!==type||start<bin||start+a.count*size*4>b.length)throw Error('reference accessor');
    return Array.from({length:a.count*size},(_,k)=>b[fn](start+k*4));};
  return {positions:read(0,3,5126,'VEC3','readFloatLE'),normals:read(1,3,5126,'VEC3','readFloatLE'),indices:read(2,1,5125,'SCALAR','readUInt32LE')};
}
