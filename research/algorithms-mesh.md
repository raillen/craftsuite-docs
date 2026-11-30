# Enciclopédia — construção de malhas, perfis e curvas

30/11/2026 · v0.3 · exemplos de referência, não código dos produtos. [Núcleo](core-lab.md) · [Geometria](geometry.md).

## GEO-101 — perfil de superelipse

A superelipse permite controlar transição de elipse a retângulo arredondado. Aplicações: estofados, eletrônicos, anéis de corpo e perfis de mecha. Parâmetros a,b>0 (semieixos), n≥2 (expoente). Fórmula p(t)=(a·sgn(cos t)|cos t|^(2/n), b·sgn(sin t)|sin t|^(2/n)).

```ts
export function superellipse(a: number, b: number, n: number, count: number) {
  if (![a,b,n,count].every(Number.isFinite) || a<=0 || b<=0 || n<2 ||
      !Number.isInteger(count) || count<8 || count>4096) throw new Error('profile');
  const pow = (v: number) => Math.sign(v)*Math.pow(Math.abs(v),2/n);
  return Array.from({length:count},(_,i)=>{
    const t=2*Math.PI*i/count;
    return [a*pow(Math.cos(t)),b*pow(Math.sin(t))] as const;
  });
}
```

O perfil não repete o primeiro ponto; a costura indexada fecha a última aresta. Amostragem angular uniforme é apenas baseline: para expoentes altos, reamostrar por comprimento de arco e erro de corda. Validar área, orientação, bounds e continuidade. Para n=2, a área analítica πab serve como referência aproximada; aumentar resolução até convergência. Não aplicar a mesma topologia a n arbitrariamente alto sem validar.

## GEO-102 — lathe e espessura

Para um perfil ordenado (r,y), gerar anéis (r cos θ,y,r sin θ). UV: u=θ/2π, v=comprimento acumulado do perfil normalizado. Duplicar seam UV, não duplicar vértices coincidentes no eixo. Inverter winding para superfície interna. Ao fechar fundo ou boca, construir cap ou anel de ligação conforme intenção.

```ts
type ProfilePoint = readonly [radius:number, y:number];
export function latheSide(profile: readonly ProfilePoint[], sides: number) {
  if (!Number.isInteger(sides)||sides<3||sides>1024||profile.length<2||
      profile.some(([r,y])=>!Number.isFinite(r)||!Number.isFinite(y)||r<=0))
    throw new Error('positive-radius side only');
  const p:number[]=[], uv:number[]=[], idx:number[]=[];
  const arc=[0];
  for(let j=1;j<profile.length;j++){
    const [r,y]=profile[j], [r0,y0]=profile[j-1];
    const d=Math.hypot(r-r0,y-y0);
    if(d===0) throw new Error('duplicate profile point');
    arc.push(arc[j-1]+d);
  }
  for(let j=0;j<profile.length;j++) {
    const [r,y]=profile[j];
    for(let i=0;i<=sides;i++){
      const a=2*Math.PI*i/sides;
      p.push(r*Math.cos(a),y,r*Math.sin(a));
      uv.push(i/sides,arc[j]/arc.at(-1)!);
    }
  }
  for(let j=0;j<profile.length-1;j++)for(let i=0;i<sides;i++){
    const a=j*(sides+1)+i,b=a+sides+1;
    idx.push(a,b,a+1,a+1,b,b+1);
  }
  return {positions:new Float32Array(p),uv:new Float32Array(uv),
          indices:new Uint32Array(idx)};
}
```

Exemplo limitado a raios positivos e perfil externo ascendente; não gera tampas, normais, parede interna ou eixo. Para perfil invertido, rever winding. Em produção calcular normais derivadas do perfil; para cilindro ascendente as faces devem apontar radialmente para fora. Casos de teste: cilindro (área lateral 2πrh), tronco de cone, bojo, boca, seam, perfil degenerado. Evitar espessura por simples subtração radial em superfície inclinada; offset 2D pode auto-intersectar.

## GEO-103 — sweep de perfil variável

Usar tangentes por diferença central ou derivada da curva e frames transportados. Se t0 e t1 são tangentes unitárias, eixo=cross(t0,t1), cos=dot(t0,t1). Para eixo não degenerado, Rodrigues transporta a normal pelo menor giro. Se quase paralelas, reutilizar e reprojetar. Se opostas, subdividir a curva ou tratar por fallback determinístico. Reortogonalizar a normal e construir binormal.

```ts
import { Vector3, Quaternion } from 'three';
export function transportNormal(t0:Vector3,t1:Vector3,n:Vector3) {
  const a=t0.clone().normalize(), b=t1.clone().normalize();
  if(a.lengthSq()<1e-12||b.lengthSq()<1e-12||a.dot(b)<-0.9999)
    throw new Error('split degenerate/reversed tangent');
  const out=n.clone().applyQuaternion(new Quaternion().setFromUnitVectors(a,b));
  out.addScaledVector(b,-out.dot(b));
  if(out.lengthSq()<1e-12) throw new Error('invalid initial normal');
  return out.normalize();
}
```

Trecho Three.js, não compilado nesta revisão. Em curva fechada distribuir twist residual ao longo do arco. Testar reta, arco, hélice, inflexão, quase reversão, curva fechada. A referência [Rotation Minimizing Frames](https://www.microsoft.com/en-us/research/publication/computation-rotation-minimizing-frames/) apresenta método double reflection mais preciso; comparar antes de trocar código existente. Perfil pode ser elíptico, poligonal, retangular chanfrado ou custom. Aplicações: tubos, raízes, cabelos, corrimãos.

## GEO-104 — bevel, CSG e triangulação

| Operação | Estratégia | Quando evitar |
|---|---|---|
| Bevel de contorno | offset 2D, anéis intermediários, caps | raio maior que detalhe mínimo |
| Furo passante regular | contorno + hole + triangulação | sólidos com cavidades cruzadas |
| CSG sólido | Manifold ou BVH-CSG, validar volume | folhas/cards abertos |
| Fusão orgânica | SDF local e extração | união de peças rígidas simples |

Usar [Earcut](https://github.com/mapbox/earcut), [Clipper2 atual](https://github.com/PolyClipping/Clipper2), [Manifold](https://github.com/elalish/manifold). O wrapper para web precisa de licença e compatibilidade próprias. Ver [dependências](dependencies.md).

## GEO-105 — validação de malha

Verificar finitude, índices, triângulos com área próxima de zero, atributos alinhados, grupos de material, winding e bordas. Contagem de arestas por índices só é válida após consideração de seams duplicadas; weld geométrico para diagnóstico com tolerância não deve destruir UV/normal. Aresta em uma face é fronteira; em duas é regular; em mais de duas é non-manifold por incidência. Não detecta sozinho auto-interseção nem vértice não manifold. Superfícies abertas intencionais exigem contrato específico. Use [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) para consultas de proximidade e colisão.

## Gate de integração

Exemplos independentes, não substituem funções existentes. Verificar versão de Three.js, TS target (Array.at exige ES2022), testes numéricos e exportação. Referências de código desta página são originais, ilustrativas e não foram compiladas nesta edição.
