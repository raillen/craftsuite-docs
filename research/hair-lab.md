# CharsCraft — laboratório capilar e cabelos low poly

30/11/2026 · proposta técnica v0.2 · [Pesquisa principal](charscraft.md).

## Evidência e pesquisa

O snapshot já inclui cards com camber, taper, curl, twist, scalp e estilos. A meta é qualidade de penteado, não apenas adicionar mais cards. O artigo [Hair Meshes (2009)](https://doi.org/10.1145/1618452.1618512) apresenta controle explícito do volume capilar com estrutura que permite traçar fios; [Real-time Hair Mesh Simulation (2016)](https://doi.org/10.1145/2856400.2856412) investiga dinâmica de volumes; [Real-time Physically Guided Hair Interpolation (2024)](https://doi.org/10.1145/3658176) explora interpolação guiada por forças. São referências de representação e movimento, não implementações já disponíveis no CharsCraft.

[HairMesh](https://github.com/riel-gab/hairmesh), [HairDeck](https://github.com/hyz317/HairDeck) e [Three.js Hair Shader](https://github.com/creategamecharacters/threejs-hair-shader) complementam o estudo. Ver [galeria HairDeck](https://hyzcluster.github.io/HairDeck/).

![Pipeline original de cabelo híbrido](assets/hair.svg)

## CHAR-HAIR-01 — regiões e distribuição

Definir scalp em coordenadas da cabeça com hairline, parting, crown, nape, temples, bangs e sideburns. Cada região controla densidade, comprimento, orientação, curvatura e limites de crescimento. Projetar raízes na superfície real com máscara de região. Poisson Disk com seed, áreas ponderadas e distância física; [fast-2d-poisson-disk-sampling](https://github.com/kchapelier/fast-2d-poisson-disk-sampling) é referência 2D, não garante espaçamento geodésico em scalp curvo. Corrigir distorção UV por amostragem de triângulos ponderada por área e rejeição 3D/geodésica local.

Campo de direção: projetar vetor desejado no plano tangente, normalizar e tratar singularidades no redemoinho da coroa. Traçar curvas com integração de passo limitado, parar em fronteiras previstas ou guiar para ponytail/bun. Não criar guias independentes sem considerar repartição e hierarquia.

```text
root = sampleScalp(region, seed)
guide = integrateFlow(root, region.directionField, length)
guide = addLiftGravityCurl(guide, localSeed)
guide = enforceClearance(guide, headSDF, shoulders, ears)
clump = deriveProfile(guide, width, thickness, taper)
emit mass, solid lock or curved card
```

## CHAR-HAIR-02 — mechas sólidas

Usar frame de rotação mínima ao longo da curva. Para t em [0,1], largura w(t) e espessura h(t) afuniladas; gerar seção elíptica ou perfil facetado com 4–8 lados, comprimento adaptativo. Forma de exemplo: w(t)=w0·(1−t)^p + wTip·t; ajustar para raízes estreitas e meio volumoso. Nunca criar anel final de vértices coincidentes; fechar com ponta única ou cap válido. Normais suaves ou creases por estilo. Unir visualmente raiz à massa base; evitar CSG pesado em todos os clumps.

## CHAR-HAIR-03 — cards e atlas

Cards seguem guia com arqueamento transversal e torção; controlar largura por clump, densidade por região e variação de ponta. Atlas procedural com cobertura, albedo, tangent/direction, profundidade aproximada e normal. Fios por curva 2D longitudinal, largura variável, máscara antialias. Dilatar RGB fora do alpha para mipmaps sem halos. Evitar transparência BLEND indiscriminada; testar MASK/alpha cutoff, alpha-to-coverage quando suportado e sorting. Não substituir cards internos todos por fios finos: massa e silhueta vêm primeiro.

| Estilo | Geometria primária | Detalhes |
|---|---|---|
| Sculpted low poly | mechas 4–8 lados | gradiente e facetas |
| Anime | massas largas, franja legível | reflexos em faixas |
| Stylized HQ | mechas arredondadas + cards | clumps secundários |
| Realistic cards | atlas e cards curvos | frizz e baby hairs |
| Voxel | volume discretizado | paleta e silhueta |

## Shading GLSL

Kajiya–Kay aproximado: o destaque depende da tangente do fio T e do half-vector H. Exemplo esquemático de lobo, não BRDF fisicamente completo:

```glsl
float hairLobe(vec3 T, vec3 H, float exponent) {
    float c = clamp(dot(normalize(T), normalize(H)), -1.0, 1.0);
    return pow(sqrt(max(0.0, 1.0 - c*c)), exponent);
}
```

Dois lobos com deslocamentos da tangente e intensidades controladas; adicionar diffuse e escurecimento de raiz/cavidades. Evitar normalizar vetores nulos. [Marschner 2003](https://graphics.stanford.edu/papers/hair/) para scattering mais sofisticado. glTF pode usar anisotropy extension onde suportada, mas não preserva shader capilar customizado; bake/fallback de cor, normal e roughness.

## CHAR-HAIR-04 — movimento

Simular poucas guias, fixar raízes, restrição de distância e bending; interpolar mechas dependentes. XPBD reduz dependência de rigidez do número de iterações quando implementado corretamente. Ver [PositionBasedDynamics](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics), [XPBD](https://doi.org/10.1145/2994258.2994272), [TressFX OpenGL](https://github.com/Scthe/TressFX-OpenGL). Não prometer física preservada em GLB sem rig/clips ou extensão; VRM spring bones como opção separada.

## Experimentos

| ID | Matriz | Aceite |
|---|---|---|
| HAIR-01 | bob, long, pixie, afro, tranças, coque | hairline/coroa coerentes e sem scalp exposto fora da intenção |
| HAIR-02 | 3 proporções de cabeça × 5 seeds | sem penetração em orelha/rosto; chapéus preservam franja |
| HAIR-03 | solid vs cards vs híbrido | silhueta, draw calls, triângulos, alpha overdraw |
| HAIR-04 | idle, corrida, giro | raiz fixa, sem estiramento exagerado |
| HAIR-05 | export round-trip | material fallback, rig/clip e UV |

Todas são propostas. Ver [anatomia e vestuário](character-lab.md).
