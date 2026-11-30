# Atlas de modelos — FloraGen

v0.6 · 30/11/2026 · morfologia proposta. [Diagnóstico](flora-gen.md) · [Crescimento](flora-lab.md). Não usar nome de espécie como simples paleta; identidade depende de hábito, galhos, folhas e sazonalidade. As descrições são simplificadas para modelagem artística, variam por espécie real e ambiente.

## Catálogo de hábitos e órgãos

| Família/preset | Silhueta e ramificação | Órgãos | Estratégia |
|---|---|---|---|
| carvalho | copa ampla, ramos robustos | folhas lobadas, bolotas | Weber–Penn/space colonization |
| salgueiro | copa arqueada e ramos pendentes | folhas estreitas | guias com gravitropismo |
| bétula | tronco esguio, ramificação fina | folhas triangulares/ovais | hierarquia e casca clara |
| bordo | copa e folhas lobadas | folhas palmadas, sâmaras | regras de espécie |
| ipê | copa irregular, floração marcante | folhas compostas e flores tubulares | grupos de inflorescências |
| pinheiro | copa cônica, andares | agulhas em fascículos, cones | regras verticiladas |
| araucária | andares radiais e copa característica | folhas rígidas | whorls |
| palmeira | estipe, coroa apical | frondes compostas | curva central + folíolos |
| bambu | colmos segmentados | nós, folhas lanceoladas | repetição e cluster |
| jabuticabeira | copa densa | frutos no tronco/ramos | anchors no grafo |
| arbusto | aberto, compacto, pendente | folhas/flores | envelope de múltiplas hastes |
| gramínea | touceira | lâminas e espigas | ribbons e filotaxia |
| samambaia | frondes arqueadas | pinas e pínulas | hierarquia de curvas |
| trepadeira | crescimento sobre suporte | folhas e gavinhas | campo direcional + colisão |
| cacto | segmentos suculentos | espinhos, flor | loft/repetição e anchors |
| suculenta | roseta | folhas carnosas | filotaxia e loft |
| costela-de-adão | folhas largas | fenestrações | contorno com furos |
| flor ornamental | haste/roseta | corola, estames | radial, loft/ribbon |
| planta aquática | submersa/flutuante | folhas e caules flexíveis | água e curvas |
| fungo (expansão) | estipe e píleo | lamelas/poros | lathe e perfis |

## FLORA-SPEC-001 — árvore lenhosa

Receita: espécie, altura, idade visual, taper, número de ordens, envelope, tropismo, filotaxia, folhas, estação, vento, seed. Grafo com parentId, raio e anchors. Aplicar pipe model como hipótese, junção local, UV longitudinal, root flare. LOD1 usa subconjunto determinístico; LOD2 sprays/impostores. Teste clay por espécie e sem folhas. Não usar a mesma regra para todas as espécies.

## FLORA-SPEC-002 — conífera e palmeira

Conífera: definir andares e raios por altura, ramos inclinados, distribuição de fascículos. Palmeira: estipe com anéis, coroa e frondes por curvas; cada folíolo ancorado na rachis. Evitar tronco cilíndrico sem taper e folhas flutuantes. Vento com raiz fixa, amplitude crescente. LODs preservam envelope e coroa.

## FLORA-SPEC-003 — folha e flor

Folha: largura w(t), nervura, camber, margem, serrilha e UV; pecíolo ligado a anchor. Fenestrações por recorte de polígono com furos (não alpha se silhueta/estrutura exigir). Flor: simetria radial ou bilateral conforme preset, corola, estames e pedicelo. Inflorescências: racemo, umbela, panícula, capítulo e cacho como grafos. Frutos por lathe/loft com ancoragem e maturidade.

## FLORA-SPEC-004 — gramíneas, samambaias e aquáticas

Gramínea: distribuição Poisson, ribbon afunilado, bend, vento e variação por touceira. Samambaia: rachis arqueada e pinas/folíolos hierárquicos. Aquática: raiz fixa ou folha flutuante na superfície; campo de corrente e limitação de movimento. Não prometer export de shader de vento em GLB; fornecer snapshot e contrato runtime.

## Gates

Conectividade de órgãos, ausência de NaN/ciclos, morfologia legível, alpha e overdraw, LOD por erro de silhueta, texturas coerentes, vento sem arrancar raiz. Referências: [Algorithmic Botany](https://algorithmicbotany.org/papers/), [Runions](https://doi.org/10.2312/NPH/NPH07/063-070), [Palubicki](https://wp.faculty.wmi.amu.edu.pl/Self.html), [EZ-Tree](https://github.com/dgreenheck/ez-tree). As fichas ampliam a pesquisa; espécies botânicas reais e renders exigem validação específica.
