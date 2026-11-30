# Validação executável — referências e gates

v0.8 · 30/11/2026 · escopo da documentação. [Benchmark Lab](benchmark-lab.md).

## Testes executáveis

No repositório CraftSuite Docs:

```sh
python -m pip install -r requirements.txt
python scripts/build.py
python -m unittest discover -s tests
node --test tests/theme.test.cjs tests/reference.test.mjs
node scripts/benchmark.mjs
glslangValidator -l research/assets/shaders/fullscreen.vert research/assets/shaders/tile.frag
```

Node 22 no CI. glslangValidator é fornecido por glslang-tools no runner Ubuntu; validação de sintaxe/link offline não garante execução em drivers WebGL2. O benchmark executa CPU apenas. Não confundir teste de site com qualidade dos quatro produtos.

| Teste | Gate |
|---|---|
| seed/rng | determinismo, fronteiras de campos e golden value |
| noise | periodicidade em coordenadas positivas/negativas, faixa e inputs inválidos |
| superelipse | área de elipse aproxima πab; finitude |
| Poisson | seed reproduzível, distância mínima e domínio |
| Gerstner | derivadas analíticas comparadas a diferenças finitas; normal e steepness |
| LOD | erro projetado reduz à metade quando profundidade duplica |
| tema | claro padrão, dark persistente e storage bloqueado |
| site | navegação, downloads, links locais, IDs, Markdown e índices |

## Gates futuros nos produtos

Usar mesma recipe e commit baseline/candidato. Não gerar dados fictícios. Para Props: apoio, espessura, conectores, CSG; Poly: cobertura, aberturas, reservas; Flora: grafo, órgãos, espécie, LOD; Chars: rig, cabelo, poses e fitting. Todos: finitude, topologia semântica, UV, PBR, GLB e round-trip. [Especificações](spec-props.md), [edifícios](spec-buildings.md), [flora](spec-flora.md), [personagens](spec-characters.md).

## Benchmark de referência

O script mede três operações CPU (noise 128×128, Poisson 2D, Gerstner 4096 avaliações), 3 aquecimentos e 10 repetições; p50 e p95 por nearest rank, samples brutos, checksum, Node, plataforma, arquitetura e commit. É um microbenchmark didático, não comparação de bibliotecas nem resultado de produto. O CI grava JSON no artefato de publicação e logs. [Últimos dados gerados pelo build](assets/reference-benchmark.json) — dependem do runner e revisão. Em checkout puro, esse JSON é produzido pelo build de CI, não fonte canônica.

## Portabilidade e regressão

Usar [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) e [Khronos test assets](https://github.com/KhronosGroup/glTF-Sample-Assets) como referências de recursos. Fixar versão de Blender/Godot/Unity/Unreal, compare bounds, materiais, rig, animações, extensões e texturas. Para CI de navegador usar [Playwright](https://github.com/microsoft/playwright) e captura com GPU/driver registrados; comparação pixel a pixel entre drivers diferentes pode ser frágil. Testar no dispositivo alvo.

## Limites

Não houve execução dos quatro repositórios irmãos, medição de GPU ou avaliação artística humana nesta edição. Não marcar DOC-14/16 concluídos com base em testes de referência.

## v1.0

[Núcleo executável](reference-kernel.md) · [Exportação](export-evidence.md) · [Evidências dos produtos](product-evidence.md). Testes Node de malha, schemas de pesquisa, compilação GLSL, Khronos Validator, loader independente e Chromium são adicionais; não equivalem à execução de todos os geradores.
