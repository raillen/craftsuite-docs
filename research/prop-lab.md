# PropCraft — laboratório de modelagem paramétrica

30/11/2026 · proposta técnica v0.2 · [Pesquisa principal](propcraft.md).

## Objetivo e contrato

Construir assets por componentes reutilizáveis, sem depender de modelos importados. A geometria deve resultar de dimensões reais, não de escalas arbitrárias aplicadas a primitivas. Toda peça deve ter identificador estável, slot material, transform local, limites e conectores. Separar componente visual, suporte, peça móvel e volume de colisão. O snapshot inicial do PropCraft era documentação, não aplicação; verificar o código antes de executar qualquer tarefa.

```ts
interface PartPlan {
  id: string;
  kind: 'panel' | 'sweep' | 'lathe' | 'loft' | 'solid';
  materialSlot: string;
  dimensions: readonly number[];
  connectors: readonly Connector[];
  parentId?: string;
}
interface Connector {
  id: string;
  position: readonly [number, number, number];
  normal: readonly [number, number, number];
  role: 'support' | 'hinge' | 'mount' | 'stack';
}
```

Pseudocódigo original e ilustrativo, não API existente. Normais de conectores precisam de orientação complementar para definir rotação completa.

## PROP-LAB-01 — cadeira

1. Definir largura/profundidade/altura de assento, espessura, inclinação do encosto, estilo de base e estofamento.
2. Gerar assento por perfil 2D arredondado e extrusão com bevel; usar loft de superelipse para almofada.
3. Calcular conectores inferiores a partir do contorno efetivo, não do bounding box isolado.
4. Construir pernas inclinadas por sweep de seção variável; extremidade inferior deve atingir plano de chão.
5. Gerar travessas e encosto respeitando o assento e apoios. Ferragens são detalhes opcionais por LOD.
6. Verificar centro de massa aproximado projetado no polígono de suporte como heurística visual, não garantia de engenharia estrutural.

Superelipse: x=a·sign(cos(t))·|cos(t)|^(2/n), y=b·sign(sin(t))·|sin(t)|^(2/n). n=2 elipse; n crescente aproxima retângulo. Amostrar adaptativamente por curvatura, evitando concentração excessiva perto das quinas. Testar n=2, 4, 8, limites de espessura e inclinação. Para tubo, frame transportado e raio mínimo positivo; caps somente em pontas fechadas.

## PROP-LAB-02 — barril e recipientes

Perfil radial r(y) controlado por pontos: base, bojo, ombro e boca. Construir parede interna e externa com espessura; não fechar boca indevidamente. Para barril de madeira, dividir em aduelas, aplicar bevel limitado pela largura e aros que seguem o perfil. Usar UV longitudinal nas aduelas e projeção circular no fundo. LOD distante: substituir juntas individuais por normal/height e manter aros essenciais.

```text
profile = sampleMonotonicSpline(controlPoints)
outer = revolve(profile, angularSegments)
inner = revolve(offsetProfile(profile, thickness), angularSegments)
join bottom + lip where intended
validate thickness, orientation, openings and UV seam
```

Offset real de perfil exige atenção à curvatura e auto-interseções; não basta subtrair raio se há trechos muito inclinados. Manter espessura positiva e evitar perfis com raio zero duplicado.

## PROP-LAB-03 — monitor e hard surface

Carcaça a partir de contorno chanfrado e profundidade, recessão frontal, vidro/tela separada, base e conector VESA opcional. Ventilação pode ser geometria no LOD0 e máscara no LOD1. Avaliar CSG somente para cavidades; para recortes passantes regulares, triangulação de contorno com furos pode ser mais simples. Gerar normais ponderadas em faces largas, preservar quinas intencionais.

## Gramática e restrições

O trabalho [Infinigen Indoors](https://arxiv.org/abs/2406.11824) combina biblioteca de assets com linguagem de restrições e resolução de arranjo. Adaptar o conceito, não o runtime Blender: tags de suporte, encaixe, orientação, distância e acesso; resolver por etapas e usar tentativa limitada com seed derivada. [Código](https://github.com/princeton-vl/infinigen), [documentação de assets semânticos](https://infinigen.cs.princeton.edu/docs/latest/StaticAssets.html), [galeria](https://infinigen.org/).

```text
choose archetype -> normalize parameters -> plan parts
for part in dependencyOrder:
    choose compatible connector
    generate with localSeed
    check collision against non-exempt neighbors
    adjust within allowed interval or reject candidate
emit geometry + semantic graph + diagnostics
```

Não resolver colisões com ruído ou deslocamentos aleatórios ilimitados. Definir pares de interseção permitida (parafuso/peça, encaixe) e proibir penetração inesperada. [Manifold](https://github.com/elalish/manifold) e [three-bvh-csg](https://github.com/gkjohnson/three-bvh-csg) devem ser comparados com os mesmos inputs válidos, incluindo recortes tangentes e peças quase coplanares.

## Matriz de validação

| Caso | Seeds/variações propostas | Gate |
|---|---|---|
| Cadeira | chair-001 a 020; base e braços | apoios no chão, nenhum componente solto |
| Barril | barrel-001 a 020; perfis e tampas | boca/int interior corretos, espessura e UV |
| Monitor | monitor-001 a 020; ângulos e suporte | cavidade, pivô e vidro sem z-fighting |
| CSG | furos pequenos, coplanaridade, tangência | sem degeneradas, volume e tempo registrados |
| Round-trip | 3 modelos × 3 LODs | GLB validado, dimensões e material consistentes |

Metas iniciais, não resultados. Registrar p50/p95, triângulos, draw calls e bytes. Ver [núcleo geométrico](core-lab.md), [baking](baking-lab.md) e [protocolo](benchmark-lab.md).
