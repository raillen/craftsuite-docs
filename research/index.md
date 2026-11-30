# CraftSuite Docs

Base viva de pesquisa em geração procedural de assets 3D para jogos, arte e agentes de código. A navegação é organizada por projeto e categoria, nunca por versão de lançamento.

## Escolha um projeto

| Projeto | Escopo | Documentação principal |
|---|---|---|
| [PolyCraft](polycraft.md) | Edifícios, arquitetura e interiores | [Modelos](spec-buildings.md) · [Gramáticas e coberturas](poly-lab.md) |
| [FloraGen](flora-gen.md) | Vegetação e botânica | [Atlas botânico](spec-flora.md) · [Crescimento e LOD](flora-lab.md) |
| [CharsCraft](charscraft.md) | Personagens, cabelo, vestuário e rig | [Modelos](spec-characters.md) · [Cabelo](hair-lab.md) · [Anatomia e roupas](character-lab.md) |
| [PropCraft](propcraft.md) | Objetos, mobiliário e componentes | [Famílias](spec-props.md) · [Modelagem paramétrica](prop-lab.md) |

Abra um projeto na sidebar para encontrar suas categorias de pesquisa. Links marcados com ↗ apontam para capítulos canônicos da biblioteca compartilhada; não são cópias. Cada página de projeto possui download do Markdown integral daquele projeto.

## Biblioteca compartilhada

Técnicas transversais são mantidas uma única vez e referenciadas nos projetos relevantes.

### Geometria e amostragem

- [Geometria e algoritmos](geometry.md)
- [Núcleo geométrico](core-lab.md)
- [Malhas, perfis e curvas](algorithms-mesh.md)
- [Seeds e amostragem](algorithms-sampling.md)
- [Núcleo executável](reference-kernel.md)

### GLSL, texturas e materiais

- [GLSL e materiais](materials.md)
- [Catálogo de materiais](material-catalog.md)
- [Madeira, pedra e construção](materials-surfaces.md)
- [Metais, polímeros e vidro](materials-hard.md)
- [Tecidos, pele, cabelo e flora](materials-organic.md)
- [Receitas e portabilidade](materials-recipes.md)
- [Funções GLSL e texturas](algorithms-glsl.md)
- [Biblioteca GLSL e mapas](shader-library.md)
- [Baking e materiais PBR](baking-lab.md)

### Água e ambientes

- [Água e ambientes](water.md)
- [Água e ondas Gerstner](algorithms-water.md)
- [FFT, fluidos e ambientes](environment-advanced.md)

### Direção artística

- [Linguagem e estilos](art-direction.md)
- [Paletas e iluminação](art-palette.md)
- [Atlas e composição](art-composition.md)

### GPU, WASM e performance

- [Arquitetura de backends](gpu-architecture.md)
- [WebGL2 e shaders](gpu-webgl.md)
- [WebGPU e compute](gpu-webgpu.md)
- [WASM, workers e memória](gpu-workers.md)
- [LOD e otimização](algorithms-lod.md)

### Qualidade, testes e exportação

- [Qualidade e exportação](quality.md)
- [Benchmarks e regressão](benchmark-lab.md)
- [Testes e benchmarks](validation-suite.md)
- [Compatibilidade de exportação](export-matrix.md)
- [Validação GLB e round-trip](export-evidence.md)
- [Evidências dos produtos](product-evidence.md)

### Atlas e demonstrações

- [Laboratório interativo](demo-gallery.md)
- [Atlas e GLBs de referência](visual-atlas.md)

### Integração e agentes

- [Contratos compartilhados](integration-contracts.md)
- [Composição de cenas](integration-scenes.md)
- [Schemas por gerador](generator-contracts.md)
- [API e MCP](agent-api.md)
- [Playbook de agentes](agent-workflow.md)

### Fontes e licenças

- [Fontes e estudos](references.md)
- [Dependências e licenças](dependencies.md)

## Para agentes de código

[llms.txt](llms.txt) segue a mesma estrutura projeto → categoria → documento. [Contexto integral](llms-full.txt), [manifesto](manifest.json), [navegação JSON](navigation.json) e [pacotes por projeto](project-bundles.json) são gerados pelo build. Use o documento específico antes de carregar todo o contexto.

![Pipeline conceitual CraftSuite](assets/pipeline.svg)

## Evidências e limites

[Atlas de mapas GLSL](assets/materials/maps/index.html) · [Manifesto de fixtures GLB](assets/fixtures/manifest.json) · [Baselines](assets/product-baseline.json). Resultados gerados no CI; placeholders locais não são medições. Pesquisa proposta não equivale a funcionalidade implementada. Consulte o snapshot atual antes de editar produtos; exemplos e fixtures sintéticas não são renders reais.

## Manutenção

[O que falta documentar](documentation-backlog.md) · [Roadmap técnico](roadmap.md) · [Histórico e consolidação](release-1.md) · [Changelog completo](https://github.com/raillen/craftsuite-docs/blob/main/CHANGELOG.md).

Versões continuam registradas no changelog e nos documentos para rastreabilidade, mas não organizam a navegação.
