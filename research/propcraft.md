# PropCraft — objetos e mobiliário

Revisão: 30/11/2026. Estado: pesquisa e propostas, não implementação.

## Evidência e escopo

[Repositório](https://github.com/raillen/propcraft) · [snapshot 5dc6e21](https://github.com/raillen/propcraft/tree/5dc6e215acb2a45ff48d53b0b4d9b6aba232879f) · [fundação](https://github.com/raillen/propcraft/blob/main/docs/props/FOUNDATION.md) · [arquitetura](https://github.com/raillen/propcraft/blob/main/docs/ARCHITECTURE.md) · [cadeira](https://github.com/raillen/propcraft/blob/main/docs/props/specs/chair.md).

No snapshot, o projeto está em planejamento. Prevê TypeScript estrito, Vite, Three.js, WebGL, GLB, OBJ, JSON e HTML; contratos de receita, conectores, pivôs, LODs e motores Panel/Sweep/Loft/Assembly. Não confundir scaffold planejado com implementação. Preservar separação do domínio, adaptadores e operações puras.

## P0: geometria de referência

Implementar cadeira, barril e monitor como provas complementares: montagem modular, revolução, superfícies rígidas e recortes. Não começar por dezenas de props.

![Montagem semântica de cadeira](assets/prop.svg)

| Família | Algoritmos | Detalhes |
|---|---|---|
| Cadeira, mesa, banco | Sweep, loft, panel, gramática | Pernas, travessas, encosto, conectores, apoio |
| Armário, estante, geladeira | Painéis, CSG, dobradiças | Espessura, juntas, folga, puxadores, portas |
| Barril, garrafa, vaso | Lathe, perfis, shell | Interior, boca, espessura, tampas, aros |
| Monitor, rádio, eletrônicos | Superelipse, bevel, CSG | Carcaça, tela, botões, ventoinhas, emissive |
| Sofá e estofado | Superquádricas, Coons patches, relaxação | Costuras, dobras, tensão, material |
| Caixa, mobiliário urbano | Painéis, instancing, encaixes | Ferragens, tábuas, desgaste localizado |
| Indústria, iluminação | Sweep, CSG, revolução | Flanges, soldas, válvulas, tubos, soquetes |

## Gramática de componentes

Cadeira = assento + encosto + base + ferragens. Cada componente possui dimensão, conector, material, limites e restrições. Escolher variante de base antes das dimensões dependentes; gerar candidato; validar apoio, folgas e interseções permitidas; rejeitar ou ajustar deterministicamente.

Respeitar unidades em metros, Y para cima, pivô base-centro (exceções documentadas), e separar dimensões reais de escala de apresentação. Usar sub-seeds por peça para que trocar material não mude a geometria. Aplicar chanfros em escala física e com segmentos adaptativos à curvatura. Gerar UV longitudinal para madeira e tubulações.

## Referências de implementação

| Projeto | Uso | Integração |
|---|---|---|
| [Infinigen](https://github.com/princeton-vl/infinigen) | Programas probabilísticos, materiais e objetos paramétricos | Estudo de algoritmos Blender/Python |
| [Infinigen Indoors](https://arxiv.org/abs/2406.11824) | Objetos e cenas internas, restrições espaciais | Artigo; [galeria](https://infinigen.org/) |
| [Manifold](https://github.com/elalish/manifold) | Booleanas robustas e sólidos | WASM, avaliar custo e licença Apache-2.0 |
| [three-bvh-csg](https://github.com/gkjohnson/three-bvh-csg) | CSG interativo | Three.js; validar entradas e resultados |
| [JSCAD](https://github.com/jscad/OpenJSCAD.org) | CAD declarativo em JS | Referência de primitivas |
| [OpenSCAD](https://github.com/openscad/openscad) | Composição de sólidos | Estudo, não dependência automática |
| [CadQuery](https://github.com/CadQuery/cadquery) | Perfis e operações CAD | Referência Python |
| [replicad](https://github.com/sgenoud/replicad) | CAD programático JS | Prova de compatibilidade |
| [OpenCascade.js](https://github.com/donalffons/opencascade.js) | Kernel CAD WASM | Opcional; custo e licença |
| [Sverchok](https://github.com/nortikin/sverchok) | Grafos procedurais | Estudo de composição |
| [Blender](https://github.com/blender/blender) | Geometry Nodes e modificadores | Referência e validação externa |

## Materiais e estilo

Usar [materiais compartilhados](materials.md), com direção de fibras por peça e desgaste por convexidade, proximidade do chão, cavidades, contato. Para LOD0, silhueta, ferragens e costuras relevantes em geometria; LOD1 simplifica peças; LOD2 transfere microdetalhes para mapas. Não aplicar CSG quando extrusão direta com furos for mais simples. Objetos ocos exigem controle de espessura mínima e superfícies internas.

## Plano de experimentos

| ID | Experimento | Aceite |
|---|---|---|
| PROP-01 | Cadeira com quatro pés, sled e pedestal | Apoio correto, encaixes, sem peças flutuantes, seed reproduzível |
| PROP-02 | Barril oco, tampa e aros | Normais, UVs, interior e espessura plausível |
| PROP-03 | Monitor com carcaça chanfrada e tela | Recorte robusto, material emissivo e LOD |
| PROP-04 | Comparar Manifold e BVH-CSG | Tempo, validade, triângulos e custo WASM |
| PROP-05 | Componentes reutilizáveis | Mínimo duas famílias por primitiva extraída |

Registrar seeds extremas e típicas; verificar movimentos de portas, apoio e conectores; exportar e reimportar GLB. Ver [qualidade](quality.md) e [roadmap](roadmap.md).

## Aprofundamento v0.2

[Laboratório de modelagem paramétrica](prop-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

## Aprofundamento v0.4–v0.9

[Especificações de famílias](spec-props.md). Ver também [backlog editorial](documentation-backlog.md).
