# CharsCraft — personagens, cabelo, vestuário e rig

Revisão: 30/11/2026. Pesquisa e propostas; não comprovação visual.

## Evidência

[Repositório](https://github.com/raillen/charscraft) · [snapshot 122eece](https://github.com/raillen/charscraft/tree/122eece49f822e59c102aedcda5a30a870cd6971) · [guia técnico](https://github.com/raillen/charscraft/blob/main/docs/GUIA_DE_MELHORIAS.md) · [backlog](https://github.com/raillen/charscraft/blob/main/docs/BACKLOG.md) · [plano de conform](https://github.com/raillen/charscraft/blob/main/docs/PLANO_CONFORM_ROUPAS.md). Acesso ao projeto pode exigir autorização. O snapshot descreve malha corporal contínua, landmarks, 30 ossos de dedos, rig, cabelo por cards e camadas, física de cabelo, poses, expressões e exportação GLB/glTF. O conform já usa SDF suave, projeção e relaxamento Taubin; falta comprovação visual conforme documento. O backlog indica refinamento de clumps, densidade da franja e efeito leque.

## Anatomia e deformações

| Referência | Aplicação |
|---|---|
| [MakeHuman](https://github.com/makehumancommunity/makehuman) | Morphs, relações anatômicas |
| [MPFB2](https://github.com/makehumancommunity/mpfb2) | Fitting, ocultação corporal e transferência de pesos |
| [MB-Lab](https://github.com/animate1978/MB-Lab) | Parâmetros e organização anatômica |
| [libigl](https://github.com/libigl/libigl) | ARAP, deformação, pesos |
| [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) | Rig/animation web |
| [three-vrm](https://github.com/pixiv/three-vrm) | Expressões, MToon, spring bones |

Preservar geração sem malhas externas. Criar regiões anatômicas com loops semânticos, landmarks, perfil de deformação e pesos. Rosto: pálpebras com espessura, lábios/cavidade oral, nariz com narinas, transições testa–têmpora–maçãs–mandíbula; morphs para expressões e fonemas. Usar atlas derivado dos landmarks. Corpo: ombro, axila, cotovelos, joelhos e mãos com loops adequados à flexão.

Estudar [Bounded Biharmonic Weights](https://igl.ethz.ch/projects/bbw/), [libigl tutorial](https://libigl.github.io/libigl/tutorial/), Laplacian deformation, ARAP, blend shapes, cage deformation, Pose Space Deformation (Lewis et al., 2000), Dual Quaternion Skinning. DQS pode melhorar o viewport, mas o glTF padrão usa skinning linear; testar morphs corretivos exportáveis. Não perder pesos, bind matrices ou hierarquia.

## Cabelo: arquitetura híbrida

![Camadas do cabelo e fluxo](assets/hair.svg)

O gerador já possui scalp, estilos específicos e cards curvados (camber, taper, twist, curl). O salto é estruturar penteados por regiões, massas, guias e clumps. Scalp/hairline → massa de silhueta → mechas sólidas ou cards arqueados → fios secundários e frizz. Uma mesma receita pode gerar Sculpted Low Poly, Anime, Stylized HQ, Realistic Hair Cards, Voxel ou strands experimentais.

Proposta: HairClump com id, região, rootUV, guideCurve, rootWidth, tipWidth, thickness, taper, twist, curl, camber, density, childClumps, materialSlot e stiffness. Amostrar raízes com Poisson Disk sobre superfície; orientar por campo vetorial tangente; agrupar por regiões/Voronoi geodésico; definir curvas-guia e offsets correlacionados. Evitar leques artificiais; variar densidade local; checar cabeça, orelhas, pescoço, ombro e chapéus por SDF/BVH. Transportar frames ao longo da curva para extrusão de seção variável.

| Projeto/estudo | Contribuição |
|---|---|
| [HairMesh](https://github.com/riel-gab/hairmesh) | Mechas sólidas e anime por curvas; GPL-3.0 indicada na pesquisa |
| [HairDeck](https://github.com/hyz317/HairDeck), [galeria](https://hyzcluster.github.io/HairDeck/) | Representação de cards, UVs e spring bones; neural, estudar representação |
| [Hair Card Generator](https://github.com/PurgatoryMP/Hair-Card-Generator) | Atlas com frizz, variação e clumps; GPL-3.0 indicada |
| [Three.js Hair Shader](https://github.com/creategamecharacters/threejs-hair-shader) | Anisotropia, alpha e cobertura; requer malhas/atlas |
| [Hair Simulator](https://github.com/eriondibrani/hair-simulator) | Distribuição, instancing e curl noise; licença não confirmada |
| [TressFX OpenGL](https://github.com/Scthe/TressFX-OpenGL) | Física GPU de strands |
| [HairSimulation-OpenGL](https://github.com/dominikcondric/HairSimulation-OpenGL) | Follow-The-Leader e Kajiya–Kay |
| [HairRendering](https://github.com/kwon5346/HairRendering) | Ribbons e scattering |
| [hair-simulation](https://github.com/fhidargue/hair-simulation) | Verlet, cachos, colisão |
| [So Fluffy](https://github.com/maxvolumedev/sofluffy) | Shell texturing, pelos, Godot |
| [Fur Shader Playground](https://github.com/MelodicBloom/fur-shader-playground) | WebGL2, pelagem |
| [Shell Texturing](https://github.com/GarrettGunnell/Shell-Texturing) | Unity, referência de técnica |
| [Stylized Hair Three.js](https://github.com/img2threejs/img2threejs/blob/main/grimoire/character/stylized_hair_threejs.md) | Composição de mechas |

### Shading capilar

Kajiya–Kay para baixo custo; [Marschner et al. 2003](https://graphics.stanford.edu/papers/hair/) para scattering de fibras; dois lobos especulares e GGX anisotrópico para estilização. Usar tangente longitudinal, gradiente raiz–ponta, profundidade e AO entre mechas. Separar alpha coverage de transparência; testar MSAA alpha-to-coverage, alphaTest e sorting. GLB não executa GLSL arbitrário, oferecer fallback PBR e documentar diferenças. LOD pode trocar cards por massas sólidas e transferir detalhes ao atlas.

## Vestuário

Moldes paramétricos → painéis/costuras → montagem → conform SDF + folga → relaxação limitada → dobras → skin weights → validação em poses. Não simular toda roupa a cada frame. Folga depende de tecido, corte e região; garantir abertura real de mangas/golas e ocultar pele apenas sob cobertura.

| Referência | Contribuição |
|---|---|
| [GarmentCode-Draping](https://github.com/AstitvaSri/GarmentCode-Draping) | Moldes paramétricos e draping |
| [OpenSew](https://github.com/MarcelloMorettoni/opensew-2) | Painéis e medidas |
| [PositionBasedDynamics](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics) | PBD/XPBD, restrições de tecido |
| [jspdown/cloth](https://github.com/jspdown/cloth) | XPBD em WebGPU |
| [MPFB clothes service](https://github.com/makehumancommunity/mpfb2/blob/master/docs/services/clothesservice.md) | Fitting e pesos |
| [parametric-cloth](https://github.com/Maximilian-Winter/parametric-cloth) | Moldes e deformação experimental |
| TailorNet (CVPR 2020), BCNet (ECCV 2020) | Deformação dependente de pose e roupa; referência, não requisito neural |

Dobras: pipe (gravidade), zigzag (cotovelo/joelho), spiral (torção), diaper (entre suportes), compression (cintura, manga, tornozelo). Dobras macro em geometria, micro em normal/roughness. Costuras com UV e material próprios.

## Experimentos

| ID | Prioridade | Aceite |
|---|---|---|
| CHAR-01 | P0 clumps/franja | Sem falhas de cobertura nem leques, vistas frontal/lateral/traseira |
| CHAR-02 | P1 mechas híbridas | Mesma receita em solid/cards, silhueta preservada |
| CHAR-03 | P1 fitting e corretivos | Poses, ausência de bleed e folga coerente |
| CHAR-04 | P2 moldes paramétricos | Gola/cava/costura válidas, custo limitado |
| CHAR-05 | P2 facial/VRM | Morphs, piscada, fonemas, round-trip |
| CHAR-06 | P1 LOD e rig | Pesos normalizados, 30 ossos dos dedos, clips e exportação preservados |

[Materiais](materials.md) · [Qualidade](quality.md) · [Geometria](geometry.md).

## Aprofundamento v0.2

[Laboratório de cabelos](hair-lab.md) · [Anatomia, vestuário e rig](character-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

## Aprofundamento v0.4–v0.9

[Especificações de personagens](spec-characters.md). Ver também [backlog editorial](documentation-backlog.md).
