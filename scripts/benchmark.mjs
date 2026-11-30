import {performance} from 'node:perf_hooks';
import {tileNoise,poisson2D,gerstner,seed32} from '../research/assets/reference.mjs';
const percentile=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*p)-1];
const cases=[
  ['noise-128x128',()=>{let sum=0;for(let y=0;y<128;y++)for(let x=0;x<128;x++)sum+=tileNoise(x/128,y/128,8,42);return sum;}],
  ['poisson-2d',()=>poisson2D(1,1,.035,42,1500).length],
  ['gerstner-4096',()=>{let sum=0;const w=[{dx:1,dz:.5,A:.1,k:2,omega:1,Q:.5,phase:0}];for(let i=0;i<4096;i++)sum+=gerstner(i/100,0,1,w).p[1];return sum;}]
];
const results=cases.map(([id,fn])=>{for(let i=0;i<3;i++)fn();let times=[],value;for(let i=0;i<10;i++){const start=performance.now();value=fn();times.push(performance.now()-start);}return {id,warmups:3,repeats:10,p50Ms:percentile(times,.5),p95Ms:percentile(times,.95),checksum:value,samplesMs:times};});
console.log(JSON.stringify({scope:'documentation reference CPU only; not product benchmark',node:process.version,platform:process.platform,arch:process.arch,commit:process.env.GITHUB_SHA??null,seed:42,results},null,2));
