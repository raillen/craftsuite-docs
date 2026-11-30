# Evidência de exportação — GLB, Khronos Validator e round-trip

v0.9.6 · 30/11/2026. Escopo: cinco fixtures estáticas sintéticas da documentação. [Atlas](visual-atlas.md) · [Matriz de exportação](export-matrix.md).

## Implementação e arquivos

O [serializador](assets/glb.mjs) escreve GLB 2.0 com JSON e BIN alinhados a quatro bytes, little-endian, POSITION/NORMAL float32 e índices uint32, material PBR constante, scene/node/mesh e bounds. O leitor de referência aceita somente a estrutura que esse exportador gera; não é parser geral de arquivos externos nem deve receber dados não confiáveis em produção.

| Validação | Procedimento |
|---|---|
| estrutural | [testes de malha](reference-kernel.md), round-trip de bytes e posições |
| padrão | Khronos glTF Validator 2.0.0-dev.3.10, relatório por fixture |
| importação independente | Three.js 0.180.0 GLTFLoader, triângulos, vértices e bounds |
| visuais | projeções SVG calculadas, sem render PBR |

[Resultados gerados no CI](assets/fixtures/validation.json) · [manifesto geométrico](assets/fixtures/manifest.json). O arquivo validation.json permanece com status not-run no build local até a etapa de validação externa. A aprovação não implica compatibilidade de todos os recursos glTF. Consulte [especificação glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) e [Khronos Validator](https://github.com/KhronosGroup/glTF-Validator).

## Matriz de evidências e limites

| Alvo | Escopo | Status |
|---|---|---|
| Leitor próprio | fixtures estáticas | teste Node |
| Khronos Validator | 5 GLB sintéticos | gate CI, consultar relatório |
| Three.js GLTFLoader | 5 GLB sintéticos, geometria | gate CI, consultar relatório |
| PolyCraft r128 | export nativo de edifícios | script existente, execução visual pendente |
| FloraGen r128 | export nativo e materiais de vegetação | testes históricos de asset GLB, round-trip externo pendente |
| CharsCraft | rig, morphs, hair cards, VRM | pendente |
| Blender | import/export por versão | pendente |
| Godot | import por versão e materiais | pendente |
| Unity | importador definido e animações | pendente |
| Unreal | importador definido e escala | pendente |

Nenhuma validação de engines acima foi inventada. Para Blender headless: fixar versão, importar GLB, medir bounds e triângulos, reexportar GLB, validar; para Godot/Unity/Unreal usar ambiente e plugin fixados, capturar logs e comparar. Para rig/skin/morphs, imagens, KTX2 e extensões, adicionar fixtures específicas. Não concluir suporte só com GLB estático.

