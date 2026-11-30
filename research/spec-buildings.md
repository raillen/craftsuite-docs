# Especificações de modelos — PolyCraft

v0.6 · 30/11/2026 · propostas de famílias. [Diagnóstico](polycraft.md) · [Gramáticas](poly-lab.md).

## Modelo semântico

BuildingRecipe → footprint → storeys → wall/facade bays → openings → roof faces → attachments → interior rooms → sockets. Coordenadas em metros, Y para cima. Preservar footprint e geradores legados antes de migrar. Validar altura, largura, vãos, espessura e suportes; não declarar conformidade com códigos de construção.

| Família | Forma primária | Telhado | Detalhes |
|---|---|---|---|
| casa simples | retângulo, 1–2 pavimentos | duas águas | portas, janelas, beiral |
| chalé | volume alto e varanda | inclinado | vigas, sacada, chaminé |
| cottage fantasy | volumes combinados | L/T/U, cumeeiras | pedra, madeira, telhas |
| casa urbana | fachada estreita, vários andares | plano ou mansarda | ritmo, molduras |
| loja/cafeteria | base comercial, volume superior | plano/inclinado | vitrine, letreiro, toldo |
| celeiro | volume largo e alto | duas águas/gambrel | portão, treliças |
| torre | seção circular/poligonal | cone/pirâmide | escada e merlões |
| casa-cogumelo | tronco/suporte orgânico | cúpula/loft | janela adaptada, curvas |
| templo/pavilhão | planta simétrica | frontão ou módulos | colunas, escadas |
| construção modular | módulos repetíveis | plana ou combinada | conectores, juntas |
| ponte | vãos e apoios | sem cobertura/opcional | corrimão, tabuleiro |
| interior | cômodos e circulação | teto removível | paredes, pisos, sockets |

## POLY-SPEC-001 — casa em L

Entrada: footprint ortogonal, altura por pavimento, wallThickness, pitch, eave, bays. Aplicar clipping ao offset do beiral; comparar Straight Skeleton com gerador L existente. Aberturas em espaço local da fachada. Rincão e cumeeira são arestas semânticas. Telhas orientadas pela inclinação. Testar asa estreita, chanfro, profundidade mínima, entrada e beiral sem colisão.

## POLY-SPEC-002 — loja

Reserva de acesso antes de módulos de vitrine; letreiro com largura limitada por fachada; toldo com inclinação, haste e clearances. Separar vidro de moldura; material transmission com fallback. Sockets para balcão/mesas do PropCraft. Testar fachada pequena, letreiro longo, porta aberta e anexos.

## POLY-SPEC-003 — chalé/celeiro

Volumes altos com viga aparente, espessuras e junções. Escadas em parâmetros de rise/run, patamar, guarda-corpo; não são especificações legais. Para interior, grafo de cômodos e portas; detectar caminhos desconectados. LOD0 telhas seletivas, LOD1 simplificação, LOD2 baking.

## POLY-SPEC-004 — arquitetura orgânica

Loft de perfis por altura, deformação baixa frequência, janelas projetadas na superfície local e recorte com volume controlado. Para SDF, extrair malha e reconstruir UV; não perder espessura e acesso. Silhueta deve permanecer estável durante mudança de estilo.

## POLY-SPEC-005 — modularidade

Sockets com transformação ortonormal, tipo, limites e regras de conexão. Grafo de anexos sem ciclos inesperados; reservar espaço de contato. Gerar variantes de fachada sem mudar coordenadas de portas bloqueadas. Compatibilidade por versionamento.

## Testes por família

| Gate | Caso |
|---|---|
| Cobertura | retângulo, L/T/U, pátio, chanfro, inclinações |
| Aberturas | vãos nos limites, canto, anexos e colisão de portas |
| Volume | espessura, fundação, suportes e acesso |
| Detalhe | recorte de telha/tijolo, continuidade de material |
| LOD | contorno e aberturas preservados |
| Export | GLB/OBJ, escala, hierarquia, slots e bake |

Referências: [CGAL Straight Skeleton](https://doc.cgal.org/latest/Straight_skeleton_2/index.html), [Instant Architecture](https://www.cg.tuwien.ac.at/research/publications/2003/Wonka-2003-Ins/), [CGA](https://doi.org/10.1145/1179352.1141931), [Infinigen](https://github.com/princeton-vl/infinigen). As fichas não são prova de suporte atual de cada família.
