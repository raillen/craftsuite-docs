# Especificações de modelos — PropCraft

v0.6 · 30/11/2026 · especificações propostas, não implementação. [Diagnóstico](propcraft.md) · [Laboratório](prop-lab.md).

## Contrato comum

Cada família tem recipe versionada, unidades em metros, limites válidos, componentes semânticos, sockets orientados, material slots, LODs e diagnósticos. Os números são intervalos iniciais artísticos, não normas de ergonomia ou engenharia. Preservar pivô base-centro para objetos apoiados; peças suspensas/encaixáveis definem pivô próprio.

| Família | Parâmetros principais | Construção | Slots |
|---|---|---|---|
| cadeira/banco | assento 0,35–0,65 m, altura, inclinação, base | loft, sweep, painéis | estrutura, estofado, ferragem |
| mesa | largura, profundidade, altura, base | painel chanfrado, pernas/travessas | tampo, base |
| sofá/poltrona | módulos, braços, almofadas, pés | superelipse, loft, costura | tecido, madeira, metal |
| armário/estante | nichos, portas, prateleiras, espessura | painéis, recortes, dobradiças | madeira, vidro, puxador |
| cama | largura, comprimento, cabeceira, colchão | painel, loft, tecido | estrutura, colchão, roupa |
| barril/caixa | raio/altura, aduelas, tampa | lathe, extrusão, aro | madeira, metal |
| vaso/garrafa/copo | perfil, boca, espessura | revolução interna/externa | cerâmica, vidro |
| monitor/TV | proporção, bezel, profundidade, suporte | extrusão, recessão, bevel | plástico, vidro, emissive |
| rádio/aparelho | carcaça, botões, grelha | painel, CSG, instancing | plástico, metal |
| geladeira/forno | volume, portas, alça, interior | painéis, CSG, dobradiça | metal, plástico, vidro |
| luminária | base, haste, cúpula, bulbo | sweep, lathe, shell | metal, vidro, emissive |
| tubulação | diâmetro, curvatura, flange, válvula | sweep, revolução, conectores | metal, borracha |
| ferramenta | cabo, cabeça, perfil | loft, extrusão, CSG | aço, madeira |
| urbano | banco, poste, lixeira, placa | componentes repetíveis | metal, madeira, pintura |
| decoração | moldura, livro, relógio, cesto | painéis, sweep, lathe | papel, tecido, madeira |

## Fichas de referência

### PROP-SPEC-001 — cadeira

Entrada: seatWidth/depth/height, backHeight/angle, legType, cushionThickness, bevelRadius, style, seed. Restrições: espessura menor que dimensão; raio de chanfro menor que menor seção; conectores dentro do assento; pernas alcançam chão. Ordem: seat → support sockets → legs/braces → back → upholstery → fasteners. LOD0 volume + costuras/ferragens; LOD1 retirar peças minúsculas; LOD2 silhueta e material. Testar cadeira sem braços, braços e pedestal, 3 seeds por variante, dimensões e estabilidade visual. Não afirmar resistência estrutural.

### PROP-SPEC-002 — armário

Entrada: largura/altura/profundidade, espessura, shelves, doors, clearance. Ordem: carcass → divisores → nichos → portas → dobradiça → puxador. Preservar espaço entre porta e batente, eixo de giro, interior e pivô. Testar aberta/fechada, gavetas, colisão e acessibilidade. Export GLB com hierarquia de peças móveis.

### PROP-SPEC-003 — recipiente

Perfil externo e interno com espessura física; abertura válida, fundo fechado, seam UV. Para vidro usar transmissão/volume compatíveis; fallback. LOD mantém borda da boca e silhouette. Testar raio mínimo, tampa, perfis monotônicos e não monotônicos com validação.

### PROP-SPEC-004 — eletrônico

Carcaça arredondada, tela recuada, bezel, botões, pés, portas e ventilação. CSG somente onde necessário. Tela emissive não precisa emitir luz real no PBR padrão. Slots independentes para carcaça, tela e ferragens. Testar aspectos 4:3/16:9, suporte e encaixes.

### PROP-SPEC-005 — tubulação

Curva-guia por pontos, diâmetro, espessura, flange e sockets. Frames transportados, tangente no conector, raios de curvatura não inferiores ao raio de tubo quando houver auto-interseção. Válvula como filho com pivô. Validar extremidades e conectores, não usar apenas AABB.

## Plano de catálogo

P0: cadeira, mesa, barril, monitor; P1: armário, sofá, cama, luminária e recipientes; P2: indústria, eletrodomésticos, urbano, acessórios. Cada família deve ganhar recipe schema e fixture real no produto, não apenas esta ficha. Referências: [Infinigen Indoors](https://arxiv.org/abs/2406.11824), [JSCAD](https://github.com/jscad/OpenJSCAD.org), [Manifold](https://github.com/elalish/manifold). [Materiais](material-catalog.md) · [LOD](algorithms-lod.md).
