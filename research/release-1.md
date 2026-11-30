# CraftSuite Docs v1.0 — consolidação técnica e científica

30/11/2026. Versão de referência da base documental; não release dos quatro geradores. A pesquisa permanece viva. Este marco reúne as etapas v0.9.1 a v0.9.6 e preserva páginas anteriores, Light Mode padrão, Markdown canônico e contexto para agentes.

| Etapa | Entrega | Evidência |
|---|---|---|
| v0.9.1 | [Biblioteca GLSL](shader-library.md) | 32 presets, 12 campos, seis canais e laboratório WebGL2 |
| v0.9.2 | [Atlas visual](visual-atlas.md) | 5 fixtures sintéticas, projeções e GLBs |
| v0.9.3 | [Contratos por gerador](generator-contracts.md) | 4 schemas de pesquisa, exemplos e comparação com snapshots |
| v0.9.4 | [Núcleo executável](reference-kernel.md) | box, sweep, lathe, merge, inspeção e GLB |
| v0.9.5 | [Evidências dos produtos](product-evidence.md) | CI histórico e baseline isolada quando executada |
| v0.9.6 | [Exportação](export-evidence.md) | Khronos e Three.js para fixtures estáticas |
| v1.0 | consolidação | índice, manifesto, pacotes, testes, backlog e histórico |

## Critério de leitura

Pesquisa proposta não equivale a implementação no produto. Exemplo executável não equivale a produção. Teste estrutural não equivale a qualidade artística. Evidência histórica não equivale a nova execução. Não fazer ranking com workloads distintos. Links de fonte devem indicar revisão quando possível. Os relatórios gerados em build são dados, não promessas; status not-run/blocked/failed deve permanecer visível.

## Para agentes

Começar pelo [playbook](agent-workflow.md), [contratos por gerador](generator-contracts.md), diagnóstico e pacote Markdown do projeto. Consultar [backlog](documentation-backlog.md) e [roadmap](roadmap.md), preservar APIs existentes e verificar versão Three.js antes de portar exemplos. Não misturar PRNGs, formatos de seed, rotações ou estilos. Não editar projetos irmãos sem tarefa explícita.

## Evidências e manutenção

[Relatório de mapas](assets/materials/maps/report.json), [atlas GLB](assets/fixtures/manifest.json), [validação GLB](assets/fixtures/validation.json), [baseline de produtos](assets/product-baseline.json), [microbenchmark CPU](assets/reference-benchmark.json). Relatórios são gerados no CI; build local sem etapas externas apresenta placeholders explícitos. Para novas iterações, manter IDs e fontes, adicionar fixtures específicas e capturas autorizadas, verificar licenças e atualizar tabela permanente.

## Limitações que permanecem

Ainda faltam renders reais de todos os produtos, shader BRDF/PBR completo por material, CSG/SDF robustos, fitting e rig avançados, comparação antes/depois, testes multi-engine e GPU em dispositivos reais. PropCraft não tem aplicação no snapshot; CharsCraft não tem CI/lock observado. A v1.0 consolida documentação, não declara o encerramento de pesquisa nem implementação integral de todas as lacunas.

