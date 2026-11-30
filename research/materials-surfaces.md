# Materiais — madeira, pedra e construção

v0.4 · 30/11/2026 · receitas de referência, não shaders integrados. [Catálogo](material-catalog.md).

## Madeira

Use coordenada local da peça: x transversal à fibra, y longitudinal. Em madeira de topo, coordenada radial a partir do centro do tronco. Misturar anéis deformados por ruído de baixa frequência, fibras alongadas e nós localizados. Nó altera orientação da fibra, não é apenas mancha circular. Para tábua, derive seed por partId e mantenha continuidade entre faces da mesma peça.

| Preset | Base sRGB sugerida | Roughness inicial | Metal | Estrutura |
|---|---|---:|---:|---|
| Carvalho | #ad8256 / #65462e | .42–.72 | 0 | anéis contrastados, poros |
| Pinho | #d8b37d / #9c7043 | .40–.68 | 0 | anéis largos, nós |
| Nogueira | #76503a / #38291f | .35–.65 | 0 | bandas escuras |
| Madeira pintada | cor de estilo | .35–.75 | 0 | tinta sobre fibra, bordas |
| Bambu | #a6a765 / #6d7941 | .35–.65 | 0 | colmos, nós e fibras |
| Casca | #705747 / #3f352f | .65–.95 | 0 | fissuras longitudinais e placas |

Estrutura: wood = sin(2π*(transverse/period + warp + knotDistortion)); fibra = fBm(x*high,y*low); height = grooveMask*amplitude. Roughness pode correlacionar poros e desgaste, sem pintar brilho no albedo. Escala física proposta: amplitude 0,05–0,5 mm em madeira lixada; casca 1–10 mm, dependendo da espécie. Aplicar normal de microrelevo; geometria apenas para sulcos grandes. Pintura: máscara de convexidade + desgaste seletivo, substrato exposto. Evitar bordas todas igualmente gastas.

## Pedra

| Preset | Campo | Roughness | Detalhe |
|---|---|---:|---|
| Granito | grãos Voronoi + variação mineral | .45–.85 | grãos pequenos, brilho seletivo não metálico |
| Mármore | domain warp + bandas | .2–.65 | veios de largura variável |
| Arenito | estratos + poros | .65–.95 | camadas coerentes na peça |
| Ardósia | laminação + fissuras | .45–.85 | anisotropia geométrica por clivagem |
| Basalto | células, poros e fratura | .6–.95 | tom escuro sem albedo preto absoluto |
| Concreto | fBm, agregados e poros | .65–.95 | variação de lotes, umidade |

Mármore: v=abs(sin(k*x + warp(p))); máscara veia=1−smoothstep(a,b,v). Misturar veios principais e secundários correlacionados. Não usar metallic para minerais comuns. Fissuras: F2−F1 em Voronoi é máscara aproximada; recorte geométrico para rachaduras que mudam silhueta. Distinguir polido (roughness menor) e natural, sem alterar seed mineral.

## Tijolo, argamassa, reboco, telha

Usar unidades de módulo: largura, altura, junta, stagger. Alternar fileiras, gerar hash por ID da célula após wrap se tileable. Junta tem height rebaixado, roughness e cor diferentes. BrickHeight de [GLSL](algorithms-glsl.md) como ponto de partida. Para alvenaria irregular, clipping de polígonos e bevel em LOD0 ([PolyCraft lab](poly-lab.md)); mapas no LOD distante. Não permitir juntas atravessando janela ou caixilho.

| Material | Parâmetros | Roughness | Aceite |
|---|---|---:|---|
| Tijolo | módulo, junta, stagger, chanfro, lote | .65–.9 | periodicidade e juntas coerentes |
| Argamassa | rebaixo, grão, cor | .7–.95 | contraste de altura sem sombra no albedo |
| Reboco | poro, fissura, pintura, descascado | .55–.9 | máscara de substrato |
| Cerâmica | dimensão, esmalte, junta | .2–.65 | clearcoat opcional |
| Telha | perfil, sobreposição, musgo | .45–.9 | orientação pela inclinação |

## Fontes e experimentos

[Material Maker](https://github.com/RodZill4/material-maker), [Procedural Tileable Shaders](https://github.com/tuxalin/procedural-tileable-shaders), [Infinigen](https://github.com/princeton-vl/infinigen), [Filament](https://google.github.io/filament/notes/material_properties.html). Fontes de referência, não cópia de shaders. Bake em 256/512/1024 com mesma escala, validar borda tileable, luz giratória e normal. Render lado a lado clay/PBR para separar geometria e material. Comparar aplicação em cadeira, fachada e tronco; sem benchmark de produto nesta versão.
