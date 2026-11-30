#version 300 es
precision highp float;
precision highp int;
in vec2 vUV;
out vec4 outColor;
uniform uint uSeed;
uniform int uCells;
uint hash32(uint x){x^=x>>16u;x*=0x7feb352du;x^=x>>15u;x*=0x846ca68bu;return x^(x>>16u);}
float lattice(ivec2 p,int period){
  ivec2 q=ivec2(mod(vec2(p),float(period)));
  return float(hash32(uint(q.x)^hash32(uint(q.y)^uSeed))>>8u)/16777216.0;
}
float noise(vec2 p,int period){
  ivec2 i=ivec2(floor(p));vec2 f=fract(p);
  vec2 u=f*f*f*(f*(f*6.0-15.0)+10.0);
  return mix(mix(lattice(i,period),lattice(i+ivec2(1,0),period),u.x),
             mix(lattice(i+ivec2(0,1),period),lattice(i+ivec2(1,1),period),u.x),u.y);
}
void main(){int cells=clamp(uCells,1,128);float n=noise(vUV*float(cells),cells);outColor=vec4(vec3(n),1.0);}
