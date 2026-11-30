# FloraGen — crescimento, junções e impostores

30/11/2026 · proposta técnica v0.2 · [Pesquisa principal](flora-gen.md).

## FLORA-LAB-01 — grafo botânico

Separar topologia da representação: nó com posição, raio, idade, parentId, ordem de ramo; aresta com curva, perfil e orientação. Órgãos ligados por anchorId, posição longitudinal e rotação. A espécie define envelope, tropismo, filotaxia, dominância e sazonalidade; estilo define aparência e simplificação. LOD não deve sortear nova árvore.

## Space Colonization

[Runions, Lane e Prusinkiewicz (2007)](https://doi.org/10.2312/NPH/NPH07/063-070) introduzem crescimento guiado por ocupação espacial. [Implementação C/raylib](https://github.com/jakobrichert/space-colonization) é referência adicional para estrutura de dados e pipe model, não integração direta.

```text
nodes = initial trunk
attractors = seededSamples(crownVolume)
repeat up to maxIterations:
    for attractor in stable order:
        node = nearestNodeWithinInfluence(attractor)
        if distance(node, attractor) <= killRadius: mark consumed
        else if node exists: accumulate normalized direction
    remove consumed attractors
    for node with directions in stable order:
        d = normalize(meanDirection + tropism)
        candidate = node.position + step * d
        if valid and not too close: add child
    if no child added: stop
compute radii bottom-up
```

Usar grid espacial ou BVH/kd-tree para evitar O(n*m) ingênuo por iteração. killRadius menor que influenceRadius; step, quantidade de pontos e limite de nós fazem parte do orçamento. Se nenhum ponto for alcançável, inicializar tronco até área de influência ou emitir diagnóstico. Não usar como substituto universal para coníferas/palmeiras.

Pipe model: r_parent^p = soma(r_child^p), p≈2 como hipótese inicial; adicionar taper, área foliar e limites por espécie. Não interpretar como lei universal. Para modelos auto-organizados, estudar [Palubicki et al.](https://wp.faculty.wmi.amu.edu.pl/Self.html). Para filotaxia espiral, ângulo dourado ≈137,508° como preset, com alternativas oposta/verticilada e distúrbio controlado.

## FLORA-LAB-02 — fusão local e UV

wood-v8 já utiliza narrow-band smooth union e Surface Nets no snapshot consultado. Proposta de comparação: sweep regular fora das bifurcações, patch implícito próximo às junções. Definir domínio local por raio do ramo, amostrar campo de cápsulas afuniladas, smooth-min, extrair superfície e recortar com anéis de fronteira. Fazer costura explícita com correspondência e resolução compartilhada; evitar T-junctions. Se não for robusto, manter versão integral existente.

Para Dual Contouring, usar pontos de interseção e normais para minimizar QEF (quadratic error function); restringir solução à célula ou fallback ao centro. [Artigo](https://doi.org/10.1145/566654.566586). Não presumir manifold em toda variante. Normais do gradiente e UV transfer para ramo mais próximo, com blend/seams planejados.

## FLORA-LAB-03 — folhas, flores e materiais

Perfil de folha por curva central C(t), largura w(t), dobra/camber e serrilha controlada. Construir duas metades com nervura central, vértices coincidentes em seam quando necessário, UV alinhado à nervura. Correlacionar espessura, translucência e normal. Pétalas por loft/ribbon arqueado e torção. Usar atlas por órgão, não textura independente de cada folha. Grupos florescentes com pedicelo e âncoras reais, não flores flutuando na copa.

## FLORA-LAB-04 — impostores octaédricos

Referências: [Billboard Clouds](https://graphics.cs.yale.edu/publications/billboard-clouds-extreme-model-simplification), [three-octahedral-impostor](https://github.com/Ctrlmonster/three-octahedral-impostor) (WIP), [octahedral-impostor-component](https://github.com/ektogamat/octahedral-impostor-component) (WebGPU/TSL, estudo de técnica), [Godot Octahedral Impostors](https://github.com/wojtekpil/Godot-Octahedral-Impostors). Não prometer integração WebGL2 direta do projeto TSL.

Bake ortográfico em múltiplas direções amostradas sobre octaedro; atlas de cor/alpha, normal e profundidade; mesmas bounds e câmera por célula. No runtime escolher/interpolar vistas próximas e orientar quad. Preservar padding/mipmaps e alpha coverage; testar ângulos entre células e movimentos de câmera. GLB comum pode transportar quad/atlas estático, não lógica de escolha arbitrária; documentar shader externo e fallback.

## Matriz de qualidade

| Teste | Proposta |
|---|---|
| Identidade | reconhecer carvalho, salgueiro, bétula, ipê, conífera por silhueta clay |
| Conectividade | todo ramo e órgão com pai válido, sem ciclos ou ilhas indevidas |
| Junção | 3 ângulos de ramo × 3 raios × 5 seeds; fendas, UV, normais |
| LOD | ângulos fixos e limiares de distância; IoU e overdraw |
| Vento | raiz fixa, deslocamento crescente e amplitude limitada |
| Sazonal | inverno/verão, idade e saúde, receita determinística |

Ver [protocolo](benchmark-lab.md) e [baking](baking-lab.md). Nenhum benchmark executado nesta revisão.
