# Craft Core — arquitetura, decisões e roadmap

Revisão 30/11/2026. Proposta incremental, não reescrita nem confirmação de adoção.

![Arquitetura compartilhada](assets/pipeline.svg)

Extrair somente primitivas comprovadas e contratos estáveis. Não exigir monorepo nem migrar de uma vez. Preservar receitas legadas, seeds, UI e testes. Camadas: contracts, random, math, curves, geometry (primitives/sweep/loft/bevel/boolean/sdf/remesh), spatial (BVH/collision/connectors), materials (GLSL/noise/procedural/baking), art-styles, optimization, exporters, validation, three-adapter, agent-api. Domínio não depende de UI ou GPU; adaptadores processam MeshData serializável.

## Backlog inicial

| ID | Prioridade | Escopo | Aceite inicial |
|---|---|---|---|
| CORE-01 | P0 | AssetRecipe e MeshData | Schema versionado e serializável |
| CORE-02 | P0 | Seeds/sub-seeds | Determinismo e migração |
| CORE-03 | P0 | Validação semântica | Diagnósticos tipados |
| CORE-04 | P0 | Sweep, loft, bevel | Reutilização em duas famílias |
| CORE-05 | P0 | Manifold + Three.js | Prova de robustez e custo |
| PROP-01 | P0 | Cadeira, barril, monitor | Apoio, UV e GLB |
| POLY-01 | P0 | Famílias arquitetônicas | Preservar receitas/hashes |
| FLORA-01 | P0 | Pipeline botânico | Compatibilidade V1–V10 |
| CHAR-01 | P0 | Clumps/franja | Vistas e cobertura |
| QA-01 | P0 | Matriz de seeds | Baseline e regressão |
| MAT-01 | P1 | Materiais PBR | Catálogo comum |
| MAT-02 | P1 | Máscaras e campos | Mapas correlacionados |
| MAT-03 | P1 | Baking triplanar UV | Fidelidade GLB |
| EXP-01 | P1 | xatlas/MikkTSpace/glTF Transform | UV e export válido |
| EXP-02 | P1 | meshoptimizer/round-trip | LOD medido |
| POLY-02 | P1 | Straight Skeleton | Coberturas L/T/U |
| FLORA-02 | P1 | Junções adaptativas | UV/normal sem fendas |
| CHAR-02 | P1 | Mechas sólidas/cards | Silhueta consistente |
| CHAR-03 | P1 | Fitting/corretivos | Poses sem bleed |
| POLY-03 | P2 | Shape Grammar | Fachadas consistentes |
| FLORA-03 | P2 | Crescimento auto-organizado | Espécie reconhecível |
| FLORA-04 | P2 | Órgãos e impostores | Atlas multidirecional |
| CHAR-04 | P2 | Moldes/relaxação | Costuras e folga |
| CHAR-05 | P2 | Morphs/VRM/spring bones | Export facial e rig |
| ART-01 | P2 | Estilos compartilhados | Coerência entre assets |
| RENDER-01 | P2 | Render fotográfico | Comparação visual |
| CORE-06 | P3 | Integração de cenas | Escala e conectores |
| GPU-01 | P3 | Compute/WebGPU | Ganho medido vs CPU |

Estado inicial: todos são propostas/experimentos, alguns consolidam funcionalidades existentes. Não marcar concluído sem evidência. P0 precede expansão de catálogo. Sugestão de esforço (não medição): geometria/silhueta 30%, materiais 25%, domínio 20%, exportação 15%, render 10%.

## Contrato de evolução

Cada pesquisa acrescenta data, revisão de código, fonte primária, algoritmo, hipótese, alternativa, riscos/licença, experimento, critérios de aceitação e resultado. Alterações de código devem ocorrer no repositório do produto, respeitando AGENTS.md local. Não usar este site como prova de que uma feature existe.

## Priorização de referências

Ordem qualitativa da pesquisa anterior (sem benchmark): Infinigen, Manifold, Material Maker, three-mesh-bvh, meshoptimizer, xatlas-three, GLSL Studies, glTF Transform, MaterialX, HairMesh, MPFB2, EZ-Tree, SeedThree, Straight Skeleton, GarmentCode, HairDeck, PositionBasedDynamics, three-gpu-pathtracer, libigl, glTF Validator. A ordem serve para triagem, não pontuação objetiva.

## Próximas iterações

1. Auditoria de links, licenças, imagens e versões fixadas por commit.
2. Matriz de experimentos por projeto com resultados comparativos reais.
3. Galerias antes/depois com autorização de publicação e metadados.
4. Indexação de referências por tecnologia, licença e nível de adoção.
5. Revisão periódica dos snapshots e registro de decisões.

## Backlog editorial

O [backlog de documentação](documentation-backlog.md) acompanha lacunas de pesquisa separadamente das tarefas de implementação CORE, PROP, POLY, FLORA e CHAR. Atualizar a cada entrega.

## Integração v0.9

[Contratos](integration-contracts.md) · [Composição](integration-scenes.md) · [API/MCP](agent-api.md) · [Playbook](agent-workflow.md). O [backlog editorial](documentation-backlog.md) separa cobertura da documentação de execução dos produtos. Nenhum servidor MCP ou integração foi implantado por esta revisão.

## Marco v1.0

[Consolidação](release-1.md) e [contratos por gerador](generator-contracts.md) atualizam o plano com diferenças reais; [evidência](product-evidence.md) registra baselines. A existência de um MCP no PolyCraft significa que a evolução deve partir da interface vigente, não duplicá-la. As propostas restantes continuam no [backlog](documentation-backlog.md).
