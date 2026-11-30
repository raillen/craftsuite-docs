#version 300 es
precision highp float;
precision highp int;
in vec2 vUV;
out vec4 outColor;
uniform uint uSeed;
uniform int uFamily, uChannel, uCells;
uniform vec3 uA, uB;
uniform float uRoughness, uMetallic, uHeight, uSize;
uint hash32(uint x){x^=x>>16u;x*=0x7feb352du;x^=x>>15u;x*=0x846ca68bu;return x^(x>>16u);}
float h(ivec2 p,int period){
  ivec2 q=ivec2(mod(vec2(p),float(period)));
  return float(hash32(uint(q.x)^hash32(uint(q.y)^uSeed))>>8u)/16777216.0;
}
float noise(vec2 uv,int period){
  vec2 p=uv*float(period);ivec2 i=ivec2(floor(p));vec2 f=fract(p),t=f*f*f*(f*(6.0*f-15.0)+10.0);
  return mix(mix(h(i,period),h(i+ivec2(1,0),period),t.x),
             mix(h(i+ivec2(0,1),period),h(i+ivec2(1,1),period),t.x),t.y);
}
float fbm(vec2 p,int c){return .57*noise(p,c)+.29*noise(p,2*c)+.14*noise(p,4*c);}
const float TAU=6.28318530718;
float field(vec2 uv){
  int c=clamp(uCells,2,64);float f=float(c);
  float n=fbm(uv,c),w=fbm(uv+vec2(.23,.37),c);
  if(uFamily==0)return .5+.32*sin(TAU*(uv.x*f+.2*w))+.18*(2.0*noise(uv*vec2(4.,1.),c)-1.);
  if(uFamily==1)return n;
  if(uFamily==2)return 1.-smoothstep(.04,.42,abs(sin(TAU*(uv.x*f+.7*w))));
  if(uFamily==3){vec2 p=uv*vec2(f,2.*f);p.x+=.5*mod(floor(p.y),2.);vec2 q=fract(p);return smoothstep(.035,.08,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));}
  if(uFamily==4)return .65*noise(uv*vec2(8.,1.),c)+.35*n;
  if(uFamily==5)return smoothstep(.42,.62,n);
  if(uFamily==6){vec2 p=uv*f;vec2 q=sin(TAU*p)*.5+.5;float over=mod(floor(p.x)+floor(p.y),2.);return mix(q.x,q.y,over)*.8+.2*n;}
  if(uFamily==7)return .4+.2*n;
  if(uFamily==8)return .5+.36*sin(TAU*(uv.x*f+.17*w))+.14*(2.*n-1.);
  if(uFamily==9){vec2 p=fract(uv);float mid=1.-smoothstep(.01,.045,abs(p.x-.5));float vein=1.-smoothstep(.03,.13,abs(sin(TAU*(p.y*f*.5-abs(p.x-.5)*f*.8))));return clamp(.27*n+.5*mid+.23*vein,0.,1.);}
  if(uFamily==10)return .45+.1*n;
  return .5+.25*sin(TAU*(uv.x*f+uv.y))+.16*sin(TAU*(uv.y*f-uv.x));
}
vec3 srgb(vec3 x){x=clamp(x,0.,1.);return mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(vec3(.0031308),x));}
void main(){
  float f=clamp(field(vUV),0.,1.);
  vec3 base=mix(uA,uB,f);
  float rough=clamp(uRoughness+(f-.5)*.16,.04,1.);
  float metal=uMetallic;
  if(uFamily==5)metal=mix(uMetallic,1.-uMetallic,f);
  float eps=1./512.;
  vec2 grad=vec2(field(vUV+vec2(eps,0.))-field(vUV-vec2(eps,0.)),field(vUV+vec2(0.,eps))-field(vUV-vec2(0.,eps)))*uHeight/(2.*eps*max(uSize,.0001));
  vec3 normal=normalize(vec3(-grad,1.));
  float ao=clamp(.75+.25*f,0.,1.); // illustrative cavity proxy, not geometric AO
  vec3 result=uChannel==0?srgb(base):uChannel==1?vec3(f):uChannel==2?normal*.5+.5:uChannel==3?vec3(ao,rough,metal):uChannel==4?vec3(rough):vec3(metal);
  outColor=vec4(result,1.);
}
