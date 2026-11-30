# Enciclopédia — água procedural e ondas Gerstner

30/11/2026 · v0.3 · [Água e ambientes](water.md). Referência principal: [GPU Gems, Effective Water Simulation from Physical Models](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-1-effective-water-simulation-physical-models). A implementação abaixo é original, didática e não foi compilada nesta edição.

## WATER-101 — superfície e derivadas

Para x,z horizontais, y vertical, direção unitária D=(dx,dz), comprimento λ, amplitude A, número de onda k=2π/λ, frequência ω≈sqrt(gk) em águas profundas, fase θ=k·dot(D,xz)−ωt+φ. Deslocamento horizontal Q A D cos θ e vertical A sin θ. Q controla steepness. Para várias ondas, impor soma(|Q A k|)<1 como condição conservadora contra inversão do mapeamento horizontal. Águas rasas exigem relação de dispersão diferente.

```glsl
struct Wave { vec2 dir; float A; float k; float omega; float Q; float phase; };
void accumulateWave(Wave w, vec2 xz, float t,
                    inout vec3 disp, inout vec3 dx, inout vec3 dz) {
    vec2 d=normalize(w.dir);
    float theta=w.k*dot(d,xz)-w.omega*t+w.phase;
    float s=sin(theta), c=cos(theta);
    disp+=vec3(w.Q*w.A*d.x*c,w.A*s,w.Q*w.A*d.y*c);
    vec3 dTheta=vec3(-w.Q*w.A*d.x*s,w.A*c,-w.Q*w.A*d.y*s);
    dx+=dTheta*w.k*d.x;
    dz+=dTheta*w.k*d.y;
}
```

Inicializar disp=(0,0,0), dx=(1,0,0), dz=(0,0,1); acumular ondas avaliadas na posição original, não no deslocamento da onda anterior. Normal apontando para cima: normalize(cross(dz,dx)). Rejeitar dir zero, A negativo se não previsto, λ não positivo, NaN e steepness excessiva. Malha precisa resolver menor comprimento de onda: iniciar com ≥8 segmentos por λ como hipótese, medir. Ondas menores vão para normal de detalhe.

## WATER-102 — materiais e espuma

Fresnel Schlick aproximado: F=F0+(1−F0)(1−clamp(dot(N,V),0,1))^5; água-ar tem F0≈0,02. Reflexo depende do ambiente; transmissão/absorção requer caminho óptico aproximado, não apenas cor fixa. Beer–Lambert: T=exp(−σ·d), σ por canal em unidade inversa do comprimento. Profundidade de cena precisa ser linearizada; evitar artefatos de refração em bordas e objetos à frente.

Espuma: combinar redução do determinante do Jacobiano horizontal (cristas comprimidas), proximidade de costa, ruído temporal e máscara de profundidade. Usar smoothstep com limiares calibrados. Não prometer simulação física de espuma com máscara. Água estilizada: paleta limitada, contornos de ondas e espuma de alta legibilidade.

## WATER-103 — aplicações e alternativas

| Cenário | Técnica | Referência |
|---|---|---|
| Fonte e piscina | heightfield/ondas interativas | [WebGL Water](https://github.com/evanw/webgl-water) |
| Lago e rio | Gerstner + campo de fluxo | [water-shader](https://github.com/tuxalin/water-shader) |
| Oceano realista | espectro + FFT | [fft-ocean](https://github.com/jbouny/fft-ocean) |
| Efeitos 2D | advecção, pressão e difusão aproximadas | [WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) |

## Exportação e testes

GLB não contém execução GLSL arbitrária. Exportar snapshot estático com normals e material compatível ou receita para runtime separado. Manter fase temporal e seed reproduzíveis. Testes: superfície plana A=0; onda única e derivadas por diferença finita; soma com steepness limitado; ausência de NaN em bordas; estabilidade temporal; costura espacial quando exigida; custo CPU/GPU; fallback de material. Água é expansão transversal, não recurso confirmado dos quatro produtos.
