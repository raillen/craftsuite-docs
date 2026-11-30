# Enciclopédia — funções GLSL para texturas e materiais

30/11/2026 · v0.3 · [Materiais](materials.md) · [Baking](baking-lab.md). Exemplos GLSL ES 3.00 para inclusão em shader; não são programas completos e não foram compilados nesta edição.

## GLSL-101 — value noise periódico

Value noise interpola valores de uma grade; não é Perlin nem simplex. Para um período inteiro positivo, envolver coordenadas dos quatro cantos antes de aplicar hash. Usar highp em fragmento WebGL2. Hash baseado em uint torna a intenção determinística, mas paridade de pixel entre GPUs ainda exige teste.

```glsl
uint hash32(uint x) {
    x ^= x >> 16u; x *= 0x7feb352du;
    x ^= x >> 15u; x *= 0x846ca68bu;
    return x ^ (x >> 16u);
}
float lattice(ivec2 q, uint seed) {
    uint h=hash32(uint(q.x) ^ hash32(uint(q.y) ^ seed));
    return float(h >> 8u) / 16777216.0;
}
ivec2 wrapCell(ivec2 p, ivec2 period) {
    return ivec2(mod(vec2(p), vec2(period)));
}
float tileValueNoise(vec2 p, ivec2 period, uint seed) {
    ivec2 i=ivec2(floor(p)); vec2 f=fract(p);
    vec2 u=f*f*f*(f*(f*6.0-15.0)+10.0);
    float a=lattice(wrapCell(i,period),seed);
    float b=lattice(wrapCell(i+ivec2(1,0),period),seed);
    float c=lattice(wrapCell(i+ivec2(0,1),period),seed);
    float d=lattice(wrapCell(i+ivec2(1,1),period),seed);
    return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
```

Pré-condição period.x/y >0; manter coordenadas e períodos em intervalo inteiro exatamente representável em float highp; a conversão usa mod de ponto flutuante para tratar células negativas. Para p em domínio UV [0,1], chamar com p=uv*vec2(period). Compare f(p)=f(p+period) e derivadas nas bordas. Para ruído simplex periódico com derivadas, preferir [PSRDNoise](https://github.com/stegu/psrdnoise) e [artigo JCGT](https://jcgt.org/published/0011/01/02/), respeitando restrições de períodos da implementação e notices.

## GLSL-102 — fBm e domain warping

```glsl
float tileFBM(vec2 uv, ivec2 cells, uint seed) {
    float sum=0.0, weight=0.0, amp=0.5;
    for(int i=0;i<5;i++) {
        sum+=amp*tileValueNoise(uv*vec2(cells),cells,seed+uint(i));
        weight+=amp; amp*=0.5; cells*=2;
    }
    return sum/weight;
}
float warped(vec2 uv, ivec2 cells, uint seed) {
    vec2 q=vec2(tileFBM(uv,cells,seed),
                tileFBM(uv,cells,seed+17u))-0.5;
    return tileFBM(uv+0.3*q,cells,seed+41u);
}
```

fBm com lacunarity 2 e gain 0,5; normalização preserva aproximadamente faixa [0,1]. Domain warp desloca coordenadas, não amplitude. Warp periódico garante repetição matemática para translação UV inteira. Limitar oitavas conforme resolução/footprint: detalhes subpixel causam aliasing; em fragmento usar derivadas, no bake supersampling. Não usar derivadas em vertex shader.

## GLSL-103 — tijolo, madeira, pedra e tecido

| Material | Campo estrutural | Canais derivados |
|---|---|---|
| Tijolo | grade alternada, distância a junta, variação por célula | albedo, height, roughness, AO |
| Madeira | bandas onduladas + ruído longitudinal | cor de fibra, relevo e roughness |
| Pedra | Voronoi e fBm com cavidades | cor, fissura, normal |
| Tecido | duas bandas ortogonais e máscara de entrelaçamento | normal, trama, roughness |
| Metal pintado | máscara de desgaste semântico | metallic exposto, cor e roughness |

```glsl
// Tijolo simples: UV em unidades de tijolo; gap < 0.5.
float brickHeight(vec2 p, float gap, float aa) {
    p.x += 0.5*mod(floor(p.y),2.0);
    vec2 q=fract(p);
    float d=min(min(q.x,1.0-q.x),min(q.y,1.0-q.y));
    return smoothstep(gap,max(gap+max(aa,1e-5),gap+1e-5),d);
}
```

Repetição vertical exige número par de fileiras. A junta deve ter altura, cor e rugosidade correlacionadas. Usar antialiasing em unidades de célula; não usar gap inválido. Para pedra usar distância F1/F2 de Voronoi com vizinhança suficiente; F2−F1 aproxima borda, não é distância euclidiana exata. Para tecido, direção UV orientada por molde/peça.

## GLSL-104 — normal a partir de height

```glsl
vec3 heightNormal(float leftH,float rightH,float downH,float upH,
                  vec2 physicalTexel, float heightMeters) {
    vec2 grad=vec2(rightH-leftH,upH-downH)*heightMeters /
              (2.0*max(physicalTexel,vec2(1e-8)));
    return normalize(vec3(-grad,1.0));
}
```

Altura em unidade normalizada, physicalTexel em metros, heightMeters em metros. Ao codificar normal: n*0.5+0.5; dados lineares. Orientação do eixo V precisa seguir convenção de textura e espaço tangente. Usar [MikkTSpace](https://github.com/mmikk/MikkTSpace), [Three.js BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html). Derivadas da função procedural também podem gerar normal sem textura intermediária; normal map exportável precisa de TBN consistente.

## Gate visual e técnico

Comparar bordas de mapas tileable, mips, diferentes escalas físicas, orientação de UV, cor linear/sRGB, normais com luz giratória. Para preview, shader completo precisa de #version 300 es, precisão, entrada UV, saída e integração Three.js apropriada. Não prometer compilação do trecho sozinho. Próxima fase: catálogo de materiais com previews renderizados e teste GLSL real.
