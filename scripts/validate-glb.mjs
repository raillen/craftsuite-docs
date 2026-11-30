import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const validator=require(resolve('.validation/node_modules/gltf-validator'));
const {GLTFLoader}=await import(pathToFileURL(resolve('.validation/node_modules/three/examples/jsm/loaders/GLTFLoader.js')));
const {Box3,Vector3}=await import(pathToFileURL(resolve('.validation/node_modules/three/build/three.module.js')));
const dir=resolve('dist/assets/fixtures'),manifest=JSON.parse(readFileSync(resolve(dir,'manifest.json'),'utf8')),records=[];
for(const file of readdirSync(dir).filter(x=>x.endsWith('.glb')).sort()){
 const b=readFileSync(resolve(dir,file)),report=await validator.validateBytes(new Uint8Array(b),{uri:file,maxIssues:100});
 const id=file.slice(0,-4),expected=manifest.records.find(x=>x.id===id);
 writeFileSync(resolve(dir,id+'.validator.json'),JSON.stringify(report,null,2)+'\n');
 if(report.issues.numErrors)throw Error(file+' Khronos errors: '+report.issues.numErrors);
 const gltf=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 gltf.scene.updateMatrixWorld(true);
 let triangles=0,vertices=0;gltf.scene.traverse(o=>{if(o.isMesh){const g=o.geometry;triangles+=(g.index?.count??g.attributes.position.count)/3;vertices+=g.attributes.position.count;}});
 const bounds=new Box3().setFromObject(gltf.scene),min=bounds.min.toArray(),max=bounds.max.toArray();
 const error=Math.max(...min.map((v,i)=>Math.abs(v-expected.bounds.min[i])),...max.map((v,i)=>Math.abs(v-expected.bounds.max[i])));
 if(triangles!==expected.triangles||vertices!==expected.vertices||error>1e-6)throw Error(file+' loader mismatch');
 records.push({id,validatorErrors:report.issues.numErrors,validatorWarnings:report.issues.numWarnings,triangles,vertices,bounds:{min,max},boundsMaxError:error,report:id+'.validator.json'});
}
writeFileSync(resolve(dir,'validation.json'),JSON.stringify({status:'passed',scope:'synthetic static GLB fixtures only',validator:validator.version(),three:'0.180.0',records},null,2)+'\n');
console.log(JSON.stringify(records,null,2));
