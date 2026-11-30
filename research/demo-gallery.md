# Galeria de demonstrações e exemplos reproduzíveis

v0.8 · 30/11/2026 · demonstrações originais da documentação, não aplicações dos produtos.

## Demonstração interativa

[Abrir laboratório interativo](assets/demo.html) — quatro visualizações em Canvas, sem bibliotecas externas. Parâmetros: algoritmo, seed e detalhe. A página tem texto equivalente para leitura sem JavaScript. Código [reference.mjs](assets/reference.mjs) e [demo.mjs](assets/demo.mjs).

| Demo | O que realmente calcula | Limite |
|---|---|---|
| Value noise | grade periódica interpolada, hash e seed | preview CPU, não material PBR |
| Poisson Disk | amostras 2D com grade e distância mínima | não superfície geodésica |
| Superelipse | perfil, amostras e área | não malha 3D |
| Gerstner | perfil deslocado e derivadas | não oceano FFT |

![Perfis de ondas, ilustração de referência](assets/water.svg)

## Shaders completos

[Fullscreen vertex](assets/shaders/fullscreen.vert) · [Tile fragment](assets/shaders/tile.frag). GLSL ES 3.00, uniform uCells (1–128) e uSeed; gera campo escalar periódico. O laboratório Canvas não executa esses shaders, utiliza referência CPU. Compilação offline separada no workflow; validação em driver real e comparação CPU/GPU continuam pendentes.

## Coleções externas

[Material Maker](https://www.materialmaker.org/), [TexGen](https://tonym128.github.io/texgen/), [HairDeck](https://hyzcluster.github.io/HairDeck/), [WebGL Water](https://madebyevan.com/webgl-water/), [Fluid Simulation](https://paveldogreat.github.io/WebGL-Fluid-Simulation/), [Infinigen](https://infinigen.org/), [Khronos Sample Assets](https://github.khronos.org/glTF-Assets/). Links preservam autoria e licença; não embutir screenshots sem autorização.

## Reproduzir localmente

Executar build Python e servir dist por HTTP (módulos JS precisam de servidor). O código de referência é compartilhado entre demo e testes Node. Ver [suíte de validação](validation-suite.md). A galeria ainda não contém renders dos quatro projetos nem capturas de todas as famílias.
