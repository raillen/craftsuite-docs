# PolyCraft — gramáticas, coberturas e detalhamento

30/11/2026 · proposta técnica v0.2 · [Pesquisa principal](polycraft.md).

## POLY-LAB-01 — fachada por gramática com reservas

O objetivo é evoluir as reservas existentes, não apagar o gerador atual. [Instant Architecture](https://www.cg.tuwien.ac.at/research/publications/2003/Wonka-2003-Ins/) e [CGA Shape](https://doi.org/10.1145/1179352.1141931) são referências de subdivisão. Implementar um plano semântico antes da geometria.

```text
Building -> Mass + Roof + Foundation
Mass -> Floors
Floor -> Facades
Facade -> EndCap + Bay* + EndCap
Bay -> Wall | Window | Door | Shopfront
Window -> Opening + Frame + Sill + Glass + Shutters
```

Representar cada fachada em coordenadas locais (u horizontal, v vertical, n normal). Reservar primeiro cantos, portas, acessos e anexos; dividir intervalos livres em módulos com larguras mínimas e máximas. Alinhar eixos verticais quando estilo pedir simetria. Ajustar número de janelas ou omitir com diagnóstico, sem reduzir larguras abaixo dos limites. Depois construir paredes com recortes e componentes. Cada filho recebe sub-seed estável. Preservar letreiros personalizados e opções bloqueadas.

| Restrição | Prioridade proposta |
|---|---|
| volume suportado, abertura não colide | rígida |
| circulação, abertura de portas | rígida dentro do contrato |
| simetria e alinhamento | preferência |
| variação de acabamento | preferência |

## POLY-LAB-02 — Straight Skeleton

[Manual CGAL](https://doc.cgal.org/latest/Straight_skeleton_2/index.html) e [weighted skeleton](https://www.cgal.org/2023/05/09/improved_straight_skeleton/) explicam offsets, eventos e pesos positivos. [str8](https://github.com/matthewjacobson/str8), [straight-skeleton](https://github.com/StrandedKitty/straight-skeleton), [campskeleton](https://github.com/twak/campskeleton) são candidatos. Verificar dependência CGAL e licença por pacote.

```text
sanitize footprint: remove duplicate points, normalize orientation
assert polygon simple; holes contained and disjoint
offset eaves with robust polygon operation
compute straight skeleton + face/edge correspondence
lift each event by height function of wavefront time
triangulate faces; generate fascia and ridge/valley metadata
validate boundary, face planarity, drainage and intersections
```

Em cobertura de inclinação uniforme, altura = tempo/distância de avanço × tan(inclinação), desde que a unidade de tempo represente velocidade unitária. Para pesos diferentes, calibrar convenção da biblioteca; peso não é diretamente ângulo. O skeleton não é Voronoi euclidiano nem medial axis. Tratar eventos simultâneos, arestas muito curtas, furos, polígonos estreitos e auto-interseções do offset. Não substituir L/T/U existentes sem testes A/B.

## POLY-LAB-03 — telhas e alvenaria

Por face inclinada, parametrizar coordenadas em eixos ao longo do beiral e da subida. Usar uma malha de paginação em metros, variar deslocamento alternado de fileiras, recortar na borda da face, modelar cumeeiras e rincões separadamente. Não projetar telhas em XZ quando a inclinação deve preservar espaçamento na superfície.

Para tijolos: contorno da parede menos aberturas → grade ou células → clipping → extrusão → bevel → material. [Clipper2](https://github.com/AngusJohnson/Clipper2) para booleanas 2D e [Earcut](https://github.com/mapbox/earcut) para triangulação. Voronoi irregular para pedras; preservar juntas e espessuras mínimas. Variação cromática por ID de peça; aplicar chuva/musgo com informação de exposição, altura e cavidade.

LOD0: geometria onde altera silhueta e relevo de perto. LOD1: reduzir componentes e agrupar. LOD2: bake PBR. A redução não deve abrir buracos na cobertura. Usar [baking](baking-lab.md).

## POLY-LAB-04 — interiores e conectores

Separar geração de volume exterior, divisão interna e mobiliário. Modelo semântico de cômodos e portas; verificar conectividade por grafo e espaço livre junto aos acessos. Aproveitar [Infinigen Indoors](https://arxiv.org/abs/2406.11824) como referência de restrições, não como dependência. Sockets de piso, parede e teto com posição e orientação em metros permitem integração futura com PropCraft.

## Casos de teste

| Caso | Entrada | Evidência |
|---|---|---|
| ROOF-01 | retângulo, L, T, U | área de projeção, contorno e faces |
| ROOF-02 | chanfro, concavidade aguda, quase colinear | diagnósticos ou resultado válido |
| ROOF-03 | pesos e pátio interno | continuidade, inclinação e drenagem |
| FACADE-01 | fachada estreita e anexo | reservas, porta acessível |
| FACADE-02 | janela, sacada e veneziana | giro sem penetração indevida |
| DETAIL-01 | telhado/tijolos 3 LODs | recortes, silhueta, draw calls |

Salvar receitas anteriores, versões e hashes. Meta: equivalência de comportamento antes de expansão. [Protocolo de validação](benchmark-lab.md).
