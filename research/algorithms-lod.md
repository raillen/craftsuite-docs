# Enciclopédia — simplificação, LOD e otimização de assets

30/11/2026 · v0.3 · [Qualidade](quality.md) · [Benchmarks](benchmark-lab.md).

## LOD-101 — erro geométrico antes de porcentagem

Quadric Error Metrics (Garland e Heckbert, 1997): acumular para cada vértice quadricas de planos incidentes. Para plano normalizado p=(a,b,c,d), K=p p^T; erro em ponto homogêneo v é v^T Q v. Colapsar arestas de menor erro respeitando topologia, bordas e atributos. Resolver mínimo ou avaliar extremidades e ponto médio se sistema singular. Fonte: [Surface Simplification Using Quadric Error Metrics](https://www.cs.cmu.edu/~garland/quadrics/).

Usar [meshoptimizer](https://github.com/zeux/meshoptimizer) em vez de implementar QEM completo como primeira dependência. O [README JavaScript](https://github.com/zeux/meshoptimizer/blob/master/js/README.md) descreve MeshoptSimplifier e simplifyWithAttributes. Fixar versão da API; não copiar assinatura de outra release. Ponderar atributos como normal e UV quando relevantes. Proteger bordas, material slots, anchors, hard edges, loops de deformação e seams; resultado pode ficar acima da meta de triângulos se restrições impedirem redução.

## LOD-102 — seleção por erro de tela

Para erro geométrico e em metros, altura de viewport H em pixels, FOV vertical θ, distância z positiva à câmera: erro de tela ≈ e·H/(2z tan(θ/2)). Usar distância conservadora ao objeto e escala transformada. Perspectiva ortográfica usa altura visível do frustum. Não escolher LOD exclusivamente por distância fixa independentemente da escala.

```ts
export function projectedError(errorMeters:number,depth:number,
                               viewportHeight:number,fovYRadians:number){
  if(![errorMeters,depth,viewportHeight,fovYRadians].every(Number.isFinite)||
     errorMeters<0||depth<=0||viewportHeight<=0||
     fovYRadians<=0||fovYRadians>=Math.PI) throw new Error('projection');
  return errorMeters*viewportHeight/(2*depth*Math.tan(fovYRadians/2));
}
```

Histerese: para entrar em LOD mais grosseiro exigir erro abaixo de limiar inferior; para retornar exigir ultrapassar limiar superior. Evita oscillation. Exemplo: entrada 0,8 px, retorno 1,2 px, valores propostos e não universais. Crossfade/dither pode exigir draw calls extras e alterar transparência; medir.

## LOD-103 — políticas por domínio

| Projeto | Preservar | Remover/transferir primeiro |
|---|---|---|
| PropCraft | silhueta, apoio, pivô e conectores | parafusos, pequenos bevels, costuras |
| PolyCraft | cobertura, aberturas, acessos | telhas/tijolos individuais para mapas |
| FloraGen | esqueleto, envelope, espécie | folhas para sprays, depois impostores |
| CharsCraft | face, articulações, mãos e silhueta capilar | microdobras, cards secundários, adornos |

A simplificação não deve eliminar conectores semânticos, alterar rig/morphs sem tratamento ou colapsar cards em faces invertidas. LODs de árvores devem compartilhar grafo, não sortear novamente. Para personagem, comparar pesos e poses em cada LOD. Para materiais, mantenha UVs coerentes ou refaça baking quando necessário.

## OPT-101 — buffers, draw calls e texturas

Instancing para peças repetidas com geometria/material igual; não instanciar variações que exigem geometria distinta sem estratégia. Merge por material pode reduzir draw calls, mas piorar culling e editabilidade. Não unir objetos articulados/rigged sem preservar hierarquia. Usar atlas quando reduz materiais sem comprometer resolução, mip/padding e edição. KTX2/Basis Universal para texturas; EXT_meshopt_compression para buffers quando decoder suportado. [glTF Transform](https://gltf-transform.dev/) e [meshoptimizer](https://github.com/zeux/meshoptimizer).

| Medida | Exemplo de registro |
|---|---|
| Triângulos e vértices | antes/depois, por LOD |
| Erro | geométrico e IoU de silhueta |
| Draw calls | total e sombras |
| Texturas | dimensões, formato, bytes GPU e disco |
| Tempo | p50/p95 build, bake, frame e decode |
| Portabilidade | validator, reimportação, fallback |

## Gate

Comparar mesma seed, receita e ângulos, exportar, reimportar e verificar materiais/rig. Não afirmar ganho com base apenas em número de triângulos; overdraw, fragment shader, draw calls e memória podem dominar. Código de projeção é ilustrativo e não foi executado nesta edição. [Protocolo de benchmark](benchmark-lab.md).
