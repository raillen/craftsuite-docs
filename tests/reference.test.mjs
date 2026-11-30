import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed32,rng,tileNoise,gerstner,superellipse,polygonArea,poisson2D,projectedError} from '../research/assets/reference.mjs';
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} != ${b}`);
test('seed and rng reproducible, stream separation',()=>{
  assert.equal(seed32(['a','bc']),seed32(['a','bc']));
  assert.notEqual(seed32(['a','bc']),seed32(['ab','c']));
  const a=rng(42),b=rng(42);
  for(let i=0;i<100;i++){const n=a();assert.ok(n>=0&&n<1);assert.equal(n,b());}
  assert.equal(rng(0)(),0.26642920868471265);
});
test('periodic noise wraps negative and positive coordinates',()=>{
  for(const u of [-.7,0,.123,.7,1])for(const v of [-.3,.1,.77]){
    const a=tileNoise(u,v,8,123);near(a,tileNoise(u+1,v,8,123));near(a,tileNoise(u,v-1,8,123));assert.ok(a>=0&&a<1);
  }
  assert.throws(()=>tileNoise(0,0,0,1));
});
test('superellipse converges to ellipse area and has finite points',()=>{
  const points=superellipse(2,1,2,1024);near(polygonArea(points),2*Math.PI,0.0001);
  assert.ok(superellipse(2,1,8,64).flat().every(Number.isFinite));assert.throws(()=>superellipse(0,1,2,64));
});
test('Poisson seeded samples in domain and respect spacing',()=>{
  const a=poisson2D(1,1,.07,123,400),b=poisson2D(1,1,.07,123,400);
  assert.deepEqual(a,b);assert.ok(a.length>20&&a.length<=400);
  for(let i=0;i<a.length;i++){assert.ok(a[i].every(x=>x>=0&&x<1));for(let j=0;j<i;j++)assert.ok(Math.hypot(a[i][0]-a[j][0],a[i][1]-a[j][1])>=.07-1e-12);}
});
test('Gerstner analytic derivatives match finite differences',()=>{
  const waves=[{dx:1,dz:.3,A:.2,k:2,omega:1,Q:.5,phase:.7}];
  const a=gerstner(.5,.8,1,waves),e=1e-5;
  const px=gerstner(.5+e,.8,1,waves).p,mx=gerstner(.5-e,.8,1,waves).p;
  const pz=gerstner(.5,.8+e,1,waves).p,mz=gerstner(.5,.8-e,1,waves).p;
  for(let i=0;i<3;i++){near(a.dx[i],(px[i]-mx[i])/(2*e),1e-8);near(a.dz[i],(pz[i]-mz[i])/(2*e),1e-8);}
  near(Math.hypot(...a.normal),1);assert.ok(a.normal[1]>0);
  assert.deepEqual(gerstner(1,2,0,[]).normal,[0,1,0]);
  assert.throws(()=>gerstner(0,0,0,[{...waves[0],Q:100}]));
});
test('screen error halves when depth doubles',()=>{
  const a=projectedError(.01,5,1080,Math.PI/3);near(a/2,projectedError(.01,10,1080,Math.PI/3));
  assert.throws(()=>projectedError(1,0,1080,1));
});
