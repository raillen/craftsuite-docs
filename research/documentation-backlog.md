# Backlog de documentação — cobertura e lacunas

Atualizado em 30/11/2026 · v0.9. O backlog editorial é permanente: todas as seis etapas v0.4–v0.9 receberam capítulos. Isso não significa que todos os algoritmos, assets, engines ou geradores tenham sido implementados/testados. "Parcial" indica cobertura escrita com entregáveis pendentes; "Documentado" indica a frente inicial entregue, ainda expansível. Gates de implementação pertencem ao roadmap técnico.

| ID | Prioridade | Área | Estado | O que ainda precisa adicionar |
|---|---|---|---|---|
| DOC-01 | P0 | Enciclopédia geométrica | Parcial | Implementações executáveis de sweeps, lofts, bevel, CSG, SDF, Dual Contouring e remesh; testes em produtos |
| DOC-02 | P0 | Seeds e amostragem | Parcial | Poisson geodésico, testes estatísticos extensos, paridade CPU/GPU |
| DOC-03 | P0 | GLSL e texturas | Parcial | Shader libraries completas por material, testes em drivers reais, mapas PBR renderizados |
| DOC-04 | P0 | Materiais PBR | Parcial | Amostras renderizadas por receita, baking real, presets validados |
| DOC-05 | P0 | PropCraft | Parcial | Fichas individuais com schema e fixtures de cada objeto, renders e medições |
| DOC-06 | P0 | PolyCraft | Parcial | Regras de cada arquétipo e cobertura, fixtures de interiores e comparação com código atual |
| DOC-07 | P0 | FloraGen | Parcial | Fichas botânicas por espécie com fontes, folhas/flores/vento e renders |
| DOC-08 | P0 | CharsCraft — cabelo | Parcial | Guias por penteado com atlas e testes reais de colisão/silhueta |
| DOC-09 | P0 | CharsCraft — corpo | Parcial | Topologia e anatomia em profundidade, poses reais e morphs |
| DOC-10 | P0 | CharsCraft — vestuário | Parcial | Moldes individuais, fitting, dobras e colisões em poses |
| DOC-11 | P1 | Água e ambientes | Parcial | FFT/fluidos/erosão/atmosfera executáveis, demos GPU e integração |
| DOC-12 | P1 | Direção artística | Parcial | Renders reais por estilo, avaliação artística, imagens com licença específica |
| DOC-13 | P1 | Exportação | Parcial | Round-trip real por versão de engine, VRM, KTX2, UV e bake |
| DOC-14 | P1 | LOD e desempenho | Parcial | Benchmarks reais CPU/GPU/memória nos quatro geradores |
| DOC-15 | P1 | WebGL2/WebGPU/WASM | Documentado (guia inicial) | POCs de backends, profiling e matriz de dispositivos; guias iniciais entregues |
| DOC-16 | P1 | QA e evidências | Parcial | Matriz executada nos produtos, capturas autorizadas e comparações |
| DOC-17 | P1 | Referências e licenças | Parcial | Auditoria ampla de links, versões, dependências e imagens |
| DOC-18 | P2 | Integração CraftSuite | Parcial | Adoção de contratos pelos produtos, migradores, cenas e testes |
| DOC-19 | P2 | API/MCP | Parcial | Servidor real, schemas de domínio, testes headless, segurança |
| DOC-20 | P2 | Galeria e demos | Parcial | Renders dos produtos, galeria PBR e demos GPU; laboratório CPU entregue |

## Versões e evidência

| Versão | Entrega | Evidência nesta revisão |
|---|---|---|
| v0.4 | [Catálogo de materiais](material-catalog.md), 32 receitas e fichas por família | pesquisa, parâmetros e SVG original |
| v0.5 | [Direção artística](art-direction.md), 6 perfis e paletas | guia e SVG original |
| v0.6 | [Props](spec-props.md), [Arquitetura](spec-buildings.md), [Flora](spec-flora.md), [Personagens](spec-characters.md) | especificações propostas |
| v0.7 | [Backends](gpu-architecture.md), [ambientes](environment-advanced.md), [export](export-matrix.md) | arquitetura e arquivos shader |
| v0.8 | [Demos](demo-gallery.md), [validação](validation-suite.md) | código de referência, testes e microbenchmark CPU no CI |
| v0.9 | [Contratos](integration-contracts.md), [cenas](integration-scenes.md), [API/MCP](agent-api.md), [playbook](agent-workflow.md) | schemas, exemplos sintéticos e pacotes de contexto |

Não inventar benchmark de produto: consultar execução CI para resultados dos testes e microbenchmark. A documentação não autoriza alteração nos repositórios irmãos. Próxima prioridade: DOC-03/04 (material e baking testado), DOC-05 a DOC-10 (fixtures e renders), DOC-13/14/16 (round-trip e benchmarks reais). Manter IDs e evidências a cada revisão, e repetir tabela de lacunas em cada entrega.
