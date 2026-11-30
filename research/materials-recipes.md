# Materiais — receitas portáveis e previews

v0.4 · 30/11/2026 · [Catálogo](material-catalog.md) · [GLSL](algorithms-glsl.md).

## Receita e versionamento

```json
{
  "schemaVersion": 1,
  "materialId": "MAT-WOOD-OAK",
  "generatorVersion": "1.0.0",
  "seed": "chair-seat",
  "scaleMeters": 0.25,
  "paletteSRGB": ["#ad8256", "#65462e"],
  "parameters": {
    "ringPeriodMeters": 0.006,
    "warpStrength": 0.15,
    "roughness": 0.58,
    "heightMeters": 0.0002
  }
}
```

Validação: IDs conhecidos, escala positiva, finite, range e unidades por schema de material. Parâmetros opcionais com default versionado; não sobrescrever receita legada silenciosamente. Mapas de cor e dados com metadados de colorSpace. Não inferir escala a partir de tamanho de textura.

## Composição

```text
sample(recipe, surface):
    field = evaluateStructure(recipe, surface.localPosition, surface.uv)
    wear = evaluateWear(surface.curvature, surface.cavity, surface.exposure)
    base = blendSubstrateAndCoating(field, wear)
    height = evaluateHeight(field, wear)
    roughness = clamp(evaluateRoughness(field, wear), 0, 1)
    metallic = maskOfExposedMetal(base)
    normal = gradientOfHeightInTangentSpace(height)
    return correlated channels
```

Preview usa mesmo grafo que bake; entradas dependentes de câmera devem ser separadas. Baking UV (posição, normal, tangente interpoladas); export de PBR + extensões aprovadas. Fallback material simples; documentar perda de anisotropia, transmissão, sheen ou shader procedural. Ver [baking](baking-lab.md).

## Previews locais

![Campos ilustrativos de materiais](assets/material-swatches.svg)

A figura mostra amostras originais esquemáticas, sem iluminação PBR. A galeria interativa da v0.8 oferece campos calculados, não substitui renders de produtos: [demonstrações](demo-gallery.md).

## Gates de qualidade

| Caso | Evidência |
|---|---|
| escala | mesmo material em objeto pequeno/grande com texel density coerente |
| tileability | valores e derivadas na borda |
| orientação | fibras em peças e órgãos girados |
| PBR | linear/sRGB, metallic, normal e AO |
| portabilidade | validator e reimportação |
| performance | p50/p95 de bake e bytes, ambiente registrado |

Referências: [Material Maker](https://github.com/RodZill4/material-maker), [MaterialX](https://github.com/AcademySoftwareFoundation/MaterialX), [glTF registry](https://registry.khronos.org/glTF/), [Poly Haven](https://polyhaven.com/) (ver licença de assets específicos). Não incluir imagens externas sem licença; links a galerias permanecem como referência.
