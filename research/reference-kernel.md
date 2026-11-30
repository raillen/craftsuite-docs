# Núcleo de referência executável — malhas e invariantes

v0.9.4 · 30/11/2026. [Código original](assets/mesh.mjs) · [Exportador GLB](assets/glb.mjs) · [Atlas](visual-atlas.md).

## Operações implementadas

| Função | Contrato | Limite |
|---|---|---|
| box | dimensões positivas, centro, 12 triângulos | vértices compartilhados, normais suaves se recomputadas |
| sweep | caminho aberto, raio positivo por anel, frames transportados | seção circular, sem UV/auto-interseção/curva fechada |
| lathe | perfil ascendente de raio positivo, tampas | sem espessura interna, polos e UV |
| merge | concatena buffers com offset de índices | não solda ou executa booleanas |
| inspectMesh | finitude, índices, áreas, incidência e orientação de arestas, bounds, volume | não detecta todas as auto-interseções nem vértices non-manifold |
| normals | média ponderada por área | não preserva hard edges ou tangentes MikkTSpace |

Sweep usa transporte por menor rotação, reortogonalização e rejeição de vetores degenerados; cap gera vértice central e triângulos com winding coerente. A condição de raio vs curvatura e teste de colisão são responsabilidade de versão posterior. Lathe exige perfil crescente para orientar faces externas; não serve como recipiente oco sem extensão. O volume assinado é apenas diagnóstico de orientação em componentes fechados, não volume físico de união quando há interseções.

## Testes

Node test verifica volume de caixa e cilindro, área/continuidade de winding, fronteiras abertas, degeneração, normais unitárias e round-trip GLB. Fixtures incluem cadeira, barril, casa, árvore e mechas; são modelos didáticos mínimos. Não substituir CSG/UV existentes nem copiar API dos produtos. [Geometria](algorithms-mesh.md) e [Validação](validation-suite.md).

## Próximas operações

Loft generalizado com correspondência de perfis; bevel de contorno com offset; sweep de perfil customizado, UV seam, normais hard/smooth; CSG via Manifold, SDF/Surface Nets/Dual Contouring, teste de colisão robusto. Não prometer que foram implementados. [Backlog](documentation-backlog.md).
