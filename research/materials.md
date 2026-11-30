# GLSL, materiais procedurais e baking

Revisão 30/11/2026. Objetivo: materiais portáveis e consistentes entre os quatro geradores.

## Fundamentos

Fragment shader gera aparência; vertex shader deforma geometria existente; compute shader pode construir buffers em APIs que o suportam. WebGL2 não expõe compute shaders. Render targets permitem passes de textura e simulação. Evitar confundir shader com malha.

![Campos compartilhados e mapas PBR](assets/materials.svg)

| Algoritmo | Aplicação |
|---|---|
| Perlin/Simplex | Variação orgânica, madeira, terreno |
| Voronoi/Worley/cellular | Escamas, pedras, rachaduras, espuma |
| fBm | Estruturas em múltiplas escalas |
| Domain warping | Mármore, madeira, lava e fluido |
| Reaction–diffusion (Gray–Scott) | Padrões biológicos |
| Curl noise | Campos de fluxo, cabelo, partículas |
| Anisotropic shading | Cabelo, metal escovado, seda |
| SDF 2D | Máscaras, padrões e bordas |
| Derivadas analíticas | Normais, filtering e flow |
| Noise periódico | Texturas repetíveis sem emendas |

## Editores e bibliotecas

| Referência | Recurso | Licença/observação da pesquisa anterior |
|---|---|---|
| [Material Maker](https://github.com/RodZill4/material-maker) · [site](https://www.materialmaker.org/) | Editor de nós, PBR, GLSL, mais de 200 nós na revisão | MIT indicada |
| [TexGen](https://github.com/tonym128/texgen) · [demo](https://tonym128.github.io/texgen/) | Editor GLSL web, parâmetros, PNG, exemplos | ISC indicada |
| [Procedural Tileable Shaders](https://github.com/tuxalin/procedural-tileable-shaders) | Perlin/Voronoi, fBm, rachaduras tileable | MIT indicada |
| [Tangrams ProceduralTextures](https://github.com/tangrams/ProceduralTextures) · [galeria](https://tangrams.github.io/ProceduralTextures/) | Padrões e mapas | MIT indicada |
| [ShaderBrew](https://github.com/peak-flow/shaderbrew) | Editor em camadas | Código próprio MIT indicado, shaders de terceiros podem restringir uso |
| [GLT](https://github.com/darosh/glt) | Texturas GLSL/WebGL | Conferir |
| [Drusniel](https://github.com/danielsobrado/drusniel-procedural-textures) | Camadas, SDF, erosão, baking, GLB, WebGPU híbrido | Conferir |
| [VFX Texture Lab](https://github.com/MattyGWS/VFXTextureLab) | VFX, flipbooks e texturas | Complementar |
| [GLSL Studies](https://github.com/gokayfem/glsl-studies) | Coleção de estudos GLSL ES 3.00: fibras, tecidos, folhas, terrenos, líquidos, gelo, alvenaria, mecânica | MIT indicada |
| [MaterialX](https://github.com/AcademySoftwareFoundation/MaterialX) | Intercâmbio e grafos de materiais | Estudar contratos |
| [Infinigen](https://github.com/princeton-vl/infinigen) | Materiais e objetos procedurais Blender | Estudar algoritmos |
| [Ashima WebGL Noise](https://github.com/ashima/webgl-noise) | Simplex, Perlin, cellular | MIT indicada |
| [PSRDNoise](https://github.com/stegu/psrdnoise) | Simplex periódico e derivadas | MIT indicada |
| [Wombat](https://github.com/BrianSharpe/Wombat) | Noise sem texturas | Conferir permissão |
| [glsl-noise](https://github.com/hughsk/glsl-noise) | Funções modulares | Conferir |
| [glNoise](https://github.com/FarazzShaikh/glNoise) | Noise WebGL | Conferir módulos |
| [glslify](https://github.com/glslify/glslify) | Módulos GLSL | Conferir |
| [LYGIA](https://github.com/patriciogonzalezvivo/lygia) | SDF, noise, filtros, cores, iluminação | Licença especial; revisar uso comercial |

## SurfaceContext e material semântico

O mesmo campo estrutural deve gerar albedo, height, normal, roughness, AO, metallic, opacity e emissive. Não gerar ruído independente para cada mapa. Coordenadas UV/3D e escala real; desgaste por contexto (convexidade, cavidade, contato, altura, exposição). Madeira orientada por fibra; casca longitudinal; tecido por direção de trama/tensão; musgo na base e áreas úmidas.

```ts
interface SurfaceContext {
  position: [number, number, number];
  normal: [number, number, number];
  tangent: [number, number, number];
  uv: [number, number];
  curvature: number;
  cavity: number;
  ambientOcclusion: number;
  heightAboveGround: number;
  edgeDistance: number;
  exposure: number;
  partId: number;
  materialSlot: number;
}
```

## Catálogo

Madeira: carvalho, pinho, nogueira, bambu, compensado, MDF, pintura, casca. Pedra: granito, mármore, arenito, ardósia, basalto, concreto. Construção: tijolo, reboco, telha, cerâmica, argamassa. Metal: aço, ferro, cobre, latão, alumínio, oxidação. Tecido: linho, algodão, lã, jeans, veludo, seda. Orgânicos: pele, cabelo, couro, folha, pétala, musgo, fungo. Sintéticos: plástico, borracha, espuma. Transparentes: vidro, água, gelo, resina. Estilos: hand painted, toon, clay, voxel, pixel.

## Baking exato

Rasterizar geometria no espaço UV, interpolar posição/normal/tangente e avaliar o mesmo material do viewport em render targets. Para triplanar, combinar as projeções com pesos iguais aos do material original, não escolher apenas a face dominante. Converter normais ao espaço tangente MikkTSpace, padding/dilation, mipmaps e cobertura alpha. Base color/emissive sRGB; dados normal/roughness/metallic/AO lineares. ORM: oclusão R, roughness G, metallic B. Não gravar iluminação de estúdio no albedo. Materiais dependentes de vista exigem fallback/aviso; GLSL arbitrário não viaja no glTF padrão.

## Ferramentas

[glslViewer](https://github.com/patriciogonzalezvivo/glslViewer), [glslCanvas](https://github.com/patriciogonzalezvivo/glslCanvas), [glslEditor](https://github.com/patriciogonzalezvivo/glslEditor), [The Book of Shaders](https://github.com/patriciogonzalezvivo/thebookofshaders), [Shader Studio](https://github.com/void032/shader-studio). Ver [qualidade](quality.md) para testes de exportação. Licenças são indicações históricas, não auditoria.

## Aprofundamento v0.2

[Laboratório PBR e baking UV](baking-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

## Enciclopédia v0.3

[Funções GLSL e texturas](algorithms-glsl.md).

## Aprofundamento v0.4–v0.9

[Catálogo e receitas](material-catalog.md). Ver também [backlog editorial](documentation-backlog.md).
