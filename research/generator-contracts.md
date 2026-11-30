# Contratos por gerador — inventário e schemas de pesquisa

v0.9.3 · 30/11/2026 · leitura dos snapshots reais. Os quatro schemas abaixo são **subconjuntos de pesquisa**, não substituem parsers nativos. Seus exemplos são sintéticos; nunca enviar diretamente ao produto sem adaptador que valide e preencha os campos exigidos.

| Projeto | Fonte fixada | Contrato observado |
|---|---|---|
| PropCraft | [Fundação](https://github.com/raillen/propcraft/blob/5dc6e215acb2a45ff48d53b0b4d9b6aba232879f/docs/props/FOUNDATION.md) | planejamento AssetRecipe, unidades m, seed string, LOD 0–2, connectors Euler |
| PolyCraft | [RecipeDocument](https://github.com/raillen/polycraft/blob/ffbc7a37f2d421464de44cc5b16eb3f678d26e4b/src/model/recipe-document.ts) | schemaVersion 1, generatorVersion numérico, seed número/null, params e shader |
| FloraGen | [TreeRecipe](https://github.com/raillen/flora-gen/blob/d3fbaed9d783c56a48e49c01baf1c0f5cd658b54/src/model/assets/tree.ts) / [ShrubRecipe](https://github.com/raillen/flora-gen/blob/d3fbaed9d783c56a48e49c01baf1c0f5cd658b54/src/model/assets/shrub.ts) | generatorId específico, versões árvore 1–10 e arbusto 1–3, seed string |
| CharsCraft | [Tipos](https://github.com/raillen/charscraft/blob/122eece49f822e59c102aedcda5a30a870cd6971/src/types/character.ts) / [parser](https://github.com/raillen/charscraft/blob/122eece49f822e59c102aedcda5a30a870cd6971/src/core/schema.ts) | CharacterConfig, config parcial com defaults, enums e correções |

## Downloads

| Projeto | Schema | Exemplo |
|---|---|---|
| PropCraft | [JSON Schema](assets/contracts/propcraft-research.schema.json) | [fixture](assets/contracts/propcraft-research.example.json) |
| PolyCraft | [JSON Schema](assets/contracts/polycraft-research.schema.json) | [fixture](assets/contracts/polycraft-research.example.json) |
| FloraGen | [JSON Schema](assets/contracts/flora-gen-research.schema.json) | [fixture](assets/contracts/flora-gen-research.example.json) |
| CharsCraft | [JSON Schema](assets/contracts/charscraft-research.schema.json) | [fixture](assets/contracts/charscraft-research.example.json) |

## Adaptação por projeto

PropCraft: intervalo de dimensões de cadeira é proposta artística; ainda não existe aplicação a integrar. Implementar recipe nativa, slots, pivôs e validação antes de API.

PolyCraft: os intervalos do subset correspondem às regras numéricas observadas; não inclui opções de família, shader, presets, aliases, configurações do projeto ou constraints entre campos. Validar com parser nativo. Não confundir generatorVersion 1 da família convencional com versão 9 de mushroom na serialização. Existe agente MCP/bridge e testes; evoluir os atuais em vez de criar um servidor duplicado.

FloraGen: enum species limita quatro árvores base, ornamentos de ipê são campos separados; não assumir suporte a todas as espécies do atlas. TreeRecipe inclui categoria, estilo, parâmetros completos; subset achata campos para pesquisa. Seed nativa é FNV-1a sobre UTF-16 + Mulberry32, diferente da referência UTF-8 do site; não converter seeds implicitamente. [Código](https://github.com/raillen/flora-gen/blob/d3fbaed9d783c56a48e49c01baf1c0f5cd658b54/src/model/assets/seed.ts).

CharsCraft: 34 IDs capilares observados em tipos, não somente os 10 grupos do catálogo. Style highpoly/voxel; shader retro separado. Height do body é fator, não metros. Parser aceita objeto config ou envelope, preenche defaults; JSON Schema de pesquisa não reproduz sanitização/clamp nem garante compatibilidade de combinação. Não presumir que tipo declarado garante qualidade visual de cada estilo.

## Incompatibilidades de integração

| Tema | Diferença | Ação |
|---|---|---|
| seed | PolyCraft número/null; Flora/Chars string | preservar representação original |
| generatorVersion | vários números específicos, envelope docs string | mapear explicitamente, sem reset |
| rotation | Euler nos conectores Flora/Prop, quaternion no SceneRecipe proposto | ordem Euler/unidade definida por adaptador, teste |
| Three.js | Poly/Flora r128; Chars declara ^0.187.0 | adaptadores separados, não portar TSL diretamente |
| estilos | taxonomias diferentes | mapa por projeto, sem inventar suporte |
| parsers | rejeição/migração ou sanitização/defaults | manter comportamento nativo e warnings |

Schemas validam estrutura e alguns limites; colisões, cross-field e compatibilidade continuam domínio. Gates: fixture válida, fixture negativa, campos desconhecidos, migração, seed e round-trip. [Integração](integration-contracts.md) · [Playbook](agent-workflow.md).

