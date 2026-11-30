# Geometria e algoritmos compartilhados

Revisão 30/11/2026. Propostas para TypeScript/Three.js, com WASM quando justificado.

## Biblioteca de operações

| Operação | Aplicação | Implementação/aceite |
|---|---|---|
| Sweep | Tubos, galhos, cabelo, corrimão | Curva por comprimento de arco, frames transportados, perfil variável, UV longitudinal |
| Loft | Corpo, garrafas, troncos, roupas | Correspondência de anéis, seams, normais e taper |
| Lathe | Recipientes, puxadores, frutos | Perfil 2D, espessura, caps e UV |
| Bevel/fillet | Móveis, peças rígidas, alvenaria | Raio físico limitado pela espessura; preservar arestas semânticas |
| Superelipse/superquádrica | Estofados, corpo, objetos arredondados | Perfis parametrizáveis e normais consistentes |
| Coons patch | Superfícies entre curvas de borda | Continuidade e triangulação |
| Catmull–Clark | Suavização e modelagem orgânica | Creases e limites de subdivisão |
| CSG | Furos, cavidades, encaixes | Testar manifold, tolerância e UV de novos cortes |
| SDF/smooth union | Fusão orgânica | Campo escalar, extração de superfície, normal do gradiente |
| Surface Nets/Dual Contouring | Remesh implícito | Resolução adaptativa, junções, ausência de fendas |
| Marching Cubes | Malha de campo escalar | Índices, ambiguidades, resolução |
| Poisson Disk | Distribuição de plantas, raízes de cabelo, detalhes | Distância mínima, seed e densidade local |
| Voronoi/Worley | Pedras, células, agrupamento | Distâncias e bordas, recortes |
| BVH | Raycast, nearest point, colisões | Atualização/refit e tolerância |
| Triangulação | Contornos e furos | Orientação, restrições, casos degenerados |
| Straight Skeleton | Coberturas | Contornos côncavos, offsets e eventos |
| Shape Grammar/L-system | Edifícios, props, plantas | Regras, dependências, limites |
| ARAP/Laplacian/BBW | Anatomia, deformação | Preservação local e pesos |
| XPBD | Tecidos, galhos e cabelo | Constraints, passos limitados, determinismo |
| Quadric Error Metrics | LOD | Erro de silhueta, seams, pesos e materiais |
| Impostor baking | LOD distante | Atlas, múltiplas vistas e alpha |

![Comparação conceitual de arestas](assets/geometry.svg)

## Bibliotecas

| Biblioteca | URL | Uso e cautela |
|---|---|---|
| Manifold | [GitHub](https://github.com/elalish/manifold) | CSG sólido WASM; Apache-2.0 indicada; comparar custo |
| three-bvh-csg | [GitHub](https://github.com/gkjohnson/three-bvh-csg) | CSG Three.js, MIT indicada; casos degenerados |
| three-mesh-bvh | [GitHub](https://github.com/gkjohnson/three-mesh-bvh) | Consultas espaciais |
| Earcut | [GitHub](https://github.com/mapbox/earcut) | Triangulação rápida com furos |
| Clipper2 | [GitHub](https://github.com/AngusJohnson/Clipper2) | Booleanas e offsets 2D |
| CGAL | [GitHub](https://github.com/CGAL/cgal) | Geometria computacional; licenças por componente |
| libigl | [GitHub](https://github.com/libigl/libigl) | Processamento, deformação, pesos; verificar módulos |
| xatlas | [GitHub](https://github.com/jpcy/xatlas) | UV unwrap |
| xatlas-three | [GitHub](https://github.com/repalash/xatlas-three) | WASM, workers e Three.js |
| meshoptimizer | [GitHub](https://github.com/zeux/meshoptimizer) | Simplificação e compressão |
| MikkTSpace | [GitHub](https://github.com/mmikk/MikkTSpace) | Base tangente |
| glTF Transform | [GitHub](https://github.com/donmccurdy/glTF-Transform) | Pipeline de exportação |

## SDF e ray marching

SDF define distância assinada a uma superfície; min/max combinam formas, smooth-min funde regiões. Ray marching produz imagem; não gera malha exportável sozinho. Marching Cubes, Surface Nets ou Dual Contouring extraem superfícies. Para WebGL2, gerar topologia em CPU/WASM e deformar vértices na GPU. Compute shader em OpenGL moderno ou WebGPU permite buffers gerados na GPU, mas requer planejamento de readback/exportação.

- [SDF Raymarch](https://github.com/benc-uk/sdf-raymarch): WebGL2, MIT indicada.
- [RayMarching](https://github.com/enci/RayMarching): repetição e modelagem.
- [Mountains](https://github.com/JC-G/Mountains): compute e Marching Cubes.
- [ProcWorld](https://github.com/ParzivalSec/ProcWorld): geração OpenGL compute.
- [Marching Cubes Compute Shaders](https://github.com/cualquiercosa327/marching-cubes-compute-shaders): CC BY 4.0 indicada, conferir.
- [hg_sdf](https://mercury.sexy/hg_sdf/): biblioteca SDF, conferir opções de licença.

## Estudos fundamentais

Garland & Heckbert (1997), Surface Simplification Using Quadric Error Metrics ([página](https://www.cs.cmu.edu/~garland/quadrics/)); Ju et al. (2002), Dual Contouring of Hermite Data ([DOI](https://doi.org/10.1145/566654.566586)); Wang et al. (2008), [Rotation Minimizing Frames](https://www.microsoft.com/en-us/research/publication/computation-rotation-minimizing-frames/); Macklin et al. (2016), XPBD ([DOI](https://doi.org/10.1145/2994258.2994272)).

## Decisões

Preferir operações diretas para formas simples; CSG em peças realmente sólidas. Superfícies intencionalmente abertas (folhas, hair cards, tecidos) não devem ser rejeitadas por teste de watertight. Validar por contrato semântico. Medir a qualidade com os mesmos casos de entrada e preservar versões legadas.

## Aprofundamento v0.2

[Laboratório do núcleo geométrico](core-lab.md). Propostas com pseudocódigo, testes e critérios de aceite; não resultados medidos.

**Atualização Clipper2:** o repositório original foi arquivado; usar [PolyClipping/Clipper2](https://github.com/PolyClipping/Clipper2) como referência de manutenção, verificar wrapper web. Ver [registro de dependências](dependencies.md).

## Enciclopédia v0.3

[Malhas, perfis e curvas](algorithms-mesh.md) · [Seeds e distribuição](algorithms-sampling.md).
