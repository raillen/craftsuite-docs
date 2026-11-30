# Enciclopédia — seeds, amostragem e distribuição espacial

30/11/2026 · v0.3 · [Core](core-lab.md) · [FloraGen](flora-lab.md) · [Cabelo](hair-lab.md).

## RNG-101 — streams determinísticos

IDs estáveis desacoplam alterações de estilo, material, geometria e órgãos. Um RNG global torna todo asset sensível à inserção de uma única chamada. Derivar streams por versão, domínio e ID, fixar ordenação e codificação; não mudar algoritmo de receitas antigas sem migração.

```ts
export function seed32(parts: readonly string[]): number {
  // JSON preserva fronteiras entre campos; UTF-8 explícito.
  const bytes = new TextEncoder().encode(JSON.stringify(parts));
  let h=2166136261;
  for(const b of bytes) h=Math.imul(h^b,16777619);
  return h>>>0;
}
export function rng(seed:number) {
  let s=seed>>>0;
  return () => {
    s=(s+0x6D2B79F5)>>>0;
    let t=Math.imul(s^(s>>>15),s|1);
    t^=t+Math.imul(t^(t>>>7),t|61);
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}
```

FNV-1a/Mulberry32 são exemplos, não API obrigatória. Não são criptográficos; colisões de 32 bits são possíveis. Fixar golden vectors, inclusive caracteres Unicode. Evitar Math.random no gerador. Para parâmetros correlacionados (altura, largura, densidade), usar variáveis latentes e constraints em vez de sorteio independente. Um preset é uma distribuição controlada, não uma coleção de números aleatórios.

## SAMPLE-101 — amostragem uniforme de triângulo

Para r1,r2 uniformes [0,1), s=sqrt(r1), pesos (1−s,s(1−r2),sr2) são baricêntricos uniformes em área. Escolher triângulo com probabilidade proporcional à área, depois interpolar posição, UV e normal; renormalizar normal.

```ts
type Vec3=readonly [number,number,number];
export function sampleTriangle(a:Vec3,b:Vec3,c:Vec3,random:()=>number):Vec3 {
  const s=Math.sqrt(random()), r=random();
  const u=1-s,v=s*(1-r),w=s*r;
  return [u*a[0]+v*b[0]+w*c[0],
          u*a[1]+v*b[1]+w*c[1],
          u*a[2]+v*b[2]+w*c[2]];
}
```

Pré-calcular distribuição cumulativa por área (ignorar degeneradas); busca binária O(log n) por amostra, alias table opcional para muitos pontos. Posição em espaço local consistente. Para densidade variável, ponderar áreas por máscara e rejeitar amostras dentro do triângulo de acordo com densidade normalizada; documentar aproximação.

## SAMPLE-102 — Poisson Disk

Fonte: [Bridson, Fast Poisson Disk Sampling in Arbitrary Dimensions (2007)](https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf). Manter distância mínima r; grade 2D de célula r/√2; lista ativa. Para cada ponto ativo, tentar até k candidatos no anel [r,2r]. Aceitar dentro do domínio e suficientemente longe de vizinhos; se não houver sucesso, retirar ponto ativo.

```text
grid = cells(r / sqrt(2))
active = [initial]
while active not empty and count < budget:
    i = chooseActiveIndex(random)
    accepted = false
    repeat k times:
        theta = 2*pi*random()
        radius = r*sqrt(1+3*random())  // uniforme por área do anel 2D
        q = active[i] + radius*(cos(theta),sin(theta))
        if inDomain(q) and allNearbyDistances(q) >= r:
            insert q into grid and active
            accepted = true; break
    if not accepted: remove active[i]
```

Em 3D volumétrico usar células r/√3 e distribuição por volume; na superfície, a distância Euclidiana pode ser conservadora em folhas próximas desconectadas. Para scalp, usar regiões e distâncias geodésicas aproximadas ou rejeição 3D consciente de conectividade. Para plantas sobre terreno, amostrar superfície e rejeitar inclinação/água/ocupação. Não confundir Poisson Disk com Poisson point process. [Implementação JS 2D](https://github.com/kchapelier/fast-2d-poisson-disk-sampling) como referência de API e custo.

## SAMPLE-103 — filotaxia e discos

Em disco, raio R√u distribui uniformemente por área. Sequência radial determinística para órgãos: r_i=R√((i+0,5)/N), θ_i=i·π(3−√5). Em caule, alternar ângulo e internódio segundo espécie; oposição, espiral ou verticilo. Não usar ângulo dourado universalmente. Para flores, preservar simetria e ancoragem da corola.

## SAMPLE-104 — campos de direção

Projetar direção d no plano tangente à normal unitária n: d_t=d−n dot(d,n). Se norma próxima de zero, definir fallback por região (ex.: redemoinho). Integrar Euler com passo pequeno ou midpoint/RK2 para curvas mais estáveis; reprojetar à superfície quando necessário. Curl noise em 2D a partir de potencial ψ: (∂ψ/∂y, −∂ψ/∂x), campo de divergência zero no contínuo. Em superfície curva, projeção não garante divergência zero. Aplicar em cabelo, vento e partículas.

## Aceite

| Teste | Evidência |
|---|---|
| RNG | mesmos vetores de saída e sub-seeds por versão |
| Triângulos | frequência proporcional à área, centroides próximos ao analítico |
| Poisson | todos pares respeitam r; orçamento e domínio |
| Filotaxia | ângulos e internódios previstos por preset |
| Campo | ausência de NaN e passos fora do domínio, singularidades tratadas |

Exemplos ilustrativos, não executados nesta revisão. Não prometer distribuição perfeita em domínio truncado, nem igualdade entre GPU/CPU sem teste.
