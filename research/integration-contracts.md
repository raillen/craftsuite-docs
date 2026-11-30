# Integração CraftSuite — contratos versionados

v0.9 · 30/11/2026 · especificação proposta, não contrato atualmente implementado nos quatro repositórios. [Craft Core](core-lab.md) · [Roadmap](roadmap.md).

## Camadas

Cada produto mantém domínio e UI próprios. Biblioteca comum expõe tipos, random, math, geometry, spatial, materials, optimization, exporters, validation e adaptadores. Extrair somente funções comprovadas em mais de um domínio, com testes de compatibilidade. Não migrar quatro repositórios simultaneamente.

| Contrato | Responsabilidade |
|---|---|
| AssetRecipe | gerador, versão, seed, estilo, LOD, parâmetros |
| MeshData | buffers, índices, atributos, grupos e semântica |
| Connector | id, tipo, transform local, tolerância e regras |
| MaterialRecipe | id/versão, escala, parâmetros e fallback |
| AssetManifest | referência de arquivo, hash, bounds, slots, warnings |
| SceneRecipe | instâncias, transform, conexões e estilo |
| Diagnostic | código, severidade, componente, mensagem e evidência |

## Schema legível por agentes

[asset-recipe.schema.json](assets/contracts/asset-recipe.schema.json) · [receita de exemplo](assets/contracts/asset-example.json). JSON Schema 2020-12, envelope genérico; parâmetros do produto continuam a exigir schema de domínio. IDs de gerador: propcraft, polycraft, flora-gen, charscraft. generatorVersion e schemaVersion são independentes. seed string evita truncamento de inteiros JS. O exemplo é sintético e não deve ser enviado automaticamente à API real.

Metros, Y para cima, right-handed, transform TRS em ordem definida pelo adaptador, quaternion [x,y,z,w] normalizado. Evitar scale negativo, shear e escala não uniforme em sockets/rig sem tratamento. Manifest informa espaço de coordenadas, pivô, bounds local/world, material slots, LODs, animações, checksums e versão. Malhas com UV/skin/morphs precisam de atributos preservados em adapters.

## Versionamento e migração

- Mudança de envelope: migrador schemaVersion N→N+1, idempotência sobre versão atual.
- Mudança de resultado procedural: generatorVersion, manter algoritmo legado ou migração explícita.
- IDs de materiais e styles estáveis; defaults versionados.
- Cache key inclui receita normalizada, versão do algoritmo, target, backend/precisão quando relevante.
- Hash de arquivo e hash da receita são distintos. Canonicalização formal: [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785), rejeitar NaN/Infinity. Não prometer que JSON.stringify arbitrário é canonicalização.
- Se recipe inválida ou versão desconhecida, diagnóstico tipado; não corrigir silenciosamente.

## Estratégia de rollout

Primeiro pacote contracts e testes de fixtures; depois random e curvas; depois baking/validação; por último operações com dependências WASM e render. Adaptar um gerador de referência por produto, medir regressão e preservar receitas. Não compartilhar estruturas específicas de botânica/anatomia como abstração universal prematura.

[Composição de cenas](integration-scenes.md) · [API e MCP](agent-api.md) · [Fluxo para agentes](agent-workflow.md).
