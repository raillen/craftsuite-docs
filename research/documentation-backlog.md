# Backlog de documentação — cobertura e lacunas

Atualizado em 30/11/2026 · v0.3. Esta tabela é permanente e deve ser revisada a cada iteração. Ela mede documentação, não implementação dos projetos. "Parcial" significa que há material escrito, mas faltam entregáveis definidos. "Pendente" significa que a frente ainda não foi desenvolvida suficientemente. "Documentado" não significa código testado.

## Cobertura atual e próximos entregáveis

| ID | Prioridade | Área | Estado | O que ainda precisa adicionar |
|---|---|---|---|---|
| DOC-01 | P0 | Enciclopédia geométrica | Parcial | Código executável/testes de sweeps, lofts, bevel, CSG, SDF, Dual Contouring e remesh |
| DOC-02 | P0 | Seeds e amostragem | Parcial | Golden vectors, testes de distribuição e Poisson geodésico |
| DOC-03 | P0 | GLSL e texturas | Parcial | Shaders completos compiláveis, testes de tileability, galeria renderizada |
| DOC-04 | P0 | Materiais PBR | Parcial | Fichas por material: madeira, pedra, metal, tecido, vidro, pele, cabelo, folhas; mapas e parâmetros |
| DOC-05 | P0 | PropCraft | Parcial | Especificações individuais de móveis, eletrônicos, recipientes, indústria, ferragens e objetos urbanos |
| DOC-06 | P0 | PolyCraft | Parcial | Famílias arquitetônicas, interiores, telhados complexos, gramáticas e exemplos por arquétipo |
| DOC-07 | P0 | FloraGen | Parcial | Atlas botânico por espécie, coníferas, palmeiras, flores, frutos, aquáticas, gramíneas e vento |
| DOC-08 | P0 | CharsCraft — cabelo | Parcial | Biblioteca de penteados, guias de tranças/cachos/coques/afro, atlas e comparação cards/solid |
| DOC-09 | P0 | CharsCraft — corpo | Parcial | Anatomia de rosto, mãos, pés, proporções, topologia e deformações por pose |
| DOC-10 | P0 | CharsCraft — vestuário | Parcial | Moldes por roupa, costuras, fitting, dobras, colisões, rig e acessórios |
| DOC-11 | P1 | Água e ambientes | Parcial | Shaders completos, FFT, fluidos, terreno, atmosfera, erosão, cáusticas e demos |
| DOC-12 | P1 | Direção artística | Parcial | Guias por estilo, paletas, referências visuais licenciadas e comparação dos quatro projetos |
| DOC-13 | P1 | UV, baking e exportação | Parcial | Implementação de bake, MikkTSpace, GLB/VRM, KTX2 e round-trip em engines |
| DOC-14 | P1 | LOD e desempenho | Parcial | Benchmarks reais, comparações CPU/GPU, memory/draw calls e cenas densas |
| DOC-15 | P1 | WebGL2/WebGPU/WASM | Pendente | Arquitetura por backend, workers, compute, memória, limites e compatibilidade |
| DOC-16 | P1 | QA e evidências | Parcial | Matriz executada, snapshots reais, datasets autorizados e antes/depois |
| DOC-17 | P1 | Referências e licenças | Parcial | Auditoria de links, versões, dependências transitivas e fontes visuais |
| DOC-18 | P2 | Integração CraftSuite | Parcial | Contratos formais, biblioteca compartilhada, composição de cenas, exemplos e migração |
| DOC-19 | P2 | API/MCP para agentes | Parcial | Contratos de comandos, schemas, introspecção, erros, exemplos e testes headless |
| DOC-20 | P2 | Galeria e demos | Pendente | Demos estáticas/interativas autocontidas, imagens licenciadas, metadados e alternativas textuais |

## Entregas desta versão

[Construção de malhas](algorithms-mesh.md), [Seeds e distribuição](algorithms-sampling.md), [GLSL](algorithms-glsl.md), [Água Gerstner](algorithms-water.md), [LOD e otimização](algorithms-lod.md). Exemplos e equações são referência didática; não foram compilados ou integrados nos produtos. Tema claro padrão e seleção de tema escuro opcional são recursos do site, não dos geradores.

## Ordem sugerida de continuidade

P0: material PBR por família e especificações dos modelos por projeto, além de exemplos executáveis. P1: galeria visual com evidência, exportação, backend GPU e benchmarks. P2: integração e API para agentes. A ordem é proposta; ajustar segundo necessidades do usuário e estado real dos projetos.

## Política de manutenção

Manter IDs estáveis; não apagar lacunas concluídas, mudar estado e vincular evidência. Atualizar esta página e o changelog em cada revisão. Diferenciar pesquisas escritas, exemplos testados e implementação nos produtos. Sempre trazer tabela de lacunas na resposta de entrega. [Roadmap técnico](roadmap.md) é separado deste backlog editorial.
