# Catálogo de referências e método

Revisão 30/11/2026. As tabelas das páginas especializadas são o catálogo primário de repositórios e demos; este índice reúne estudos fundamentais e rotas de descoberta. Links da pesquisa anterior foram transportados; não foram todos revalidados nesta edição.

## Índice por domínio

| Área | Catálogo |
|---|---|
| Hard surface, mobiliário, CAD | [PropCraft](propcraft.md) |
| Shape Grammar, telhados, arquitetura | [PolyCraft](polycraft.md) |
| Botânica, órgãos, árvores, LOD | [FloraGen](flora-gen.md) |
| Anatomia, cabelo, roupa, rig | [CharsCraft](charscraft.md) |
| CSG, SDF, UV, triangulação | [Geometria](geometry.md) |
| GLSL, PBR, noise | [Materiais](materials.md) |
| Água, atmosfera, terreno | [Água](water.md) |
| Exportação, estilo e testes | [Qualidade](quality.md) |

## Bibliografia científica prioritária

| Ano | Estudo | Aplicação |
|---:|---|---|
| 1990 | [The Algorithmic Beauty of Plants](https://algorithmicbotany.org/papers/) | Flora |
| 1995 | Weber & Penn, Creation and Rendering of Realistic Trees | Flora |
| 1997 | [Surface Simplification Using Quadric Error Metrics](https://www.cs.cmu.edu/~garland/quadrics/) | LOD |
| 2000 | Lewis et al., Pose Space Deformation | Chars |
| 2002 | [Dual Contouring of Hermite Data](https://doi.org/10.1145/566654.566586) | Geometria |
| 2003 | [Instant Architecture](https://www.cg.tuwien.ac.at/research/publications/2003/Wonka-2003-Ins/) | Poly |
| 2003 | [Billboard Clouds](https://graphics.cs.yale.edu/publications/billboard-clouds-extreme-model-simplification) | Flora |
| 2003 | [Light Scattering from Human Hair Fibers](https://graphics.stanford.edu/papers/hair/) | Chars |
| 2006 | [Procedural Modeling of Buildings](https://doi.org/10.1145/1179352.1141931) | Poly |
| 2007 | [Space Colonization](https://doi.org/10.2312/NPH/NPH07/063-070) | Flora |
| 2008 | [Rotation Minimizing Frames](https://www.microsoft.com/en-us/research/publication/computation-rotation-minimizing-frames/) | Todos |
| 2009 | [Self-organizing Tree Models](https://wp.faculty.wmi.amu.edu.pl/Self.html) | Flora |
| 2011 | [Bounded Biharmonic Weights](https://igl.ethz.ch/projects/bbw/) | Chars |
| 2016 | [XPBD](https://doi.org/10.1145/2994258.2994272) | Chars/Flora |
| 2020 | TailorNet, BCNet | Vestuário |
| 2023 | [Infinigen](https://infinigen.org/) | Todos |
| 2024 | [Infinigen Indoors](https://arxiv.org/abs/2406.11824) | Prop/Poly |

## Galerias visuais e demonstrações

[Infinigen](https://infinigen.org/), [Material Maker](https://www.materialmaker.org/), [TexGen](https://tonym128.github.io/texgen/), [Tangrams](https://tangrams.github.io/ProceduralTextures/), [HairDeck](https://hyzcluster.github.io/HairDeck/), [WebGL Water](https://madebyevan.com/webgl-water/), [FFT Ocean](https://jbouny.github.io/fft-ocean/), [Fluid Simulation](https://paveldogreat.github.io/WebGL-Fluid-Simulation/), [Algorithmic Botany](https://algorithmicbotany.org/). As imagens locais são esquemas originais, não screenshots de terceiros. Não copiar imagens ou assets sem verificar licença e autorização.

## Buscas para expansão

- [Procedural Texture GLSL](https://github.com/search?q=procedural+texture+GLSL&type=repositories)
- [Procedural Material GLSL](https://github.com/search?q=procedural+material+GLSL&type=repositories)
- [Procedural Hair GLSL](https://github.com/search?q=procedural+hair+GLSL&type=repositories)
- [Stylized Hair Generator](https://github.com/search?q=stylized+hair+generator&type=repositories)
- [Hair Card Generator](https://github.com/search?q=hair+card+generator&type=repositories)
- [Shell Texturing GLSL](https://github.com/search?q=shell+texturing+GLSL&type=repositories)
- [FFT Ocean GLSL](https://github.com/search?q=FFT+ocean+GLSL&type=repositories)
- [Procedural Vegetation GLSL](https://github.com/search?q=procedural+vegetation+GLSL&type=repositories)
- [Marching Cubes GLSL](https://github.com/search?q=marching+cubes+GLSL&type=repositories)
- [Procedural Compute Shader](https://github.com/search?q=procedural+compute+shader&type=repositories)

## Licenciamento e evidências

Público não significa open source. Registrar SPDX, URL do LICENSE, commit, dependências, assets e modelos antes de incorporar código. MIT/BSD/Apache são geralmente permissivas, GPL exige avaliação de distribuição, licenças duais/comerciais e não comerciais requerem cuidado. CGAL, LYGIA, ShaderBrew e Hair Simulator merecem revisão específica. Sem licença explícita: estudar conceitos, não copiar código. Separar observação, hipótese, proposta e resultado validado. Não inventar medições, datas ou permissões.

## Referências complementares v0.2

| Fonte primária | Técnica | Guia |
|---|---|---|
| [Hair Meshes (2009)](https://doi.org/10.1145/1618452.1618512) | Volume e trajetória de fios | [Cabelos](hair-lab.md) |
| [Real-time Hair Mesh Simulation (2016)](https://doi.org/10.1145/2856400.2856412) | Dinâmica de volume capilar | [Cabelos](hair-lab.md) |
| [Real-time Physically Guided Hair Interpolation (2024)](https://doi.org/10.1145/3658176) | Interpolação guiada por forças | [Cabelos](hair-lab.md) |
| [GarmentCode oficial](https://github.com/maria-korosteleva/GarmentCode) | Moldes paramétricos | [Vestuário](character-lab.md) |
| [CGAL Straight Skeleton](https://doc.cgal.org/latest/Straight_skeleton_2/index.html) | Coberturas e offsets | [Arquitetura](poly-lab.md) |
| [Space Colonization C](https://github.com/jakobrichert/space-colonization) | Implementação de crescimento | [Vegetação](flora-lab.md) |
| [Octahedral impostor TSL](https://github.com/ektogamat/octahedral-impostor-component) | Atlas multidirecional | [Vegetação](flora-lab.md) |
| [three-octahedral-impostor](https://github.com/Ctrlmonster/three-octahedral-impostor) | Referência experimental Three.js | [Vegetação](flora-lab.md) |
| [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) | Contrato de exportação | [Baking](baking-lab.md) |
| [glTF Transform simplify](https://gltf-transform.dev/modules/functions/functions/simplify) | Simplificação | [Benchmarks](benchmark-lab.md) |

Verificação de licença e teste de integração continuam pendentes por dependência.

[Registro de dependências e licenças](dependencies.md) — metadados verificados em 30/11/2026.

## Fontes complementares v0.3

- [Bridson, Fast Poisson Disk Sampling in Arbitrary Dimensions (2007)](https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf): amostragem por grade e lista ativa; [guia](algorithms-sampling.md).
- [Gustavson e McEwan, Tiling Simplex Noise and Flow Noise (JCGT 2022)](https://jcgt.org/published/0011/01/02/): ruído periódico e derivadas; [guia](algorithms-glsl.md).
- [GPU Gems, Effective Water Simulation from Physical Models](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-1-effective-water-simulation-physical-models): ondas e derivadas; [guia](algorithms-water.md).
- [Meshoptimizer JS](https://github.com/zeux/meshoptimizer/blob/master/js/README.md): simplifyWithAttributes; [guia](algorithms-lod.md).
- [Three.js BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html): buffers e tangentes MikkTSpace.
- [KHR_materials_anisotropy](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_anisotropy/README.md): material direcional e requisitos de tangente; conferir suporte do exportador e renderer.

## Fontes complementares v0.4–v0.9

- [Filament PBR](https://google.github.io/filament/main/filament.html) e [Material Properties](https://google.github.io/filament/notes/material_properties.html): parâmetros e modelos de materiais.
- [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) e [galeria](https://github.khronos.org/glTF-Assets/): fixtures e extensões; licenças individuais.
- [WebGPU spec](https://gpuweb.github.io/gpuweb/), [WGSL](https://gpuweb.github.io/gpuweb/wgsl/), [WebGL2](https://registry.khronos.org/webgl/specs/latest/2.0/): capacidades e limites.
- [Tessendorf](https://people.computing.clemson.edu/~jtessen/reports/papers_files/coursenotes2004.pdf), [GPU Gems fluid simulation](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-38-fast-fluid-dynamics-simulation-gpu), [Bruneton atmospheric scattering](https://github.com/ebruneton/precomputed_atmospheric_scattering).
- [JSON Schema 2020-12](https://json-schema.org/draft/2020-12/schema), [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785), [MCP specification](https://modelcontextprotocol.io/specification/), [MCP TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/): contratos e ferramentas.

Ver [catálogo](material-catalog.md), [arte](art-direction.md), [backend](gpu-architecture.md) e [integração](integration-contracts.md). Referências não equivalem a dependências aprovadas; links e licenças externas não foram integralmente auditados.

## Fontes v1.0

[glTF Validator](https://github.com/KhronosGroup/glTF-Validator) · [Node package/API](https://github.com/KhronosGroup/glTF-Validator/blob/main/node/README.md) · [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) · [Three GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) · [Playwright](https://github.com/microsoft/playwright). Versões de validação fixadas no workflow; dependências e licenças transitivas ainda precisam de auditoria. [Fontes de contratos fixadas](generator-contracts.md) e [logs de origem](product-evidence.md).
