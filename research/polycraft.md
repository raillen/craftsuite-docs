# PolyCraft — arquitetura procedural

Revisão: 30/11/2026. Pesquisa e propostas.

## Estado observado

[Repositório](https://github.com/raillen/polycraft) · [snapshot fe3f709](https://github.com/raillen/polycraft/tree/fe3f70912a922914c6b43c093f46252d5692cfa4). Editor alpha com GLB, OBJ, JSON, HTML, sementes, janelas por fachada, aberturas reais, anexos, sacadas, coberturas L/T/U, casa-cogumelo, chalé, cafeteria e celeiro. A documentação descreve PBR, normal map +Y, desgaste, SSAO/ACES/sRGB/FXAA e modos estilizados.

Evidência: [roof.ts](https://github.com/raillen/polycraft/blob/main/src/building/roof.ts), [wall-layout.ts](https://github.com/raillen/polycraft/blob/main/src/building/wall-layout.ts), [shaders](https://github.com/raillen/polycraft/blob/main/docs/shaders.md), [pendências](https://github.com/raillen/polycraft/blob/main/docs/pendencias.md), [camadas](https://github.com/raillen/polycraft/blob/main/docs/arquitetura-camadas.md). O sistema já reserva regiões e ajusta encaixes; a cobertura tem construtores especializados. O bake triplanar por UV dominante é aproximado. O backlog indica HDRI, contato, escala de textura e API/MCP.

## Shape Grammar e resolução de restrições

![Subdivisão arquitetônica e cobertura](assets/poly.svg)

Volume → pavimentos → fachada → vãos → detalhes. A gramática define componentes; as reservas atuais verificam viabilidade. Exemplo: Building = Foundation + MainVolume + Roof; Facade = Corner + WindowBay* + Corner; WindowBay = Sill + Frame + Glass + Trim. Não sortear dependências independentemente. Resolver circulação, janelas, portas, anexos, suportes e colisões de folhas móveis em ordem de prioridade. Registrar ajustes e motivos de omissão.

- [Instant Architecture (Wonka et al., 2003)](https://www.cg.tuwien.ac.at/research/publications/2003/Wonka-2003-Ins/): split grammars.
- [Procedural Modeling of Buildings (Müller et al., 2006)](https://doi.org/10.1145/1179352.1141931): CGA Shape e regras hierárquicas.
- [Wadi](https://github.com/bijoor/wadi): DSL de arquitetura.
- [Infinigen Indoors](https://arxiv.org/abs/2406.11824): interiores e objetos paramétricos.
- [OSM2World](https://github.com/tordanik/OSM2World): dados semânticos e edificações.
- [StreetMix](https://github.com/streetmix/streetmix): composição de ruas.
- [That Open Components](https://github.com/ThatOpen/engine_components): conceitos de semântica BIM.

## Straight Skeleton

Evoluir coberturas côncavas para um pipeline genérico: contorno → offset → eventos de frente de onda → faces inclinadas → cumeeiras, espigões, rincões e calhas. Preservar geradores L/T/U atuais e comparar antes de migrar. Weighted straight skeleton permite avaliar inclinações distintas. Não confundir com medial axis.

| Projeto | Abordagem |
|---|---|
| [straight-skeleton](https://github.com/StrandedKitty/straight-skeleton) | TypeScript, CGAL/WASM |
| [str8](https://github.com/matthewjacobson/str8) | CGAL/WASM e exemplo Three.js |
| [campskeleton](https://github.com/twak/campskeleton) | Weighted straight skeleton, Java |
| [roofer](https://github.com/cgalab/roofer) | Reconstrução de coberturas; verificar aderência ao caso procedural |
| [CGAL](https://github.com/CGAL/cgal) | Geometria computacional; licença por componente |
| [Clipper2](https://github.com/AngusJohnson/Clipper2) | Offsets e recortes 2D |

## Detalhamento construtivo

| Elemento | Proposta |
|---|---|
| Telhas | Paginação orientada pela inclinação, sobreposição, recorte e cumeeiras |
| Tijolos, pedra | Paginação/Voronoi, recorte por vãos, extrusão, chanfro e juntas |
| Janelas | Perfis extrudados, peitoril, moldura, vidro recuado, dobradiças |
| Paredes | Espessura e aberturas reais, molduras coerentes |
| Vigas | Sweep e fibras orientadas |
| Escadas | Degraus, longarinas, patamares, corrimãos e circulação |
| Calhas | Rede conectada a condutores verticais |
| Fachadas antigas | Deformação baixa frequência, musgo e desgaste contextual |
| Interiores | Cômodos, acessos e sockets para PropCraft |
| Orgânicos | Perfis, SDF, deformações e junções locais |

LOD0: detalhes de silhueta e parte de telhas/pedras reais. LOD1: menos peças. LOD2: baking de normais e PBR. Não multiplicar draw calls; agrupar por material, avaliar instancing. Ver [materiais](materials.md) e [geometria](geometry.md).

## Experimentos e aceite

| ID | Prioridade | Aceite |
|---|---|---|
| POLY-01 | P0 consolidar famílias | Receitas e hashes existentes preservados; testes por família |
| POLY-02 | P1 straight skeleton | L/T/U, chanfros, contornos quase degenerados, sem faces invertidas |
| POLY-03 | P2 shape grammar | Fachadas variadas com aberturas, apoios e acessos válidos |
| POLY-04 | P1 bake triplanar UV | Comparação viewport/GLB sob luz e câmera fixas |
| POLY-05 | P1 alvenaria/telhas | Recortes corretos, LOD coerente, custo medido |
| POLY-06 | P2 interiores | Circulação e conectores com dimensões em metros |

A revisão anterior não substitui o backlog real. Conservar API/agent control e migração incremental por famílias conforme documentação do repositório.

## Aprofundamento v0.2

[Laboratório de gramáticas e coberturas](poly-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

**Atualização Clipper2:** o repositório original foi arquivado; usar [PolyClipping/Clipper2](https://github.com/PolyClipping/Clipper2) como referência de manutenção, verificar wrapper web. Ver [registro de dependências](dependencies.md).

## Aprofundamento v0.4–v0.9

[Especificações de famílias](spec-buildings.md). Ver também [backlog editorial](documentation-backlog.md).

## Atualização de snapshot v1.0

A main consultada agora é [ffbc7a3](https://github.com/raillen/polycraft/tree/ffbc7a37f2d421464de44cc5b16eb3f678d26e4b), package 0.2.0-alpha.19 e Three 0.128.0, com MCP/bridge, testes e script de performance observados. O diagnóstico anterior é histórico. [Evidências](product-evidence.md) · [Contratos](generator-contracts.md).
