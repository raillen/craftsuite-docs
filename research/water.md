# Água, fluidos, terrenos e atmosferas

Revisão 30/11/2026. Área transversal e expansão futura, não produto já implementado.

![Comparação de ondas e representação](assets/water.svg)

## Água e fluidos

| Projeto | Técnica | Uso |
|---|---|---|
| [Tuxalin water shader](https://github.com/tuxalin/water-shader) | Gerstner, reflexo, refração, espuma, profundidade | Lagos, rios, oceanos; MIT indicada |
| [OSGW](https://github.com/CaffeineViking/osgw) | Gerstner e tessellation OpenGL | LOD geométrico; MIT indicada |
| [FFT Ocean](https://github.com/jbouny/fft-ocean) · [demo](https://jbouny.github.io/fft-ocean/) | FFT, displacement e normais | Oceanos realistas; MIT indicada |
| [Abyssal Ocean](https://github.com/squall01337/abyssal-ocean) · [demo](https://squall01337.github.io/abyssal-ocean/) | FFT, JONSWAP/TMA, espuma, cáusticas, WebGL2 | Referência autocontida; MIT indicada |
| [WebGL Water](https://github.com/evanw/webgl-water) · [demo](https://madebyevan.com/webgl-water/) | Heightfield, cáusticas | Piscinas e interação |
| [WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) · [demo](https://paveldogreat.github.io/WebGL-Fluid-Simulation/) | Fluido 2D GPU | Tinta, fumaça, energia, lava |
| [Three.js Grass & Water Shaders](https://github.com/boona13/threejs-grass-water-shaders) | Água estilizada, vento, vegetação | Ambientes low poly |

| Técnica | Custo relativo | Aplicação |
|---|---|---|
| Senoidal | Baixo | Água low poly |
| Gerstner | Médio | Ondas com movimento horizontal e cristas |
| fBm/noise | Baixo/médio | Detalhe, turbulência |
| Heightfield | Médio | Interação e piscinas |
| FFT | Alto | Oceanos extensos |
| Fluido 2D | Alto | Texturas animadas, efeitos |

Para água estilizada começar por malha subdividida + poucas ondas Gerstner, normais analíticas, Fresnel, espuma por distância de borda e profundidade, cor e absorção. Separar simulação, shading e exportação estática. GLB não preserva simulação GLSL arbitrária. Para exportar, oferecer snapshot da superfície, mapas e receita. Testar estabilidade temporal, costuras, reflexão e custo.

## Terreno, grama e atmosfera

| Projeto | Aplicação |
|---|---|
| [ProceduralTerrains](https://github.com/ZyFou/ProceduralTerrains) | Terrenos, planetas, nuvens, água e GLB |
| [R3F Procedural Grass](https://github.com/momentchan/r3f-procedural-grass) | Grama GPU, noise e terreno |
| [OpenGL Terrain](https://github.com/damdoy/opengl_terrain) | Terrenos e vegetação |
| [GLSL Playground](https://github.com/jimmikaelkael/GLSL-playground) | Heightfield, ray marching |
| [Realtime Planet Shader](https://github.com/jsulpis/realtime-planet-shader) | Planetas por fragment shader |
| [Volumetric Clouds](https://github.com/leoawen/volumetric-clouds) | Nuvens e scattering |
| [Voxel World Shader](https://github.com/razzle-reinizu/Voxel-World-Shader) | Mundo voxel, cavernas e atmosfera |
| [Bonsai](https://github.com/scallyw4g/bonsai) | Engine voxel e terreno GPU |

Aplicações: jardins do PolyCraft, plantas aquáticas do FloraGen, fontes e recipientes do PropCraft, VFX do CharsCraft. Altura do terreno e máscaras de bioma podem orientar distribuição de vegetação, água, umidade e materiais. Priorizar compatibilidade com contratos de cena, não ampliar escopo antes de estabilizar cada projeto.

## Enciclopédia v0.3

[Água procedural e Gerstner](algorithms-water.md).

## Aprofundamento v0.4–v0.9

[Ambientes avançados](environment-advanced.md). Ver também [backlog editorial](documentation-backlog.md).
