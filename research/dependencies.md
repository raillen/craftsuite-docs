# Registro de dependências e licenças

Verificação pontual em 30/11/2026 por metadados GitHub e, quando indicado, README/cabeçalho de código. Não é auditoria jurídica, de segurança ou transitiva. Nenhum pacote foi instalado nos produtos. SPDX representa a indicação do repositório, não necessariamente todos os assets, exemplos e dependências.

| Repositório consultado | SPDX indicado | Estado observado | Uso candidato |
|---|---|---|---|
| [elalish/manifold](https://github.com/elalish/manifold) | Apache-2.0 | não arquivado | CSG WASM |
| [gkjohnson/three-bvh-csg](https://github.com/gkjohnson/three-bvh-csg) | MIT | não arquivado | comparar robustez |
| [gkjohnson/three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) | MIT | não arquivado | consultas espaciais |
| [mapbox/earcut](https://github.com/mapbox/earcut) | ISC | não arquivado | triangulação |
| [AngusJohnson/Clipper2](https://github.com/AngusJohnson/Clipper2) | BSL-1.0 | arquivado | histórico |
| [PolyClipping/Clipper2](https://github.com/PolyClipping/Clipper2) | BSL-1.0 | não arquivado | manutenção atual; avaliar wrapper |
| [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | MIT | não arquivado | LOD |
| [jpcy/xatlas](https://github.com/jpcy/xatlas) | MIT | não arquivado | UV |
| [repalash/xatlas-three](https://github.com/repalash/xatlas-three) | MIT | não arquivado | WASM |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | MIT | não arquivado | GLB |
| [KhronosGroup/glTF-Validator](https://github.com/KhronosGroup/glTF-Validator) | Apache-2.0 | não arquivado | validação |
| [RodZill4/material-maker](https://github.com/RodZill4/material-maker) | MIT | não arquivado | materiais |
| [stegu/psrdnoise](https://github.com/stegu/psrdnoise) | MIT nos shaders | não arquivado | noise |
| [princeton-vl/infinigen](https://github.com/princeton-vl/infinigen) | BSD-3-Clause | não arquivado | geradores; conferir assets |
| [maria-korosteleva/GarmentCode](https://github.com/maria-korosteleva/GarmentCode) | MIT | não arquivado | moldes; conferir datasets |
| [InteractiveComputerGraphics/PositionBasedDynamics](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics) | MIT | não arquivado | constraints |
| [riel-gab/hairmesh](https://github.com/riel-gab/hairmesh) | GPL-3.0 | não arquivado | estudar; revisar antes de copiar |
| [Ctrlmonster/three-octahedral-impostor](https://github.com/Ctrlmonster/three-octahedral-impostor) | MIT | não arquivado | experimental |
| [ektogamat/octahedral-impostor-component](https://github.com/ektogamat/octahedral-impostor-component) | MIT | não arquivado | WebGPU/TSL |

## Notas confirmadas

- Clipper2: o [README original](https://github.com/AngusJohnson/Clipper2/blob/main/README.md) anuncia transferência para PolyClipping e direção C++ only. O wrapper/port JavaScript exige análise própria. BSL-1.0 aqui é Boost Software License, não Business Source License.
- PSRDNoise: GitHub não identificou licença única; o [cabeçalho do shader](https://github.com/stegu/psrdnoise/blob/main/src/psrdnoise2.glsl) indica MIT. O README distingue docs e shaders. [Artigo e suplemento](https://jcgt.org/published/0011/01/02/).
- Não arquivado não significa manutenção ativa, segurança ou compatibilidade. Conferir tags, commits, issues, releases, requisitos e tamanho.

## Gate de adoção

1. Fixar versão/commit e checksum quando aplicável.
2. Ler LICENSE e notices de cada pacote, wrapper, shader, modelo e asset distribuído.
3. Registrar dependências, tamanho, API e alternativas.
4. Executar POC em casos representativos e extremos.
5. Validar desempenho, exportação e regressão antes de aprovar.
6. Registrar decisão e fallback; atualizar a checagem ao mudar versão.

Ver [referências](references.md), [core lab](core-lab.md) e [benchmarks](benchmark-lab.md).
