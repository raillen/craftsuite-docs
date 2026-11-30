# FloraGen — vegetação e morfologia botânica

Revisão: 30/11/2026. Pesquisa e propostas.

## Evidência observada

[Repositório](https://github.com/raillen/flora-gen) · [snapshot d3fbaed](https://github.com/raillen/flora-gen/tree/d3fbaed9d783c56a48e49c01baf1c0f5cd658b54) · [plano mestre com 92 melhorias](https://github.com/raillen/flora-gen/blob/main/docs/pesquisa/relatorio.md) · [entrega de árvores](https://github.com/raillen/flora-gen/blob/main/docs/props/ENTREGA_ARVORES.md). Árvores V1–V10, quatro espécies base e quatro ipês, sete estilos, LOD0–2, vento, flores e sprays baked. Arbustos com seis hábitos e geradores V1–V3. Casas desativadas como produto. Prévia aquática experimental depende do workflow.

[wood-v8.ts](https://github.com/raillen/flora-gen/blob/main/src/generators/vegetation/wood-v8.ts) já implementa smooth union narrow-band e Surface Nets; [vegetation-v6.ts](https://github.com/raillen/flora-gen/blob/main/src/generators/vegetation/vegetation-v6.ts) inclui bake de flores com múltiplas vistas; [sweep.ts](https://github.com/raillen/flora-gen/blob/main/src/generators/vegetation/sweep.ts) usa frames transportados e tubos afunilados. Não sugerir esses elementos como ausentes. Consolidar versões em estágios ortogonais: espécie → grafo → órgãos → estilo → LOD → material → exportação.

## Modelos de crescimento

![Crescimento por atração espacial e LOD](assets/flora.svg)

| Algoritmo | Aplicação |
|---|---|
| Weber–Penn | Parâmetros de ramificação e identidade de espécies |
| L-systems | Regras hierárquicas, filotaxia, flores |
| Space Colonization | Atração por pontos da copa e ocupação do espaço |
| Self-organizing trees | Competição por luz, espaço e dominância |
| Pipe model | Relação de áreas/radialidade entre ramos |
| Rotation minimizing frames | Sweep com orientação estável e UV longitudinal |

Space Colonization: distribuir pontos de atração dentro de volume de copa, associar pontos aos nós próximos, avançar na direção média, remover pontos alcançados e repetir até atingir limite. Aplicar tropismo, competição, ângulos de inserção, prevenção de ciclos e raio de exclusão. Fixar ordem de processamento e sub-seeds. O diagrama é esquemático, não resultado de simulação.

## Estudos e projetos

- [Algorithmic Botany](https://algorithmicbotany.org/papers/) e The Algorithmic Beauty of Plants (1990).
- Weber & Penn, Creation and Rendering of Realistic Trees (1995).
- [Runions et al., Modeling Trees with a Space Colonization Algorithm (2007)](https://doi.org/10.2312/NPH/NPH07/063-070).
- [Palubicki et al., Self-organizing Tree Models (2009)](https://wp.faculty.wmi.amu.edu.pl/Self.html).
- [Computation of Rotation Minimizing Frames (2008)](https://www.microsoft.com/en-us/research/publication/computation-rotation-minimizing-frames/).
- [Billboard Clouds for Extreme Model Simplification (2003)](https://graphics.cs.yale.edu/publications/billboard-clouds-extreme-model-simplification).
- [EZ-Tree](https://github.com/dgreenheck/ez-tree), [SeedThree](https://github.com/SkyeShark/SeedThree), [TreeForge](https://github.com/Kapilthakur1520/treeforge), [Palubicki implementation](https://github.com/julien-riel/palubicki), [Awesome Trees Generation](https://github.com/tommaso-r/awesome-trees-generation), [threejs-worldgen demo](https://askalice.github.io/threejs-worldgen/trees/), [EZ-Tree Toon](https://github.com/pajama-studio/ez-tree-toon), [ProceduralTreeGenerator](https://github.com/mediageni/ProceduralTreeGenerator). Conferir licença e disponibilidade de cada projeto antes da adoção.

## Junções e madeira

Sweep nas regiões simples, campo implícito local nas junções. Experimentar Surface Nets adaptativo e Dual Contouring com costura robusta, UV transfer, normais do gradiente, branch collars, flare da raiz, raios coerentes com a hierarquia e casca alinhada ao fluxo. Validar ausência de ilhas, degraus, fendas e artefatos de UV. Comparar custo contra wood-v8; não substituir sem evidência.

## Órgãos e espécies

| Órgão | Controle |
|---|---|
| Folha | Perfil, nervura, serrilha, curvatura, dobra, pecíolo |
| Pétala | Perfil, afunilamento, ondulação, torção |
| Flor | Corola, estames, disposição |
| Inflorescência | Racemo, panícula, umbela, capítulo, cacho |
| Fruto | Revolução, maturação, segmentação |
| Agulha/espinho | Agrupamento, densidade e orientação |

| Espécie | Identidade morfológica |
|---|---|
| Carvalho | Tronco robusto e copa ampla irregular |
| Salgueiro | Ramos arqueados e pendentes |
| Bétula | Tronco esguio, casca clara |
| Bordo | Ramificação e folhas lobadas características |
| Ipê | Flores em cachos, sazonalidade, folhas palmadas |
| Araucária | Andares radiais |
| Pinheiro | Silhueta cônica, agulhas |
| Palmeira | Estipe e coroa apical |
| Bambu | Colmos com nós, agrupamento |
| Jabuticabeira | Frutos no tronco e galhos |
| Costela-de-adão | Recortes e fenestrações |

Expansões: samambaias, ervas, trepadeiras, cactos, suculentas, gramíneas, aquáticas, flores e pomar conforme roadmap. Reconhecer espécie pela silhueta antes de aplicar cor.

## LOD e materiais

LOD0: folhas/órgãos e junções detalhadas. LOD1: sprays e subconjunto determinístico de ramos. LOD2: atlas/billboard clouds; LOD3 opcional octahedral impostor, normal e profundidade. O bake de flores existente já suporta vistas; ampliar com comparação de ângulos e erro de silhueta. Evitar popping, overdraw e halos alpha. Preservar fluxo de casca, translucência foliar, alpha coverage e coerência sazonal; exportar vento como contrato separado se não for portável em GLB.

## Experimentos

| ID | Prioridade | Aceite |
|---|---|---|
| FLORA-01 | P0 consolidar pipeline | Presets/receitas legadas, espécie/estilo/LOD independentes |
| FLORA-02 | P1 junções locais | Comparar continuidade, UV, custo e triângulos |
| FLORA-03 | P2 crescimento auto-organizado | Copa reconhecível, conectividade, sem galhos flutuantes |
| FLORA-04 | P2 órgãos e impostores | Atlas, alpha, múltiplos ângulos, transições LOD |
| FLORA-05 | P1 botânica por silhueta | Matriz idade, estação, saúde, espécies, seeds |

[Qualidade e orçamento](quality.md) · [Geometria](geometry.md) · [Materiais](materials.md).

## Aprofundamento v0.2

[Laboratório de crescimento e impostores](flora-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

## Aprofundamento v0.4–v0.9

[Atlas de modelos](spec-flora.md). Ver também [backlog editorial](documentation-backlog.md).
