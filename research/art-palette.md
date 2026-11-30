# Direção artística — paletas, iluminação e acabamento

v0.5 · 30/11/2026 · valores iniciais propostos, não medições.

## Paletas semânticas

| Token | Cozy | Fantasy | Faceted | Toon | Retro | Voxel |
|---|---|---|---|---|---|---|
| wood | #b98b61 | #84563d | #ad885d | #c08853 | #9c7850 | #a5784a |
| stone | #a8a49b | #808d9d | #899697 | #a4a1b3 | #888d92 | #92958a |
| foliage | #799d68 | #477752 | #6a9457 | #61a65d | #5d8050 | #69924e |
| roof | #bd705b | #5b668b | #ae6b53 | #cf6860 | #985b4c | #ad5c47 |
| accent | #447d95 | #c7a359 | #537c9b | #e3b354 | #54838c | #e2b75f |
| cloth | #c4b5a0 | #8e6577 | #b3ac91 | #698fc1 | #a99d85 | #8c9bba |

Converter cores sRGB para linear antes de interpolação PBR. Variar valor, saturação e matiz com limites por token; preservar contraste local de olhos, boca, molduras e conectores. Não definir cor de pele única por estilo.

## Iluminação comparável

Ambiente neutro com orientação fixa, key/fill/rim opcionais, chão e contato. Câmera ortográfica ou perspectiva com FOV fixo, bounds e margem normalizados. Exposição e tone mapper versionados. Render fotográfico opcional com [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer); medir custo, verificar materiais customizados e suporte de transparência. [Filament PBR](https://google.github.io/filament/main/filament.html) para base física.

| Modo | Objetivo |
|---|---|
| Clay | leitura de silhueta, chanfros e anatomia |
| Wireframe | distribuição de triângulos |
| Albedo unlit | cor sem influência da luz |
| PBR | acabamento e material |
| Backlight | folhas, vidro, cabelos |
| Poses/LOD | deformação e transição |

## Guia de revisão

Usar três distâncias de jogo, duas luzes e seis vistas. Avaliação humana com rubrica 1–5 para silhueta, coerência, acabamento, identidade e legibilidade; notas são opinião artística registrada, não benchmark geométrico. Registrar problemas específicos, ex. hairline interrompida, juntas sem espessura, copa sem espaços negativos, bevel exagerado. Comparar candidatos com mesma receita, não trocar seed para esconder falha.

[Protocolo de benchmarks](benchmark-lab.md) · [Atlas de referências](art-composition.md).
