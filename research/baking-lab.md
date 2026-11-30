# Craft Materials — laboratório PBR e baking UV

30/11/2026 · proposta técnica v0.2 · [GLSL e materiais](materials.md).

## Objetivo

Criar um material que preserve aparência essencial após exportação. A separação é: parâmetros → campo estrutural → contexto geométrico → canais lineares → preview ou bake. Referências: [Material Maker](https://github.com/RodZill4/material-maker), [MaterialX](https://github.com/AcademySoftwareFoundation/MaterialX), [PSRDNoise](https://github.com/stegu/psrdnoise), [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html).

## MAT-LAB-01 — campos correlacionados

Exemplo conceitual de madeira: coordenada longitudinal definida pela orientação do componente, anéis e ruído de baixa frequência, fibras de alta frequência e nós locais. Height define microrelevo; a mesma estrutura influencia albedo e roughness. Máscara de desgaste por curvatura/contato. Não usar metallic para madeira; metal exposto em pintura descascada usa máscara distinta.

```glsl
// Exemplo original: função noise2 precisa ser fornecida.
float woodField(vec2 p, float seed) {
    float warp = noise2(p * vec2(0.25, 1.1) + seed);
    float rings = sin(6.2831853 * (p.x + 0.16 * warp));
    float fiber = noise2(p * vec2(14.0, 0.5) + seed);
    return 0.5 + 0.32 * rings + 0.18 * fiber;
}
```

Hipótese didática: noise2 retorna [-1,1]; não é material completo nem garante tileability. Para textura repetível, usar ruído periódico e respeitar restrições de período por algoritmo, inclusive domain warp e oitavas. [PSRDNoise 2D](https://github.com/stegu/psrdnoise/blob/main/src/psrdnoise2.glsl) fornece derivadas analíticas; útil para normal e flow. Filtrar frequências altas por footprint de fragmento (fwidth) no viewport, e supersampling durante bake.

## MAT-LAB-02 — pipeline de baking

1. Preservar UV existentes quando válidos. Para atlas de bake, gerar ilhas com [xatlas](https://github.com/jpcy/xatlas) ou [xatlas-three](https://github.com/repalash/xatlas-three), verificar seam e correspondência de vértices. [Demo de atlas](https://repalash.com/xatlas-three/public/pack-atlas.html).
2. Rasterizar triângulos em UV (clipPos = uv*2−1), carregar posição local ou world estável, normal, tangente e atributos semânticos.
3. Avaliar material no fragmento. Guardar base color, roughness, metallic, AO, emissive, opacity e normal. Usar MRT se compatível; fallback multipass.
4. Dilatar texels válidos em padding de ilhas sem misturar charts. Testar mipmap, cobertura alpha, resolução e densidade.
5. Codificar base color/emissive em sRGB, outros dados lineares. Empacotar ORM. Validar normal em tangente conforme MikkTSpace.
6. Exportar, reimportar, comparar sob iluminação e câmera fixas.

![Campos PBR compartilhados](assets/materials.svg)

## MAT-LAB-03 — triplanar e normais

Pesos de projeção w=abs(N)^sharpness, normalizar pela soma. Avaliar XY, XZ e YZ no mesmo espaço de coordenadas usado pelo viewport. Para base color/roughness, blend consistente; para normal, transformar cada normal de projeção em espaço comum antes do blend, corrigindo sinal e orientação das faces. Não misturar diretamente RGB de normal maps em bases distintas. Converter normal final ao TBN da malha, incluindo handedness da tangente. [MikkTSpace](https://github.com/mmikk/MikkTSpace). Testar caixa em seis orientações, esfera, faces inclinadas, espelhamento UV e seam.

Normal derivada de height em UV: normalize(vec3(−dh/du·scaleU,−dh/dv·scaleV,1)); escala física depende de texel e unidades. Não tratar altura como displacement automático. AO deve representar oclusão do asset, não sombra de ambiente fixo no albedo.

## MAT-LAB-04 — materiais transparentes e especiais

glTF MASK para cobertura binária, BLEND para transparência; alpha-to-coverage depende do renderer. Folhas e hair cards: preservar cobertura nos mipmaps. Vidro: avaliar extensões de transmissão/volume e fallback. Água: snapshot, não simulação. Anisotropia de cabelo e tecido: verificar extensão e tangentes; shaders toon, PS1, raymarch ou água animada requerem receita/runtime separado. O PBR exportado pode diferir do viewport.

## Critérios de aceite

| Caso | Métrica |
|---|---|
| Textura periódica | erro entre bordas e derivadas; sem seam visível |
| UV atlas | overlap involuntário zero; padding suficiente para mips alvo |
| Triplanar | comparação de mapas e render em 6 eixos/diagonais |
| Espaço de cor | swatches conhecidos e round-trip sem dupla conversão |
| Normais | esfera/caixa com luz rotativa, seams e tangentes coerentes |
| Alpha | coverage a diferentes mips e vistas |
| Custo | tempo de bake, VRAM, bytes por resolução e cancelamento |

As tolerâncias devem ser calibradas em baseline. [Exportação e benchmarks](benchmark-lab.md).
