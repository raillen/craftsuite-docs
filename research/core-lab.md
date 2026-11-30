# Craft Core — contratos e laboratório geométrico

30/11/2026 · proposta técnica v0.2 · [Geometria](geometry.md) · [Roadmap](roadmap.md).

## Contrato de dados mínimo

O núcleo não deve depender do DOM, Three.js ou GPU. Adaptadores convertem buffers. A extração deve ser incremental; não impor migração aos projetos existentes.

```ts
interface MeshData {
  positions: Float32Array;
  indices: Uint32Array;
  normals?: Float32Array;
  uv?: Float32Array;
  tangents?: Float32Array;
  materialGroups: readonly { start: number; count: number; slot: string }[];
}
interface AssetRecipe<P> {
  schemaVersion: number;
  generatorId: string;
  generatorVersion: number;
  seed: string;
  style: string;
  lod: 0 | 1 | 2;
  parameters: P;
}
```

Buffers tipados são transferíveis entre workers, mas precisam de serialização explícita para JSON. A receita não contém objetos GPU. Malhas rigged exigem streams adicionais de joints, weights e morphs. Coordenadas em metros, sistema destro, Y para cima; exceções de pivô documentadas.

Derivar sub-seeds de (seed principal, generatorVersion, módulo, stableId); usar algoritmo estável e testes golden. Não depender da ordem de visita de propriedades ou de Math.random. Versionar mudanças de algoritmo que alteram receitas antigas. Determinismo geométrico não implica render pixel-idêntico entre drivers.

## Sweep com frames de rotação mínima

Referência: [Wang et al., Computation of Rotation Minimizing Frames](https://www.microsoft.com/en-us/research/publication/computation-rotation-minimizing-frames/). Aplicações: galhos, mechas, corrimãos, tubos e alças. Amostrar por comprimento de arco, estimar tangentes, transportar normal inicial por rotação entre tangentes adjacentes, reortogonalizar; método double reflection é alternativa de maior precisão. Em tangentes opostas/degeneradas, subdividir ou escolher fallback determinístico. Perfis fechados precisam de seam e correção de holonomia em curva fechada.

```text
points = sampleByArcLength(curve, tolerance)
frames = transportFrames(points, initialNormal)
for each ring i:
    for each profile sample j:
        p = center[i] + normal[i]*profile[j].x + binormal[i]*profile[j].y
        uv = (profileArc[j], curveArc[i] / textureScale)
        emit vertex
connect rings with consistent winding
cap only closed ends
compute normals accounting for taper and curvature
```

Normais puramente radiais são aproximação quando raio varia. Derivar de tangentes de superfície ou recomputar com seams corretas. Aumentar segmentos por curvatura, erro de corda e raio, não apenas comprimento global. Para loft, manter correspondência de perfil e orientação dos anéis; degraus intencionais exigem splits de normal.

## Bevel, CSG e triangulação

Bevel em perfis simples: offset interno, limitar raio pelo menor detalhe, construir anéis e chanfros; não aplicar indiscriminadamente em juntas. Weighted normals podem melhorar faces planas com pequenos chanfros; preservar hard edges. [Manifold](https://github.com/elalish/manifold) como candidato para sólidos, [three-bvh-csg](https://github.com/gkjohnson/three-bvh-csg) para comparação interativa; [Clipper2](https://github.com/AngusJohnson/Clipper2) e [Earcut](https://github.com/mapbox/earcut) para 2D. Booleanas exigem entradas adequadas, teste de volume e tolerância; folhas e cards não devem entrar como sólidos.

## Campo implícito e extração

Para cápsula de a até b, projetar p no segmento com t=clamp(dot(p-a,b-a)/dot(b-a,b-a),0,1), distância length(p−a−t(b−a))−r. Tratar segmento de comprimento zero. Raio variável aproxima tubo afunilado; não é SDF exato para todo perfil. Smooth-min polinomial (k>0): h=max(k−|a−b|,0)/k; min(a,b)−h²k/4. Smooth union pode expandir volume e comprometer espessura mínima. Usar gradiente analítico ou diferença central em resolução adequada.

Surface Nets posiciona vértices por célula ativa; Dual Contouring minimiza erro de planos hermite; Marching Cubes triangula padrões locais. Comparar casos de junção em [FloraGen lab](flora-lab.md). Refinamento adaptativo exige costura entre níveis; não presumir ausência de T-junctions.

## Distribuição e aceleração

Poisson Disk (Bridson) para espaçamento; [implementação 2D](https://github.com/kchapelier/fast-2d-poisson-disk-sampling) é referência, superfície 3D exige amostragem por área. BVH para closest point, raycasting e colisões: [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh). Refazer/refit quando geometria deforma; verificar bounds e sistema de coordenadas. Não confundir AABB sobreposta com penetração real.

## Experimentos de núcleo

| ID | Caso | Gate |
|---|---|---|
| CORE-LAB-01 | Sweep reto, espiral, curva fechada | sem flips, degeneradas, seam indevida |
| CORE-LAB-02 | Loft com taper e perfis distintos | orientação, normais, UV, volume |
| CORE-LAB-03 | CSG em caixas e tubos | sólidos válidos, comparação de custo |
| CORE-LAB-04 | SDF de bifurcação | fendas, erro de superfície, bytes |
| CORE-LAB-05 | Seeds e workers | buffers reproduzíveis, cancelamento seguro |

Nenhum resultado de desempenho foi medido. [Protocolo](benchmark-lab.md).
