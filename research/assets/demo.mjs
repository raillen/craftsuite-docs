import {tileNoise,poisson2D,superellipse,polygonArea,gerstner} from './reference.mjs';
const el=id=>document.getElementById(id), canvas=el('plot'), ctx=canvas.getContext('2d');
const W=canvas.width,H=canvas.height;
function draw(){
  const seed=Number(el('seed').value)>>>0,d=Number(el('detail').value),mode=el('kind').value;
  ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#245f8a';ctx.lineWidth=2;
  if(mode==='noise'){
    const n=140,m=90,dx=W/n,dy=H/m;
    for(let y=0;y<m;y++)for(let x=0;x<n;x++){let v=tileNoise(x/n,y/m,d,seed);ctx.fillStyle=`rgb(${Math.round(45+v*180)},${Math.round(65+v*155)},${Math.round(78+v*145)})`;ctx.fillRect(x*dx,y*dy,dx,dy);}
    el('result').textContent='Value noise periódico; '+d+' células por eixo. Bordas matematicamente repetíveis.';
  }else if(mode==='poisson'){
    const r=.12/d*2,pts=poisson2D(W/H,1,r,seed,2000);ctx.fillStyle='#245f8a';
    for(const p of pts){ctx.beginPath();ctx.arc(p[0]*H,p[1]*H,2.4,0,Math.PI*2);ctx.fill();}
    el('result').textContent=pts.length+' pontos; distância mínima '+r.toFixed(3)+' em unidades do domínio.';
  }else if(mode==='profile'){
    const p=superellipse(1,.65,d,96);ctx.beginPath();p.forEach(([x,y],i)=>{const a=W/2+x*135,b=H/2-y*135;i?ctx.lineTo(a,b):ctx.moveTo(a,b)});ctx.closePath();ctx.fillStyle='#d5e6f4';ctx.fill();ctx.stroke();
    el('result').textContent='Expoente '+d+'; 96 amostras; área aproximada '+polygonArea(p).toFixed(3)+' u².';
  }else{
    const w=[{dx:1,dz:0,A:.18,k:d,omega:1,Q:.35,phase:(seed%100)/100*6.28}];
    ctx.beginPath();for(let i=0;i<=300;i++){const p=gerstner(i/300*5,0,0,w).p;const x=35+p[0]*98,y=H/2-p[1]*300;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
    el('result').textContent='Perfil Gerstner estático; k='+d+'; steepness='+(.35*.18*d).toFixed(3)+' (<1).';
  }
}
for(const id of ['kind','seed','detail'])el(id).addEventListener('input',draw);
draw();
