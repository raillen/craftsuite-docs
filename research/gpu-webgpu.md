# WebGPU — compute, buffers e estratégias de migração

v0.7 · 30/11/2026 · proposta. [Backend](gpu-architecture.md).

## Compute e limites

Compute é indicado para grandes lotes de operações independentes ou campos densos; gramática recursiva e controle irregular podem permanecer CPU. Limites reais de workgroups, bindings, storage buffer e tamanho máximo vêm de adapter/device. WGSL possui regras de layout/alinhamento específicas; vec3<f32> em estruturas pode exigir padding de 16 bytes. Não reinterpretar BufferGeometry arbitrariamente como struct GPU sem contrato.

```wgsl
struct Params { count: u32, time: f32, amplitude: f32, frequency: f32 };
@group(0) @binding(0) var<storage, read> input: array<vec4<f32>>;
@group(0) @binding(1) var<storage, read_write> output: array<vec4<f32>>;
@group(0) @binding(2) var<uniform> params: Params;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let i = id.x;
  if (i >= params.count) { return; }
  let p = input[i];
  let y = params.amplitude * sin(params.frequency * p.x + params.time);
  output[i] = vec4<f32>(p.x, p.y + y, p.z, p.w);
}
```

Exemplo de deformação independente (não gera topologia nem normais). Buffer input/output têm count entradas de 16 bytes; Params 16 bytes; dispatch ceil(count/64). Conferir limites, count e binding sizes; para zero entradas não despachar. Normais exigem derivadas ou pass adicional. Não usar output do frame anterior sem intenção de integração.

## Extração e estruturas variáveis

Para Marching Cubes/Surface Nets: pass 1 classifica células e calcula contagem; prefix scan; pass 2 escreve vértices/índices; pass 3 normais e bounds; readback se export. Atomic append é alternativa com capacidade fixa e flag de overflow; ordem pode variar, não usar como ID sem ordenação canônica. Para dual contouring adaptativo, transições entre níveis precisam de algoritmo explícito. Para cabelo/folhas, instancing com buffers de transforms e IDs; preservar anchor/parent.

## Sincronização e export

WebGPU command encoder, submit, buffer staging COPY_DST|MAP_READ, copyBufferToBuffer, mapAsync, copiar bytes e unmap. Não mapear buffer enquanto GPU usa. Recursos GPU não serializáveis; receita e buffers CPU exportáveis. Se GPU lost, reconstruir via receita/cache. Validar paridade dentro de tolerância, não prometer bitwise entre drivers.

## Migração incremental

1. Identificar gargalo com baseline.
2. Implementar adaptador isolado e fallback CPU/WebGL2.
3. Verificar layouts, limites, dispatch, erros e cancelamento.
4. Comparar resultado e custo total incluindo readback.
5. Exportar e reimportar; registrar backend e diferenças.

Fontes: [WebGPU](https://gpuweb.github.io/gpuweb/), [WGSL](https://gpuweb.github.io/gpuweb/wgsl/), [WebGPU samples](https://webgpu.github.io/webgpu-samples/), [Three.js WebGPU renderer](https://threejs.org/manual/en/webgpurenderer). Nenhum pipeline GPU dos produtos foi executado nesta revisão.
