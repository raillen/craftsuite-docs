# Direção artística — linguagem compartilhada dos quatro geradores

v0.5 · 30/11/2026 · proposta · [Qualidade](quality.md). O estilo controla forma, proporção, topologia, material e LOD; não apenas um filtro de pós-processamento.

## Hierarquia de formas

Primária: silhueta e volume reconhecíveis a distância. Secundária: massas, juntas, arquitetura botânica, mechas, dobras. Terciária: textura, poros, costuras e desgaste. Não adicionar detalhe de terceira ordem antes de resolver as duas primeiras. Em low poly, reservar polígonos para contornos, articulações, chanfros e volumes funcionais. Usar espaços negativos e agrupamentos legíveis. Variar elementos por regras de família, não por randomização uniforme.

## Contrato ArtStyleProfile

| Campo | Tipo/unidade | Efeito |
|---|---|---|
| id/version | string | reproducibilidade e migração |
| silhouetteExaggeration | fator por região | volume e proporções |
| bevelScale | fator de raio físico | highlights de borda |
| normalMode | flat/smooth/hybrid | continuidade intencional |
| detailFrequency | ciclos/m | escala de textura |
| geometryBudget | por família/LOD | distribuição de triângulos |
| palette | tokens sRGB | cor e variação |
| roughnessRange | intervalo 0–1 | acabamento |
| materialPolicy | PBR/toon/retro | preview e fallback |
| outlinePolicy | viewport only ou mesh | contorno e portabilidade |
| lodPolicy | erro de tela e semântica | transição de detalhe |

Estilo não modifica unidades, orientação global, conectores e contratos anatômicos sem decisão versionada. Gerador recebe perfil, não decide estilo pela UI. Seeds de forma independentes de paleta.

## Seis perfis artísticos

| Perfil | Forma | Materiais | Render |
|---|---|---|---|
| Cozy | volumes acolhedores, arredondados, leve exagero | madeira quente, tecido, cores dessaturadas | IBL suave, contato |
| Hand-painted fantasy | silhuetas amplas, assimetria intencional | variação macro pintada, detalhe seletivo | luz neutra, sombra suave |
| Faceted low poly | massas simplificadas e faces legíveis | paleta limitada, variação por face | flat/hybrid normals |
| Toon fantasy | proporções expressivas, mechas e folhas agrupadas | bandas cromáticas e highlights dirigidos | cel shading, outline opcional |
| Retro PS1/N64 | topologia econômica, proporção simples | atlas pequeno, filtering e quantização | opções de vertex jitter somente preview |
| Voxel | formas discretizadas em grade | cores por bloco, variação controlada | iluminação simples |

Cada perfil tem fallback PBR e export geometry; shader toon, affine texture e jitter não viajam automaticamente no GLB. Não desfigurar silhueta apenas para reproduzir limitação de console.

![Seis paletas originais](assets/style-palettes.svg)

## Conjunto de referência

Uma cena de teste deve incluir cadeira, casa pequena, árvore e humanoide na mesma escala e com o mesmo estilo. Avaliar clay, albedo e PBR sob câmera fixa. Perguntas: parecem pertencer ao mesmo mundo? A espécie, função e idade continuam legíveis sem textura? A densidade de detalhe é semelhante à distância de jogo? Há contraste entre elementos principais e fundo?

## Fontes de inspiração visual

[Kenney assets](https://kenney.nl/assets) (conferir licença de pacote), [Quaternius](https://quaternius.com/) (conferir licença específica), [Poly Haven](https://polyhaven.com/), [Infinigen](https://infinigen.org/), [Khronos glTF assets](https://github.khronos.org/glTF-Assets/). Galerias de terceiros são referências, não materiais incorporados. Não copiar identidade de um artista; extrair propriedades abstratas de forma, cor e técnica.

[Paletas e testes de estilo](art-palette.md) · [Guia de composição](art-composition.md).
