# WebGL2 — shaders, render targets e baking

v0.7 · 30/11/2026 · [Backend](gpu-architecture.md) · [Baking](baking-lab.md).

## Passes e recursos

WebGL2 oferece GLSL ES 3.00, draw buffers, texturas 3D/array, transform feedback e framebuffer; não compute shaders nativos. Para simular campos, usar textura ping-pong: ler A, escrever B, trocar; nunca amostrar textura anexada ao framebuffer de escrita. Para render target float consultar EXT_color_buffer_float e verificar framebuffer; formato/filtragem e precisão dependem da capacidade.

| Pass | Entrada | Saída |
|---|---|---|
| estrutural | seed, UV/posição | height/máscaras |
| canais PBR | campo e contexto | base, ORM, normal |
| dilatação | atlas e máscara válida | padding |
| simulação | campo anterior + dt | campo seguinte |
| preview | buffers e materiais | framebuffer |

## GLSL completo de referência

O [shader de demonstração](assets/shaders/tile.frag) e [vertex shader](assets/shaders/fullscreen.vert) são arquivos ES 3.00 completos, com uniform de seed e escala. A demo [galeria](demo-gallery.md) inclui link para fontes. São exemplos didáticos de textura periódica; não implementar materiais dos produtos automaticamente. Compilar/linkar e ler log; validar precisão highp, uniform ativo e limites. Em Three.js, RawShaderMaterial com glslVersion apropriado pode exigir remoção da diretiva #version fornecida pelo arquivo, evitando duplicação.

## Baking UV

Rasterizar malha com clip position (2*uv−1,0,1), interpolar posição/normal/tangent de origem. Não usar culling de face por orientação original em UV se ilhas espelhadas; tratar winding e handedness. MRT quando suportado, fallback multipass. Guardar máscaras de ilhas; dilatar por chart, não misturar texels vizinhos de outra ilha. Normal em espaço tangente; cor linear no cálculo, codificar sRGB uma vez. Testar normal em superfícies espelhadas.

## Recursos e diagnósticos

Evitar alocar render targets por frame. Pool por dimensão/formato e dispose explícito; invalidar cache quando recipe hash/version muda. Monitorar compile/log, framebuffer, context loss, draw calls, VRAM estimada. EXT_disjoint_timer_query_webgl2 para tempo GPU quando disponível; resultados disjoint devem ser descartados. Readback assíncrono quando API/runtime permite, com filas limitadas. Nunca confiar em FPS isolado.

Referências: [WebGL2 specification](https://registry.khronos.org/webgl/specs/latest/2.0/), [EXT_color_buffer_float](https://registry.khronos.org/webgl/extensions/EXT_color_buffer_float/), [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices). Exemplo de teste local e CI em [validação](validation-suite.md).
