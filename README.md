# CraftSuite Docs

Documentação técnica viva para PropCraft, PolyCraft, FloraGen e CharsCraft, com foco em geração procedural 3D e leitura por agentes.

- [Índice da pesquisa](research/index.md)
- [PropCraft](research/propcraft.md) · [PolyCraft](research/polycraft.md) · [FloraGen](research/flora-gen.md) · [CharsCraft](research/charscraft.md)
- [GLSL e materiais](research/materials.md) · [Geometria](research/geometry.md) · [Água e ambientes](research/water.md) · [Qualidade](research/quality.md) · [Roadmap](research/roadmap.md) · [Fontes](research/references.md)

## Executar

Python 3.11 ou superior:

    python -m pip install -r requirements.txt
    python scripts/build.py
    python -m unittest discover -s tests
    python -m http.server 8000 --directory dist

Abra http://localhost:8000. O HTML é completo sem JavaScript, com sidebar, índice de seções e download do Markdown de cada página. O build também gera llms.txt, llms-full.txt, manifest.json e sitemap.xml. Nenhuma API ou CDN é necessária em runtime.

## Publicação

Em Settings → Pages → Build and deployment → Source, selecione GitHub Actions. O workflow pages.yml gera o site, roda testes e publica a branch main. URL esperada após deploy bem-sucedido: https://raillen.github.io/craftsuite-docs/ . Não é uma afirmação de que Pages está habilitado.

## Manutenção

Edite research/*.md, acrescente figuras locais em research/assets/ e registre no CHANGELOG.md. Para nova página, adicione a entrada em navigation.json. O Markdown é a fonte de verdade; não editar dist manualmente. Consulte AGENTS.md. Documentos são pesquisa e propostas, não garantias de implementação ou desempenho. Links de projetos privados exigem acesso. Não publicar código privado, screenshots sem autorização ou material de terceiros sem licença.

## Laboratórios de implementação (v0.2)

- [PropCraft: modelagem paramétrica](research/prop-lab.md)
- [PolyCraft: gramáticas e coberturas](research/poly-lab.md)
- [FloraGen: crescimento e impostores](research/flora-lab.md)
- [CharsCraft: cabelos híbridos](research/hair-lab.md)
- [CharsCraft: anatomia, vestuário e rig](research/character-lab.md)
- [Craft Core: contratos e geometria](research/core-lab.md)
- [Craft Materials: baking PBR](research/baking-lab.md)
- [Protocolo de benchmarks](research/benchmark-lab.md)

## Enciclopédia e tema (v0.3)

Tema claro padrão, independente do sistema operacional; botão Tema escuro com preferência local persistente. O script é opcional: sem JavaScript, o HTML permanece claro e legível. Testes de tema: `node --test tests/theme.test.cjs` (Node 22).

[Backlog permanente de documentação](research/documentation-backlog.md) · [Malhas](research/algorithms-mesh.md) · [Amostragem](research/algorithms-sampling.md) · [GLSL](research/algorithms-glsl.md) · [Água](research/algorithms-water.md) · [LOD](research/algorithms-lod.md).

## v0.4–v0.9

[Materiais](research/material-catalog.md) · [Arte](research/art-direction.md) · [Props](research/spec-props.md) · [Arquitetura](research/spec-buildings.md) · [Flora](research/spec-flora.md) · [Personagens](research/spec-characters.md) · [GPU](research/gpu-architecture.md) · [Demos](research/demo-gallery.md) · [Validação](research/validation-suite.md) · [Integração](research/integration-contracts.md) · [Agentes](research/agent-workflow.md).

O build gera também quatro pacotes Markdown de contexto (propcraft-full.md, polycraft-full.md, flora-gen-full.md, charscraft-full.md) e project-bundles.json. Testes: `node --test tests/theme.test.cjs tests/reference.test.mjs`; `node scripts/benchmark.mjs`; `glslangValidator -l research/assets/shaders/fullscreen.vert research/assets/shaders/tile.frag`. CI instala glslang-tools e grava microbenchmark CPU no site. Localmente o JSON de benchmark é placeholder até rodar o script. Nenhum resultado dos produtos é inventado.

## v1.0

[Consolidação](research/release-1.md) · [Shaders](research/shader-library.md) · [Atlas](research/visual-atlas.md) · [Schemas por gerador](research/generator-contracts.md) · [Núcleo](research/reference-kernel.md) · [Evidências](research/product-evidence.md) · [Export](research/export-evidence.md).

O build agora requer Node 22 além de Python (gera SVG/GLB sintéticos). Testes: `node --test tests/theme.test.cjs tests/reference.test.mjs tests/mesh.test.mjs`. CI instala validadores independentes, executa Chromium e gera mapas, valida GLBs e registra baselines isoladas de commits públicos fixados. Relatórios locais sem execução ficam explicitamente not-run. Não são testes multi-engine ou renders reais dos quatro produtos.

## Navegação por projeto e assunto

O site agrupa a pesquisa em PolyCraft, FloraGen, CharsCraft, PropCraft, Biblioteca compartilhada e Manutenção. `navigation.json` define grupos, categorias e páginas canônicas; `related` fornece atalhos para pesquisa compartilhada. A sidebar usa disclosure nativo, com seção atual expandida sem JavaScript. O índice LLM, breadcrumbs, manifesto e pacotes derivam dessa mesma estrutura. Versões permanecem apenas no histórico editorial. URLs HTML e Markdown existentes foram preservadas.
