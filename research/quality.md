# Qualidade, estilos, renderização e exportação

Revisão 30/11/2026. Metas propostas, não benchmarks executados.

## Direção artística

Estilo deve afetar geometria, não só shader: Cozy/Stylized HQ (formas arredondadas e proporções expressivas), Hand Painted Fantasy (paleta e microdetalhes pintados), Low Poly Faceted (silhueta e normais planas), Retro PS1/N64 (quantização e texturas reduzidas), Voxel/Blocky (formas discretas), Toon Fantasy (massas, faixas de luz, contorno). Perfil compartilhado: geometryDetail, bevelScale, silhouetteExaggeration, normalMode, textureFrequency, palette, roughnessRange, outlineStrength, shadowSteps, lodPolicy.

Viewport rápido e render fotográfico opcional: [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer), [Three.js](https://github.com/mrdoob/three.js), [postprocessing](https://github.com/pmndrs/postprocessing), [Poly Haven HDRIs](https://polyhaven.com/hdris) (CC0 indicado). Iluminação IBL/HDRI, sombras de contato, ACES e saída sRGB; comparar luz fixa. Não confundir iluminação bonita com geometria de qualidade.

## Exportação

Malhas → validação → UV unwrap/atlas → baking → LOD → compressão → GLB → validação e reimportação. Manter escala em metros, pivô, nomes, hierarquia, conectores, skinning, animações e materiais. OBJ não preserva rig e shaders; glTF possui extensões com suporte variável; informar fallback.

- [glTF Transform](https://github.com/donmccurdy/glTF-Transform)
- [meshoptimizer](https://github.com/zeux/meshoptimizer)
- [xatlas-three](https://github.com/repalash/xatlas-three)
- [MikkTSpace](https://github.com/mmikk/MikkTSpace)
- [Basis Universal](https://github.com/BinomialLLC/basis_universal)
- [KTX Software](https://github.com/KhronosGroup/KTX-Software)
- [glTF Validator](https://github.com/KhronosGroup/glTF-Validator)
- [glTF spec](https://github.com/KhronosGroup/glTF)

## Budgets geométricos propostos

Triângulos por asset; não são medições nem limites universais. Hair budget incluído no personagem quando completo.

| Asset | LOD0 | LOD1 | LOD2 |
|---|---:|---:|---:|
| Prop pequeno | 500–3.000 | 200–1.000 | 50–300 |
| Móvel detalhado | 3.000–15.000 | 1.000–5.000 | 300–1.500 |
| Casa pequena | 10.000–40.000 | 4.000–15.000 | 1.000–5.000 |
| Edifício complexo | 30.000–100.000 | 10.000–35.000 | 3.000–10.000 |
| Árvore | 15.000–50.000 | 4.000–15.000 | 500–4.000 |
| Arbusto | 2.000–12.000 | 500–3.000 | 100–800 |
| Personagem completo | 15.000–45.000 | 6.000–18.000 | 2.000–7.000 |
| Cabelo estilizado | 2.000–10.000 | 800–4.000 | 200–1.000 |

![Orçamentos ilustrativos e alocação sugerida](assets/budgets.svg)

## Métricas e regressões

| Categoria | Medição |
|---|---|
| Integridade | NaN, índice inválido, degeneradas |
| Topologia | Bordas abertas inesperadas, componentes, non-manifold |
| Silhueta | IoU de máscaras, diferença entre LODs em ângulos fixos |
| Colisão | Penetrações não permitidas e encaixes |
| Anatomia | Landmarks, pesos normalizados, poses e cobertura |
| Botânica | Conectividade e órgãos ancorados |
| UV | Distorção, overlaps não previstos, densidade |
| Materiais | Correlação de mapas e fidelidade |
| Performance | CPU, GPU frame time, p50/p95, memória, draw calls, overdraw |
| Exportação | Validação, round-trip, dimensões, clips, cor |

Ferramentas: [Playwright](https://github.com/microsoft/playwright), [fast-check](https://github.com/dubzzz/fast-check), [pixelmatch](https://github.com/mapbox/pixelmatch). Usar mesma resolução, seed, câmera, exposição e luz. Capturar frente, lateral, costas, topo, 3/4, wireframe, clay, PBR; poses para personagens e estações para vegetação. Testar seeds extremas e aleatórias em lotes; registrar revisão, hardware e navegador. Comparar renders e realizar avaliação artística humana. Diferenciar baseline de aprovação artística.

## Aprofundamento v0.2

[Protocolo de benchmarks e regressão](benchmark-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

## Enciclopédia v0.3

[LOD e otimização](algorithms-lod.md).

## Aprofundamento v0.4–v0.9

[Arte](art-direction.md) · [Exportação](export-matrix.md) · [Validação](validation-suite.md). Ver também [backlog editorial](documentation-backlog.md).
