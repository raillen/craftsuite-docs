const el=id=>document.getElementById(id);
const status=el('status');
const linear=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
const rgb=hex=>[1,3,5].map(i=>linear(parseInt(hex.slice(i,i+2),16)/255));
async function load(url,json=false){const r=await fetch(url);if(!r.ok)throw Error(url+' HTTP '+r.status);return json?r.json():r.text();}
try{
  const [presets,vs,fs]=await Promise.all([load('presets.json',true),load('../shaders/fullscreen.vert'),load('../shaders/material.frag')]);
  const gl=el('preview').getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
  if(!gl)throw Error('WebGL2 indisponível; consulte os mapas de referência e o código.');
  function compile(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
  const program=gl.createProgram();const v=compile(gl.VERTEX_SHADER,vs),f=compile(gl.FRAGMENT_SHADER,fs);
  gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.deleteShader(v);gl.deleteShader(f);gl.useProgram(program);
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  for(const p of presets){const o=document.createElement('option');o.value=p.id;o.textContent=p.label;el('material').append(o);}
  const loc=n=>gl.getUniformLocation(program,n);
  const draw=()=>{const p=presets.find(q=>q.id===el('material').value);const channel=Number(el('channel').value);const seed=Number(el('seed').value)>>>0;
    gl.uniform1ui(loc('uSeed'),seed);gl.uniform1i(loc('uFamily'),p.family);gl.uniform1i(loc('uChannel'),channel);gl.uniform1i(loc('uCells'),p.cells);gl.uniform3fv(loc('uA'),rgb(p.paletteSRGB[0]));gl.uniform3fv(loc('uB'),rgb(p.paletteSRGB[1]));gl.uniform1f(loc('uRoughness'),p.roughness);gl.uniform1f(loc('uMetallic'),p.metallic);gl.uniform1f(loc('uHeight'),p.heightMeters);gl.uniform1f(loc('uSize'),.25);gl.viewport(0,0,512,512);gl.drawArrays(gl.TRIANGLES,0,3);
    const err=gl.getError();if(err!==gl.NO_ERROR)throw Error('WebGL error '+err);
    status.textContent=p.id+' · seed '+seed+' · campo '+p.family+' · canal '+channel+' · mapa 512×512';status.dataset.ready='true';
  };
  for(const id of ['material','channel','seed'])el(id).addEventListener('input',()=>{try{draw()}catch(e){status.textContent=String(e);status.dataset.ready='false';}});
  el('preview').addEventListener('webglcontextlost',e=>{e.preventDefault();status.textContent='Contexto perdido; recarregue a página.';status.dataset.ready='false';});
  draw();
}catch(e){status.textContent=String(e);status.dataset.ready='false';}
