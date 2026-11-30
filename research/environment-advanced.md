# Ambientes avançados — FFT, fluidos, terreno e atmosfera

v0.7 · 30/11/2026 · propostas e referências. [Água](water.md) · [Gerstner](algorithms-water.md) · [Backend GPU](gpu-architecture.md).

## Oceano espectral

A abordagem de Tessendorf usa espectro inicial complexo h0(k), conjugação para campo real e evolução temporal: h(k,t)=h0(k)e^(iωt)+conj(h0(−k))e^(−iωt). IFFT 2D transforma amplitudes em campo de altura; deslocamento horizontal e normais derivam do espectro. Discretização N×N, comprimento físico L, espaçamento Δk=2π/L, zero mode tratado separadamente. Gerar gaussianas complexas por seed. Evitar confundir frequência angular e frequência cíclica. Espectros Phillips/JONSWAP/TMA são alternativas; calibrar vento, profundidade e energia. Fonte: [Tessendorf, Simulating Ocean Water](https://people.computing.clemson.edu/~jtessen/reports/papers_files/coursenotes2004.pdf), [FFT Ocean](https://github.com/jbouny/fft-ocean), [Abyssal Ocean](https://github.com/squall01337/abyssal-ocean).

WebGL2: passes ping-pong de FFT horizontal e vertical; WebGPU: compute com layout e sincronização explícitos. Multi-cascade para separar escalas, evitando duplicar energia. Testar conjugação, normalização IFFT, periodicidade, altura RMS e aliasing. Não prometer costa realista usando apenas oceano periódico.

## Fluido 2D e heightfield

Fluido incompressível aproximado: advectar velocidade e cor, aplicar forças, calcular divergência, resolver Poisson de pressão (Jacobi como baseline), subtrair gradiente. dt limitado; fronteiras e obstáculos explícitos. Referência [GPU Gems 38 — Fast Fluid Dynamics Simulation on the GPU](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-38-fast-fluid-dynamics-simulation-gpu) e [WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation). Heightfield: integrar altura e velocidade por Laplaciano discreto, damping e condições de contorno; estabilidade depende de dt, spacing e velocidade. [WebGL Water](https://github.com/evanw/webgl-water). Não confundir heightfield com fluido volumétrico.

## Terreno, erosão e biomas

| Etapa | Técnica | Gate |
|---|---|---|
| macro forma | fBm/ridged noise em metros, máscara costeira | continuidade e escala |
| drenagem | fluxo acumulado e depressões | rios seguem declive, sem loops indevidos |
| erosão térmica | relaxação de inclinação acima de talus | conservação aproximada de massa |
| erosão hidráulica | água, transporte de sedimento e deposição | estabilidade, custo, conservação |
| bioma | altitude, declive, umidade, temperatura | distribuição plausível e determinista |
| vegetação | Poisson e máscara de ocupação | sem objetos flutuantes, água e acessos livres |
| LOD | chunk, skirts/stitching ou clipmaps | costuras e erro de tela |

Erosão é simulação iterativa, não adicionar noise de rachadura como substituto. Para começar, CPU de baixa resolução e testes de conservação; migrar para GPU apenas com ganho medido. [ProceduralTerrains](https://github.com/ZyFou/ProceduralTerrains), [OpenGL Terrain](https://github.com/damdoy/opengl_terrain).

## Atmosfera e nuvens

Ray marching volumétrico: densidade por height mask e noise 3D, extinção T=exp(−σ·density·step), scattering integrado com transmittance acumulada; early termination e passos adaptativos. Para atmosfera física, considerar Rayleigh e Mie; LUTs e exposições consistentes. [Eric Bruneton — precomputed atmospheric scattering](https://github.com/ebruneton/precomputed_atmospheric_scattering), [Volumetric Clouds](https://github.com/leoawen/volumetric-clouds). Nuvem raymarched é imagem, não malha; export requer volume/mesh alternativo ou runtime shader.

## Cáusticas

Aproximar focalização por refração de superfície e projeção sobre fundo; avaliar profundidade e orientação da luz. [WebGL Water demo](https://madebyevan.com/webgl-water/) é referência. Caustics animadas não pertencem ao albedo fixo de objetos.

Nenhuma FFT, erosão ou atmosfera foi implementada nos produtos nesta versão. Priorizar água estilizada e terrenos simples antes de compute complexo. [Validação](validation-suite.md).
