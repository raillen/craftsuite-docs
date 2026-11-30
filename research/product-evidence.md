# Evidências dos produtos — revisão de snapshots e CI

v0.9.5 · 30/11/2026. Evidências observadas nos repositórios e logs existentes, não resultados fabricados ou testes executados nesta leitura. Nenhum arquivo nos quatro produtos foi modificado.

| Projeto | Revisão fixada | Estado observado | Evidência |
|---|---|---|---|
| PropCraft | [5dc6e21](https://github.com/raillen/propcraft/tree/5dc6e215acb2a45ff48d53b0b4d9b6aba232879f) | 35 arquivos, documentação, sem package.json ou CI identificado | sem benchmark executável |
| PolyCraft | [ffbc7a3](https://github.com/raillen/polycraft/tree/ffbc7a37f2d421464de44cc5b16eb3f678d26e4b) | 0.2.0-alpha.19, Three 0.128.0, bridge/MCP e script de performance | [CI](https://github.com/raillen/polycraft/actions/runs/46419209838), 178/178 testes main, build aprovado; preview separado 35/35 |
| FloraGen | [d3fbaed](https://github.com/raillen/flora-gen/tree/d3fbaed9d783c56a48e49c01baf1c0f5cd658b54) | 0.1.0, Three 0.128.0, árvores V1–V10 e arbustos V1–V3 | [CI](https://github.com/raillen/flora-gen/actions/runs/46218148957), 62/62 testes main, build aprovado |
| CharsCraft | [122eece](https://github.com/raillen/charscraft/tree/122eece49f822e59c102aedcda5a30a870cd6971) | 0.1.0, React, Three ^0.187.0, testes declarados no package | sem runs encontrados; sem package-lock identificado |

## Evidência histórica, não benchmark comparável

PolyCraft log principal de 30/11/2026: duração total Node tests 16955,264 ms; preview 4860,765 ms; Vite build principal 1,66 s. FloraGen log de 29/11/2026: testes 11234,757 ms, Vite 850 ms. As suítes têm conteúdos e ambientes diferentes; não usar duração para ranking dos geradores. Não confundir testes unitários com frame time ou aprovação artística.

## Reprodução de baseline

PolyCraft e FloraGen têm package-lock; usar Node 22 e checkout fixado, npm ci, npm test, npm run build. PolyCraft possui [measure-performance.ts](https://github.com/raillen/polycraft/blob/ffbc7a37f2d421464de44cc5b16eb3f678d26e4b/scripts/measure-performance.ts) que gera JSON por preset com dez repetições, triângulos, partes, validade e duração. Também tem [verify-glb-roundtrip.ts](https://github.com/raillen/polycraft/blob/ffbc7a37f2d421464de44cc5b16eb3f678d26e4b/scripts/verify-glb-roundtrip.ts) para browser. Não afirmar que script de performance foi rodado no CI histórico.

O workflow de documentação inclui baseline isolada dos dois projetos com lock, sem alterações nas branches de origem. [Relatório gerado](assets/product-baseline.json) indica status e logs ou ausência de execução. O resultado é por revisão e runner; não inventar valores se execução falhar. PropCraft não tem app; CharsCraft sem lock observado requer resolução reprodutível antes de novo CI. Consultar links originais, não copiar fontes dos produtos.

## Próximos gates

PropCraft: scaffold e cadeira/barril/monitor. PolyCraft: preservar regressões existentes e comparar cobertura, triplanar e materiais. FloraGen: regressões de V8–V10, flor baked e LOD. CharsCraft: lock, testes e build reproduzíveis, atlas capilar e fitting. Todos precisam de benchmarks de geração, bake, GPU, memória, export e captura autorizada. [Matriz](export-evidence.md) · [Backlog](documentation-backlog.md).

