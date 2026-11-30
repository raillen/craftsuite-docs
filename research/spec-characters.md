# Especificações de modelos — CharsCraft

v0.6 · 30/11/2026 · propostas de famílias. [Diagnóstico](charscraft.md) · [Anatomia](character-lab.md) · [Cabelo](hair-lab.md).

## Contrato do personagem

BodyRecipe contém proporções, landmarks, style, seed, topologyVersion; HairRecipe e GarmentRecipe são componentes independentes. Preservar correspondência de vértices para morphs, bind pose, joint IDs e sockets. Não inferir personalidade ou identidade sensível a partir de anatomia. Parâmetros independentes, inclusivos e estilizados.

| Região | Controles | Aceite |
|---|---|---|
| cabeça | crânio, mandíbula, queixo, têmpora | continuidade e landmarks |
| olhos | abertura, distância, pálpebra, íris | blink, contato e direção |
| nariz | ponte, ponta, asas, narinas | volume e transições |
| boca | largura, lábios, cavidade | fechamento, visemas |
| orelha | forma, ângulo, inserção | concha simplificada e posição |
| torso | ombro, peito, cintura, quadril | silhueta e loops |
| braço/perna | comprimento, espessura e articulação | deformação e pesos |
| mão | palma, dedos, juntas, polegar | oposição, preensão, skinning |
| pé | arco, largura, dedos, calcanhar | apoio, calçado |

## CHAR-SPEC-001 — rosto

Gerar landmarks locais, anéis semânticos de órbitas, lábios e mandíbula. Blend shapes independentes: blink, smile, frown, surprise, jawOpen, visemas. Narina e cavidade podem ser geométricas ou máscara conforme LOD. Olho, íris e córnea com slots separados; testar olhar e fechamento. Não alterar topologia entre expressões se usar morphs.

## CHAR-SPEC-002 — cabelos

| Penteado | Regiões/estrutura | Geometria |
|---|---|---|
| pixie | hairline, coroa, têmpora | mechas curtas sólidas |
| bob | repartição, laterais, nuca | massas e pontas |
| longo liso | crown, laterais, back | guias longas e clumps |
| ondulado/cacheado | regiões e amplitudes | curvas helicoidais controladas |
| afro | volume em regiões, curl clusters | massas + cards/detalhe |
| tranças | trajetórias e grupos | três curvas entrelaçadas e taper |
| coque | convergência para nó | massa enrolada e guias |
| rabo de cavalo | scalp → ponto de amarração | guia longa e feixe |
| moicano | faixa central | clumps sólidos e taper |
| raspado | scalp e hairline | material, cards curtos se necessário |

Trança: frame transportado ao longo da guia; três offsets periódicos com defasagem 2π/3 como aproximação visual. Verificar entrelaçamento real, colisão e raio; não chamar hélices simples de trança fisicamente trançada. Cachos: frequência, amplitude, eixo, comprimento de arco e variação correlacionada. Coque: ponto de convergência e massa; baby hairs opcionais. Preservar orelhas/rosto e acessórios.

## CHAR-SPEC-003 — roupas e acessórios

| Roupa | Painéis/componentes | Gates |
|---|---|---|
| camiseta | frente, costas, mangas, gola | cava, folga, costuras |
| camisa | painéis, gola, punho, abertura | sobreposição e botões |
| casaco | painéis, forro, gola, bolsos | camada e espessura |
| calça | pernas, cós, costura entrepernas | flexão de quadril/joelho |
| saia | painéis ou revolução | folga e dobras |
| vestido | torso + saia/mangas | transição e fitting |
| short | pernas curtas, cós | abertura e pose |
| sapato/bota | forma, sola, cano, cadarço | apoio, encaixe do pé |
| chapéu | coroa, aba e conector | hair clearance |
| mochila/cinto | volumes, tiras, ferragens | sockets e rig |

Moldes em 2D com UV, correspondência de costuras por arco, folga, relaxação XPBD limitada e projeção SDF. Dobras em macro geometria/micro normal. Transferir pesos com restrições regionais; não esconder pele visível nas aberturas. Acessórios por sockets, colisão e hierarquia de ossos.

## CHAR-SPEC-004 — rig e animação

Clips baseline: idle, walk, run, jump, sit, grip; poses de teste de cotovelo, joelho, ombro, torção, dedos, rosto. LBS e corretivos; DQS somente se runtime/portabilidade documentados. VRM opcional, spring bones e expressões quando suportados. Round-trip GLB/VRM, bind matrices, joint weights, morphs e animações. Não afirmar que todos os clips existem hoje.

Fontes: [MakeHuman](https://github.com/makehumancommunity/makehuman), [MPFB2](https://github.com/makehumancommunity/mpfb2), [HairMesh](https://github.com/riel-gab/hairmesh), [GarmentCode](https://github.com/maria-korosteleva/GarmentCode), [VRM](https://vrm.dev/en/). Fichas são especificações de pesquisa, não arte final ou modelos executados.
