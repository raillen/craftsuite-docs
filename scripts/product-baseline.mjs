import {spawnSync} from 'node:child_process';
import {writeFileSync,existsSync} from 'node:fs';
const results=[];
for(const [project,commit] of [['polycraft','ffbc7a37f2d421464de44cc5b16eb3f678d26e4b'],['flora-gen','d3fbaed9d783c56a48e49c01baf1c0f5cd658b54']]){
 const cwd='baseline/'+project,record={project,commit,status:'blocked',steps:[]};
 if(!existsSync(cwd+'/package-lock.json')){record.reason='checkout/lock unavailable';results.push(record);continue;}
 function run(args){const s=spawnSync('npm',args,{cwd,encoding:'utf8',timeout:180000,maxBuffer:32*1024*1024,env:{PATH:process.env.PATH,HOME:process.env.HOME,CI:'true'}});const stdout=s.stdout||'';record.steps.push({command:'npm '+args.join(' '),exit:s.status,signal:s.signal||null});return {ok:s.status===0,stdout};}
 const install=run(['ci']);if(!install.ok){record.reason='npm ci failed';results.push(record);continue;}
 const test=run(['test']);const counts={};for(const k of ['tests','pass','fail','skipped']){const m=[...test.stdout.matchAll(new RegExp('^# '+k+' (\\d+)','gm'))].at(-1);if(m)counts[k]=Number(m[1]);}record.tests=counts;
 const build=run(['run','build']);record.status=test.ok&&build.ok?'passed':'failed';
 if(project==='polycraft'&&record.status==='passed'){
   const perf=run(['run','--silent','measure:performance']);
   if(perf.ok){try{const j=JSON.parse(perf.stdout);record.performance={node:j.node,reports:j.reports.map(r=>({preset:r.preset,iterations:r.iterations,triangles:r.triangles,parts:r.parts,valid:r.valid,durationMs:r.durationMs}))};}catch{record.performance={status:'unparsed'};}}
   else record.performance={status:'failed'};
 }
 results.push(record);
}
writeFileSync('dist/assets/product-baseline.json',JSON.stringify({scope:'pinned product checkout, no writes to source repositories',node:process.version,results},null,2)+'\n');
console.log(JSON.stringify(results,null,2));
