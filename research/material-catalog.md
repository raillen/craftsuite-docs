# Enciclopédia de materiais — contrato, parâmetros e seleção

v0.4 · 30/11/2026 · proposta técnica · [Materiais](materials.md) · [Baking](baking-lab.md).

## Contrato do material

Cada receita contém materialId, schemaVersion, seed, escala em metros, paleta em sRGB convertida para linear no cálculo, orientação de fibra, parâmetros e target (preview, bake, export). Geometria fornece posição, UV, normal, tangent, curvature, cavity, partId e masks. O material avalia campos correlacionados, não mapas independentes. Valores abaixo são pontos de partida artísticos, não medições de amostras.

| Canal | Unidade/espaço | Regra |
|---|---|---|
| baseColor | RGB linear no shader, sRGB na textura | sem iluminação ou sombras do estúdio |
| metallic | linear 0–1 | dielétricos 0; metal exposto 1; transição por cobertura |
| roughness | linear 0–1, perceptual | distribuição de microfacetas, não brilho arbitrário |
| height | metros ou normalizado com amplitude explícita | amplitude não é tessellation automática |
| normal | tangente, RGB linear | MikkTSpace, orientação consistente |
| AO | linear 0–1 | oclusão local, não sombra pintada |
| opacity | linear cobertura/transparência | MASK e BLEND distintos |
| emissive | RGB linear, textura sRGB | emissão, intensidade por extensão se suportada |

Fonte: [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), [Filament PBR](https://google.github.io/filament/main/filament.html), [Material properties](https://google.github.io/filament/notes/material_properties.html). Consultar [Khronos Sample Assets](https://github.khronos.org/glTF-Assets/) para testes de extensões, não copiar modelos sem verificar licença individual.

## Catálogo de receitas

| ID | Família | Escala de detalhe proposta | Uso |
|---|---|---|---|
| MAT-WOOD-OAK | Carvalho | fibra 0,5–3 mm, anéis 2–10 mm | móveis, vigas |
| MAT-WOOD-PINE | Pinho | anéis 2–8 mm | props, fachadas |
| MAT-WOOD-WALNUT | Nogueira | fibra 0,5–4 mm | mobiliário |
| MAT-WOOD-BAMBOO | Bambu | nós 10–40 cm | props, flora |
| MAT-BARK | Casca | fissuras 3–40 mm | tronco |
| MAT-STONE-GRANITE | Granito | grãos 1–8 mm | pedra, bancadas |
| MAT-STONE-MARBLE | Mármore | veios 5–80 mm | arquitetura, props |
| MAT-STONE-SAND | Arenito | camadas 2–30 mm | fundações |
| MAT-STONE-SLATE | Ardósia | clivagem 1–20 mm | telhas |
| MAT-CONCRETE | Concreto | poros 0,5–5 mm | edifícios |
| MAT-BRICK | Tijolo | módulo parametrizável 20×6 cm | fachadas |
| MAT-TILE | Cerâmica | junta 2–8 mm | telhados, pisos |
| MAT-PLASTER | Reboco | poros 0,1–3 mm | paredes |
| MAT-STEEL | Aço | riscos 0,1–2 mm | ferragens |
| MAT-RUST | Ferro oxidado | manchas 2–30 mm | indústria |
| MAT-COPPER | Cobre/latão | riscos e pátina | objetos |
| MAT-PAINT | Pintura sobre metal/madeira | desgaste de borda | props/arquitetura |
| MAT-PLASTIC | Plástico | grão 0,1–1 mm | eletrônicos |
| MAT-RUBBER | Borracha | trama 0,5–5 mm | pés, calçados |
| MAT-FABRIC-LINEN | Linho/algodão | trama 0,2–1,5 mm | roupas, sofá |
| MAT-FABRIC-DENIM | Jeans | sarja 0,3–1 mm | roupas |
| MAT-FABRIC-VELVET | Veludo | pelo curto | roupas |
| MAT-LEATHER | Couro | poro 0,2–3 mm | acessórios |
| MAT-SKIN | Pele estilizada | variação regional + micro | personagem |
| MAT-HAIR | Cabelo | faixa/clump | personagem |
| MAT-LEAF | Folha | nervura, margem e mesófilo | flora |
| MAT-PETAL | Pétala | veios finos | flora |
| MAT-MOSS | Musgo | cobertura 5–30 mm | flora/arquitetura |
| MAT-GLASS | Vidro | espessura real | janelas |
| MAT-ICE | Gelo | bolhas e fissuras | ambiente |
| MAT-WATER | Água | ondas em metros | ambiente |
| MAT-CLAY | Clay/toon | macro formas | todos |

As dimensões são hipóteses ajustáveis, não especificações de fabricação. Para estilização aumentar macrofrequência e reduzir microdetalhe de modo coerente.

## Seleção por projeto

PropCraft usa material por peça (fibra, borda, contato); PolyCraft por fachada, orientação solar e altura; FloraGen por órgão e idade; CharsCraft por região anatômica, tecido, direção de cabelo. Não usar único atlas para todos se texel density ficar inadequada.

![Amostras procedurais originais de campos, não renders PBR](assets/material-swatches.svg)

## Navegação

[Madeiras, pedra e construção](materials-surfaces.md) · [Metais, pintura, plástico e transparência](materials-hard.md) · [Tecidos, pele, cabelo e vegetação](materials-organic.md) · [Receitas e portabilidade](materials-recipes.md).

## Biblioteca v1.0

[Shader e laboratório WebGL2](shader-library.md) oferece 32 presets sobre 12 campos de referência, sem substituir baking PBR real. [Mapas calculados](assets/materials/maps/index.html).
