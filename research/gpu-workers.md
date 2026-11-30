# CPU, WASM, workers, memória e interoperabilidade

v0.7 · 30/11/2026 · proposta. [Backend](gpu-architecture.md).

## Worker e ciclo de vida

UI envia jobId, receita validada, target e budget. Worker executa etapas, retorna progresso limitado e buffers tipados transferíveis. Transferir ArrayBuffer move propriedade e destaca buffer de origem; não reutilizar views destacadas. Para cache, copiar explicitamente ou manter owner. Cancelamento por mensagem e checkpoints; tarefas WASM monolíticas podem exigir worker descartável ou suporte de interrupção. Não atualizar UI com job antigo depois de troca de receita.

```ts
type Request = {id:string; kind:'generate'; recipe:unknown} |
               {id:string; kind:'cancel'};
type Reply = {id:string; kind:'progress'; stage:string; fraction:number} |
             {id:string; kind:'result'; positions:ArrayBuffer; indices:ArrayBuffer} |
             {id:string; kind:'error'; code:string; message:string};
```

Schema real deve definir versão, limites, errors e streams adicionais. Worker não recebe função, DOM ou GPU handles. Evitar shared memory por default; SharedArrayBuffer exige ambiente com cross-origin isolation e suporte; GitHub Pages não deve ser presumido adequado para isso.

## Bibliotecas WASM candidatas

| Biblioteca | Operação | Gate |
|---|---|---|
| [Manifold](https://github.com/elalish/manifold) | CSG | robustez, alocação e dispose |
| [xatlas-three](https://github.com/repalash/xatlas-three) | UV | atributos, seam e worker |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) | simplificação e compressão | atributos e erro |
| [Clipper2](https://github.com/PolyClipping/Clipper2) | offset/clipping | wrapper, licença e integer scaling |
| [OpenCascade.js](https://github.com/donalffons/opencascade.js) | CAD | tamanho, tempo e licença |

Inicializar módulo uma vez por worker, medir cold/warm, controlar heap e dispose conforme API. A memória linear pode crescer e invalidar views; não guardar view antiga. Para robustez numérica, converter unidades e tolerâncias explicitamente; não usar epsilon único em todas as escalas. Ver [licenças](dependencies.md).

## Exportação interoperável

GLB: malhas indexadas, atributos, texturas, skin/morphs/clips e extensões conforme suporte. OBJ: geometria/UV/normal, não rig completo. VRM: perfil de humanoide e extensões específicas; não renomear GLB como VRM. JSON: receita e metadados, não substitui malha exportável. KTX2/Basis: compressão de textura, conferir decoder. Não empacotar shaders arbitrários como se engines fossem executá-los.

Teste com [glTF Validator](https://github.com/KhronosGroup/glTF-Validator), [glTF Transform](https://gltf-transform.dev/), [Khronos Sample Assets](https://github.khronos.org/glTF-Assets/) e [VRM spec](https://vrm.dev/en/). Registrar engine/version e extensões required/used. [Protocolo](validation-suite.md).
