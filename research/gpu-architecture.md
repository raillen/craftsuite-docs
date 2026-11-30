# Backend de geração — WebGL2, WebGPU, WASM e CPU

v0.7 · 30/11/2026 · arquitetura proposta. [Craft Core](core-lab.md).

## Separação de responsabilidades

Domínio gera receita e grafo semântico; backend executa operações; renderer apresenta resultado; exporter produz asset portável. Não acoplar modelo de árvore à API de desenho. CPU/TS é baseline para geometria e reprodução headless. WASM acelera bibliotecas de sólidos/UV/simplificação; WebGL2 executa fragment/vertex, rasterização e ping-pong; WebGPU permite compute e storage buffers. GLSL e WGSL são linguagens diferentes, não substituição textual automática.

| Tarefa | CPU/TS | WASM | WebGL2 | WebGPU |
|---|---|---|---|---|
| gramática e constraints | preferido | opcional | não | opcional |
| sweep/loft | baseline | opcional | deformação de malha | geração em buffers |
| CSG e UV | adaptador | candidato | não recomendado | experimental |
| PBR e bake UV | referência | opcional | preferido | candidato |
| SDF/extração | baseline | candidato | campo em textura | compute |
| vento/água | receita | opcional | vertex/fragment | compute/vertex |
| LOD/compressão | coordenação | candidato | preview | experimental |
| export GLB | preferido | compressão | readback | readback |

## Negociação de capacidade

```ts
interface BackendCaps {
  backend: 'cpu' | 'wasm' | 'webgl2' | 'webgpu';
  compute: boolean;
  maxTextureSize: number;
  maxBufferBytes?: number;
  floatRenderTargets: boolean;
  storageBuffers: boolean;
  readback: boolean;
}
```

Em WebGL2 consultar extensões/limites e framebuffer completeness, não presumir render target float. Em WebGPU usar navigator.gpu, requestAdapter, adapter.features/limits, requestDevice com requisitos mínimos, device.lost e error scopes. Se indisponível, fallback sem mudar parâmetros da receita; registrar backend real e diferenças de tolerância. Context loss deve liberar/recuperar recursos a partir de receita e CPU cache.

## Pipeline por projeto

PropCraft/PolyCraft: CPU+WASM para booleanas e topologia; GPU para materiais, bake e detalhes animados. FloraGen: grafo CPU, geração de ramos por sweep; compute opcional para campo implícito/folhas e vento, com buffers exportáveis. CharsCraft: landmarks, topologia e rig CPU; GPU para deformação, cabelo, cloth experimental e shading. Manter caminhos de export determinísticos sem viewport.

## Contrato de performance

Medir geração, upload, compilação de shader, bake, frame GPU e readback separadamente. Um resultado GPU só é ganho se considerar custo de transferência e inicialização. Não bloquear UI por readPixels a cada frame. Fixar budgets por asset e cancelamento cooperativo. [WebGPU spec](https://gpuweb.github.io/gpuweb/) · [WGSL spec](https://gpuweb.github.io/gpuweb/wgsl/) · [WebGL2 spec](https://registry.khronos.org/webgl/specs/latest/2.0/) · [Three.js WebGPU](https://threejs.org/manual/en/webgpurenderer).

[WebGL2](gpu-webgl.md) · [WebGPU](gpu-webgpu.md) · [Workers e WASM](gpu-workers.md).
