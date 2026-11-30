# Materiais — metais, pintura, polímeros e transparência

v0.4 · 30/11/2026 · [Catálogo](material-catalog.md).

## Metais

Metallic 1 para metal puro, 0 para óxido, tinta ou sujeira dielétrica. Não confundir cinza com metallic. Metal sem ambiente refletido pode parecer escuro; testar HDRI neutro. BaseColor do metal descreve reflectância colorida; valores abaixo são presets sRGB artísticos, não espectros medidos.

| Preset | Base sRGB | Roughness | Campo |
|---|---|---:|---|
| aço | #a6a9ad | .25–.55 | riscos direcionais |
| alumínio | #c9cbd0 | .20–.55 | escovado ou anodizado |
| cobre | #c58a64 | .25–.6 | pátina localizada |
| latão | #c6a35f | .25–.55 | manchas e escovado |
| ferro fundido | #65686a | .55–.85 | grão e poros |
| ferrugem | #98542c | .7–.95 | óxido dielétrico em manchas |
| cromo | #e0e1e3 | .08–.25 | ambiente/reflexos |

Escovado: ruído direcional, tangent seguindo usinagem. [KHR_materials_anisotropy](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_anisotropy/README.md) quando pipeline suporta, fallback roughness isotrópico. Ferrugem: máscara derivada de exposição, água, cavidade e contato; combinar com noise, reduzir metallic e aumentar roughness. Tinta sobre aço: desgaste localizado revela camada subjacente; mistura por cobertura, não interpolar metallic indiscriminadamente.

## Polímeros, borracha e cerâmica

| Preset | Roughness | Metal | Parâmetros |
|---|---:|---:|---|
| plástico fosco | .45–.8 | 0 | grão, cor, marcas de molde |
| plástico brilhante | .15–.4 | 0 | micro-riscos, clearcoat opcional |
| borracha | .65–.95 | 0 | trama, pressão e desgaste |
| espuma | .75–.95 | 0 | células e poros |
| cerâmica esmaltada | .15–.45 | 0 | esmalte, imperfeições |

Para eletrônicos separar carcaça, vidro, bezel, emissive e borracha. Superfícies com textura fina devem preservar highlights de bevel. Riscos aleatórios em todo objeto parecem sujeira; orientar riscos por uso e contato.

## Vidro, gelo e água

Transmissão não é alpha BLEND. Vidro fechado com espessura e normais válidas: IOR inicial ~1,5, roughness .03–.25, transmission alto, volume/attenuation quando suportado. Água IOR ~1,33; gelo ~1,31 como referências aproximadas; gelo com bolhas e espalhamento não equivale a vidro colorido. Beer–Lambert: T=exp(−σ*d) por canal, d em metros. Para água animada ver [Gerstner](algorithms-water.md).

| Extensão | Uso | Fallback |
|---|---|---|
| KHR_materials_transmission | transmissão física | material opaco ou alpha documentado |
| KHR_materials_volume | espessura/atenuação | transmissão fina |
| KHR_materials_ior | índice refração | default do formato |
| KHR_materials_clearcoat | camada de verniz | roughness/base PBR |
| KHR_materials_emissive_strength | emissão acima da faixa base | emissive convencional |

Ver [extensões Khronos](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos), [Sample Assets](https://github.khronos.org/glTF-Assets/), [Filament](https://google.github.io/filament/main/filament.html). Testar suportes reais de cada exporter/renderer; não declarar compatibilidade só por especificação. Glass alpha não deve criar janela opaca nem duplicar sombras. Evitar dupla face/espessura indevida.

## Aceite

Render sob ambiente neutro, comparar metal vs tinta, variação de rugosidade, luz giratória e vidro em fundo claro/escuro. Exportar e comparar material fallback e extensões; registrar limitações. Não foram executados testes de render de produtos nesta revisão.
