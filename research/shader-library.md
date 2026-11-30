# Biblioteca GLSL de materiais — presets, mapas e laboratório

v0.9.1 · 30/11/2026 · código de referência da documentação, não integração dos produtos. [Catálogo](material-catalog.md) · [Baking](baking-lab.md).

## Laboratório

[Abrir laboratório WebGL2](assets/materials/preview.html) · [32 presets JSON](assets/materials/presets.json) · [fragment shader](assets/shaders/material.frag) · [vertex shader](assets/shaders/fullscreen.vert).

O fragment shader ES 3.00 implementa 12 campos e 32 presets. Os canais selecionáveis são baseColor (sRGB), height normalizado, normal tangente, ORM, roughness e metallic. A normal é calculada por diferença finita de altura com escala física explícita (0,25 m por tile no preview). O campo de cavidade do ORM é proxy ilustrativo, não AO geométrico. O shader é um gerador de mapas, não um BRDF nem renderer PBR. Vidro, gelo e água representam campos, não transmissão, refração ou simulação física.

| Família | Campo | Limite |
|---|---|---|
| 0 madeira/casca | bandas deformadas e fibras | bambu/casca exigem geometria e campos próprios avançados |
| 1 pedra/grão | fBm periódico | não mineralogia ou Voronoi real |
| 2 veios | sin deformado | não volume de pedra |
| 3 tijolo/módulo | juntas e stagger | cerâmica/borracha são aproximações |
| 4 metal | ruído direcional | anisotropia depende do BRDF |
| 5 revestimento | máscara de cobertura | óxido/tinta têm polaridade distinta |
| 6 tecido | trama alternada | sarja/sheens avançados pendentes |
| 7 pele/clay | macro variação | sem scattering |
| 8 cabelo | bandas longitudinais | não atlas de hair cards |
| 9 folha/pétala | nervura e margem aproximadas | não tileable em folha individual |
| 10 vidro | campo discreto | sem transmissão |
| 11 água | ondas estáticas | sem FFT/refração |

## Integração e testes

Entradas uSeed, uFamily, uChannel, uCells, uA/uB (linear), uRoughness/uMetallic, uHeight (m), uSize (m). Não misturar sRGB com linear antes do blend. O preview escreve sRGB explicitamente somente no canal base color; os canais de dados são lineares. Não usar screenshot do canvas como textura PBR sem controlar formato, orientação, compressão e colorSpace. Para produção, aplicar padding por ilha, normal MikkTSpace, bake em espaço UV e mapear campos semânticos. [glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) e [MaterialX](https://github.com/AcademySoftwareFoundation/MaterialX).

Testes offline de compilação são gate de CI; não substituem driver real. O laboratório usa WebGL2 no navegador; verificar erros e capturar mapas em browser antes de declarar equivalência com produto. Wood/bark, tecido, pedra, pintura e água têm padrões simplificados e devem ser refinados por receita. Não declarar 32 shaders independentes: são 32 presets sobre 12 campos compartilhados.