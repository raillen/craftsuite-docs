# CraftSuite Docs

Base viva de pesquisa em geração procedural de assets 3D para jogos, arte e agentes de código. Revisão inicial: 30/11/2026.

## Comece por aqui

| Projeto | Escopo | Diagnóstico inicial |
|---|---|---|
| [PropCraft](propcraft.md) | Objetos e mobiliário | Fundação planejada, sem aplicação no snapshot |
| [PolyCraft](polycraft.md) | Edifícios e arquitetura | Geradores modulares, encaixes e materiais |
| [FloraGen](flora-gen.md) | Vegetação | Árvores V1–V10, arbustos, LOD e materiais |
| [CharsCraft](charscraft.md) | Personagens | Anatomia, roupas, cabelo, rig e animação |

## Pesquisa transversal

- [Geometria e algoritmos](geometry.md): primitivas, CSG, SDF, sweeps, topologia e LOD.
- [GLSL e materiais](materials.md): noise, PBR, baking e shaders.
- [Água e ambientes](water.md): ondas, fluidos, terrenos, atmosfera.
- [Exportação, arte e qualidade](quality.md): validação, interoperabilidade, performance e regressão visual.
- [Arquitetura compartilhada e roadmap](roadmap.md): contratos, decisões, experimentos e prioridades.
- [Catálogo de fontes](references.md): repositórios, artigos, demos e licenciamento.

![Pipeline conceitual CraftSuite](assets/pipeline.svg)

## Princípios

Qualidade começa na silhueta, continua na topologia, nos materiais e na coerência semântica e termina na exportação. A seed deve reproduzir uma receita na mesma versão do gerador; não prometer compatibilidade entre versões sem testes. Distinguir geração de malha de shaders de aparência, e prévia de asset exportável.

## Como usar esta base

Os documentos são recomendações de pesquisa, não declarações de que as funcionalidades foram implementadas. Cada experimento precisa de evidência visual, testes, comparação de orçamento e revisão de licença. Os snapshots são históricos; consulte o código atual antes de executar mudanças. Agentes podem usar [llms.txt](llms.txt), [conteúdo integral](llms-full.txt) e os arquivos Markdown diretamente. A documentação pública não contém cópias de código privado. Links a repositórios privados requerem autorização.

## Limites

Análise anterior baseada em README, árvore de arquivos e inspeção seletiva de código. Não houve compilação, auditoria completa de licenças ou avaliação visual em execução. Diagramas são originais e esquemáticos; não são resultados renderizados. Referências externas são pontos de partida, não dependências aprovadas.

## Laboratórios técnicos v0.2

- [PropCraft: modelagem paramétrica](prop-lab.md)
- [PolyCraft: gramáticas e coberturas](poly-lab.md)
- [FloraGen: crescimento e impostores](flora-lab.md)
- [CharsCraft: cabelos híbridos](hair-lab.md)
- [CharsCraft: anatomia, vestuário e rig](character-lab.md)
- [Craft Core: contratos e geometria](core-lab.md)
- [Craft Materials: baking PBR](baking-lab.md)
- [Protocolo de benchmarks](benchmark-lab.md)

Todos os laboratórios são propostas de experimentos; não relatam implementações já aprovadas.

- [Registro de dependências e licenças](dependencies.md): verificação pontual das principais bibliotecas.

## Enciclopédia v0.3 e próximos passos

[Malhas e curvas](algorithms-mesh.md) · [Seeds e amostragem](algorithms-sampling.md) · [GLSL](algorithms-glsl.md) · [Água Gerstner](algorithms-water.md) · [LOD e otimização](algorithms-lod.md).

Consulte sempre o [backlog de documentação](documentation-backlog.md) para saber quais assuntos ainda precisam ser adicionados. Exemplos originais são didáticos, não testes executados nos produtos.

## Versões v0.4–v0.9

### v0.4 — Enciclopédia de materiais
- [Catálogo de materiais](material-catalog.md)
- [Madeira, pedra e construção](materials-surfaces.md)
- [Metais, polímeros e vidro](materials-hard.md)
- [Tecidos, pele, cabelo e flora](materials-organic.md)
- [Receitas e portabilidade](materials-recipes.md)

### v0.5 — Direção artística
- [Linguagem e estilos](art-direction.md)
- [Paletas e iluminação](art-palette.md)
- [Atlas e composição](art-composition.md)

### v0.6 — Especificações de modelos
- [PropCraft · famílias](spec-props.md)
- [PolyCraft · famílias](spec-buildings.md)
- [FloraGen · atlas botânico](spec-flora.md)
- [CharsCraft · corpo, cabelo e roupas](spec-characters.md)

### v0.7 — Infraestrutura e exportação
- [Arquitetura de backends](gpu-architecture.md)
- [WebGL2 e shaders](gpu-webgl.md)
- [WebGPU e compute](gpu-webgpu.md)
- [WASM, workers e memória](gpu-workers.md)
- [FFT, fluidos e ambientes](environment-advanced.md)
- [Compatibilidade de exportação](export-matrix.md)

### v0.8 — Demos e validação
- [Laboratório interativo](demo-gallery.md)
- [Testes e benchmarks](validation-suite.md)

### v0.9 — Integração e agentes
- [Contratos compartilhados](integration-contracts.md)
- [Composição de cenas](integration-scenes.md)
- [API e MCP](agent-api.md)
- [Playbook de agentes](agent-workflow.md)

[Manifesto de pacotes por projeto](project-bundles.json) contém os quatro Markdown integrais, além do índice LLM. As demos são referências executáveis da documentação e não renders dos produtos. Consulte o [backlog](documentation-backlog.md) para lacunas remanescentes.

## v1.0 — referência executável e evidências

- [Consolidação v1.0](release-1.md)
- [Biblioteca GLSL e mapas](shader-library.md)
- [Atlas e GLBs de referência](visual-atlas.md)
- [Schemas por gerador](generator-contracts.md)
- [Núcleo executável](reference-kernel.md)
- [Evidências dos produtos](product-evidence.md)
- [Validação GLB e round-trip](export-evidence.md)

[Atlas de mapas GLSL](assets/materials/maps/index.html) · [Manifesto de fixtures GLB](assets/fixtures/manifest.json) · [Evidências de produtos](assets/product-baseline.json). Resultados gerados no CI; placeholders locais não são medições. [Backlog](documentation-backlog.md).
