# Exportação — matriz de compatibilidade e round-trip

v0.7 · 30/11/2026 · plano de interoperabilidade; nenhuma versão de engine foi testada nesta edição. [Qualidade](quality.md) · [Baking](baking-lab.md).

## Matriz de representação

| Recurso | glTF/GLB core | Extensão/alternativa | Gate |
|---|---|---|---|
| malha, UV, normal, tangent | sim | MikkTSpace | atributos e winding |
| base/metal/roughness/AO | sim | ORM | cor linear/sRGB |
| alpha coverage/blend | sim | MASK/BLEND | sorting e mips |
| anisotropia | não no core | KHR_materials_anisotropy | tangente, fallback |
| sheen/clearcoat | não no core | KHR_materials_sheen/clearcoat | suporte e fallback |
| vidro/volume | não no core | transmission/volume/ior | espessura e render |
| rig, morphs, clips | sim | VRM para perfil humanoide | bind, poses |
| vento procedural | não | runtime, clips ou snapshot | receita e limites |
| shader custom GLSL | não | runtime separado, PBR bake | aparência aproximada |
| LOD | não há mecanismo core universal | arquivos separados, metadados/runtime | seleção e erro |
| textura comprimida | não no core | KHR_texture_basisu | decoder e mip |
| buffers comprimidos | não no core | EXT_meshopt_compression | decoder |
| connectors e semântica | extras custom | manifest | preservação pela engine |

Fonte: [glTF specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), [extensions registry](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0), [Khronos sample assets](https://github.khronos.org/glTF-Assets/), [VRM](https://vrm.dev/en/).

## Perfil de exportação

Portable: GLB core, PBR baked, fallback opaco/transparente documentado, sem extensões obrigatórias não validadas. Enhanced: extensões opcionais verificadas por target. Engine-specific: runtime shader/recipe separado, não confundir com GLB universal. Exportar LOD0/1/2 como arquivos ou nós com metadados explícitos; não assumir que todos os importadores interpretam esses dados.

## Round-trip por alvo

| Alvo | Casos a executar | Resultado atual |
|---|---|---|
| Three.js GLTFLoader | textura, extensões, rig, alpha, bounds | pendente |
| Blender | escala, orientação, material, ossos/morphs | pendente |
| Godot | import, animações, materiais e LOD | pendente |
| Unity | importador definido, rig, texturas e extensões | pendente |
| Unreal | importador definido, PBR, animação e escala | pendente |
| VRM viewer | humanoide, expressões, spring bones | pendente |

Não declarar suporte por engine sem versão, plugin e teste real. Para cada fixture, registrar exporterVersion, targetVersion, extensão usada/required, validator output, checksums, imagens e diferença geométrica/material.

## Receita de export

1. Validar atributos, índices, grupos, finitude, bind/morphs.
2. Preservar pivôs, hierarquia, semântica e unidades.
3. UV unwrap se necessário, bake, normal tangente e dilatação.
4. Gerar LODs e compressão somente com gates por domínio.
5. Exportar GLB, manifest e recipe; validar com [glTF Validator](https://github.com/KhronosGroup/glTF-Validator).
6. Reimportar no target e comparar com baseline.
7. Registrar fallback e avisos, não descartar diferenças silenciosamente.

[glTF Transform](https://gltf-transform.dev/) para pipeline, [Basis Universal](https://github.com/BinomialLLC/basis_universal), [KTX Software](https://github.com/KhronosGroup/KTX-Software). Ver [validação executável](validation-suite.md).

## v1.0 — evidência independente

[Validação GLB](export-evidence.md): fixtures estáticas sintéticas com Khronos e Three.js; engines adicionais e assets reais permanecem pendentes.
