# Integração CraftSuite — composição de cenas

v0.9 · 30/11/2026 · proposta de integração. [Contratos](integration-contracts.md).

## Cena de referência

Uma vila com edifício PolyCraft, mobiliário PropCraft, vegetação FloraGen e personagem CharsCraft. O contrato de cena referencia receitas ou manifests, não depende de objetos Three.js serializados. [scene-example.json](assets/contracts/scene-example.json) contém exemplo sintético e [schema](assets/contracts/scene-recipe.schema.json) descreve envelope.

![Pipeline compartilhado](assets/pipeline.svg)

## Transforms, sockets e hierarquia

Instância contém instanceId, assetId, translation em metros, rotation quaternion e scale positiva. Sockets têm id, role, position, orientation e tolerance. Para conectar B a A: T_B = T_A · socket_A · mateTransform · inverse(socket_B). mateTransform define oposição de normais e folga. Verificar espaços local/world, orientação, escala e pivô. Ciclos proibidos salvo solver específico. Para personagem, socket pode pertencer a joint e requer pose/bind bem definidos.

| Socket | Origem | Destino |
|---|---|---|
| floor-support | edifício | mesa/cadeira |
| wall-mount | edifício | luminária/prateleira |
| terrain/root | ambiente | árvore/arbusto |
| hand-grip | personagem | ferramenta |
| head-wear | personagem | chapéu |
| pipe-port | prop/edifício | conexão tubular |

## Ordenação e constraints

1. Normalizar cena e resolver referências.
2. Gerar asset por recipe e cache key.
3. Aplicar transforms, conectar sockets em ordem topológica.
4. Testar bounds como broad phase; BVH/queries precisas para colisão real.
5. Validar contatos permitidos, acesso e área ocupada.
6. Ajustar posição dentro dos limites explícitos ou emitir diagnóstico.
7. Exportar instâncias/hierarquia e manifest de assets.

Não usar bounding box sobreposto como prova de colisão. Não mover personagens ou peças bloqueadas sem autorização. Instancing de plantas/móveis repetidos reduz draw calls; preservar edição e culling.

## Aceite

Cena canônica em metros; mesma seed e perfil; portas e mobiliário compatíveis, plantas apoiadas, sockets sem offsets indevidos, materiais coerentes. Export GLB com hierarchy e material policy; cenas com animação preservam rig e clips. Validar engine alvo; nenhum render da cena completa foi executado.

[Direção artística](art-composition.md) · [Exportação](gpu-workers.md) · [Benchmarks](validation-suite.md).
