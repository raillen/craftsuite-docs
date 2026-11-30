# Atlas visual — malhas calculadas e referências de produto

v0.9.2 · 30/11/2026. Os arquivos do atlas são gerados no build a partir de malhas sintéticas originais, não screenshots de PropCraft, PolyCraft, FloraGen ou CharsCraft.

| Fixture | Geometria | Vistas | Download |
|---|---|---|---|
| Cadeira | montagem de caixas | [SVG](assets/fixtures/chair.svg) | [GLB](assets/fixtures/chair.glb) |
| Barril | revolução fechada | [SVG](assets/fixtures/barrel.svg) | [GLB](assets/fixtures/barrel.glb) |
| Casa | volume e cobertura prismática | [SVG](assets/fixtures/house.svg) | [GLB](assets/fixtures/house.glb) |
| Árvore | grafo de sweeps circulares | [SVG](assets/fixtures/tree.svg) | [GLB](assets/fixtures/tree.glb) |
| Cabelo | feixe de mechas sólidas | [SVG](assets/fixtures/hair.svg) | [GLB](assets/fixtures/hair.glb) |

![Cadeira: vistas calculadas da fixture](assets/fixtures/chair.svg)
![Casa: vistas calculadas da fixture](assets/fixtures/house.svg)
![Árvore: vistas calculadas da fixture](assets/fixtures/tree.svg)
![Mechas: vistas calculadas da fixture](assets/fixtures/hair.svg)
![Barril: vistas calculadas da fixture](assets/fixtures/barrel.svg)

[Manifesto geométrico](assets/fixtures/manifest.json) apresenta vértices, triângulos, bounds, volume assinado, bytes e erro de round-trip. As projeções SVG mostram a topologia (painter's algorithm simplificado), não iluminação PBR nem ocultação perfeita. Componentes fechados podem se interpenetrar; não alegar sólido unificado ou ausência de colisão.

## Produtos reais e evidência

Consulte os links de origem, sem incorporar imagens sem verificar licença: [PropCraft](https://github.com/raillen/propcraft), [PolyCraft](https://github.com/raillen/polycraft), [FloraGen](https://github.com/raillen/flora-gen), [CharsCraft](https://github.com/raillen/charscraft). [Inventário de revisões e CI](product-evidence.md). PropCraft ainda está em especificação no snapshot. Não criar renders fictícios dos produtos.

## Critérios de um atlas real

Por família: revisão, receita, seed, estilo, LOD, câmera, luz, engine, formato, licença, data, vistas front/lateral/traseira/topo/3-4, clay/PBR/wireframe, métricas e problemas. Para personagens incluir pose e rig; vegetação incluir estação e vento; arquitetura incluir interior e cobertura; props incluem partes móveis. Antes/depois exigem mesma receita e câmera. O atlas sintético serve como fixture de ensino e export, não como evidência artística. [Direção artística](art-composition.md).
