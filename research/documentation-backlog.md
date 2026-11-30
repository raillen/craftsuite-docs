# Backlog de documentação — cobertura e lacunas v1.0

Atualizado em 30/11/2026. v1.0 consolida a primeira base técnica; não encerra pesquisa. "Parcial" significa que entregas concretas existem, mas o item ainda exige evidência ou expansão. O status de relatórios gerados no CI prevalece sobre hipóteses. A tabela permanece obrigatória a cada entrega.

| ID | Prioridade | Área | Estado | O que ainda precisa adicionar |
|---|---|---|---|---|
| DOC-01 | P0 | Geometria | Parcial | Loft customizado, UV seams, bevel robusto, CSG, SDF, Dual Contouring, remesh e testes de produtos |
| DOC-02 | P0 | Seeds e amostragem | Parcial | Poisson geodésico, estatística e paridade CPU/GPU; preservar UTF-16/UTF-8 e seeds numéricas |
| DOC-03 | P0 | GLSL | Parcial | Campos especializados por receita, BRDF, antialiasing, tileability e drivers/dispositivos reais |
| DOC-04 | P0 | Materiais PBR | Parcial | Baking UV PBR real, AO geométrico, mapas e renders de modelos |
| DOC-05 | P0 | PropCraft | Parcial | Scaffold funcional, fichas/schema nativo por objeto, fixtures e renders |
| DOC-06 | P0 | PolyCraft | Parcial | Coberturas/arquétipos complexos, interiores, comparação de candidatos e export real |
| DOC-07 | P0 | FloraGen | Parcial | Atlas por espécie, fontes botânicas, órgãos, vento, evidências de LOD e render |
| DOC-08 | P0 | CharsCraft cabelo | Parcial | Atlas dos 34 IDs, cards/solid, colisões, hairline e movimento |
| DOC-09 | P0 | CharsCraft corpo | Parcial | Topologia, landmarks, mãos/rosto, poses e morphs reais |
| DOC-10 | P0 | CharsCraft roupas | Parcial | Moldes individuais, fitting, costuras, colisões, evidência em poses |
| DOC-11 | P1 | Ambientes | Parcial | FFT, fluidos, erosão, atmosfera executáveis e GPU |
| DOC-12 | P1 | Direção artística | Parcial | Renders reais dos seis estilos e revisão artística |
| DOC-13 | P1 | Exportação | Parcial | GLBs reais com UV/textura/rig/morphs, VRM/KTX2, Blender/Godot/Unity/Unreal |
| DOC-14 | P1 | Otimização | Parcial | Benchmarks comparativos de candidatos, GPU/memória, Flora/Chars/Props |
| DOC-15 | P1 | Backends | Parcial | POCs WebGPU, WASM, profiling, dispositivos e fallback |
| DOC-16 | P1 | QA | Parcial | Capturas dos produtos, antes/depois, revisão artística e regressões |
| DOC-17 | P1 | Referências | Parcial | Auditoria integral de links, licenças e versões de dependências e imagens |
| DOC-18 | P2 | Integração | Parcial | Adaptadores nativos, migradores e cena real dos quatro |
| DOC-19 | P2 | API/MCP | Parcial | Evoluir MCP existente do PolyCraft, contratos reais dos outros, segurança e testes |
| DOC-20 | P2 | Galeria | Parcial | Renders dos quatro produtos, galeria PBR com luz e geometria, demos GPU avançadas |

## Entregas v0.9.1–v1.0

| Versão | Documento | Evidência |
|---|---|---|
| v0.9.1 | [Shaders](shader-library.md) | 32 presets, 12 campos GLSL, 6 canais, [capturas](assets/materials/maps/index.html) |
| v0.9.2 | [Atlas](visual-atlas.md) | cinco malhas sintéticas e GLBs |
| v0.9.3 | [Schemas](generator-contracts.md) | quatro subsets, exemplos e limites |
| v0.9.4 | [Núcleo](reference-kernel.md) | box, sweep, lathe, merge, inspeção, GLB |
| v0.9.5 | [Evidências](product-evidence.md) | CI histórico e [baseline](assets/product-baseline.json) |
| v0.9.6 | [Exportação](export-evidence.md) | [validação externa](assets/fixtures/validation.json) |
| v1.0 | [Consolidação](release-1.md) | índice, contexto Markdown, testes, backlog |

Próxima prioridade: P0 implementação e evidência específica por produto, sem alterar projetos irmãos por tarefa documental. Não marcar cobertura completa só por quantidade de páginas. PropCraft sem app e CharsCraft sem lock/CI observado são bloqueadores de baseline reproduzível.

## Organização editorial v1.0.1

Sidebar e índice LLM reorganizados por projeto e categoria, com biblioteca transversal canônica. Os 20 IDs e entregáveis técnicos permanecem abertos; esta revisão é de arquitetura da informação, não de implementação dos algoritmos.
