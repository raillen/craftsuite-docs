# Protocolo de benchmarks e regressão para agentes

30/11/2026 · proposta v0.2. Nenhum benchmark dos produtos foi executado nesta revisão.

## Finalidade

O agente deve demonstrar ganho, não apenas concluir que uma implementação parece melhor. Separar geometria, material, render e exportação. Uma comparação precisa fixar commit, receita, seed, versão, câmera, luz, resolução, navegador, dispositivo e pipeline. Guardar dados brutos e imagens autorizadas.

## Registro de experimento

```json
{
  "id": "HAIR-03",
  "project": "charscraft",
  "status": "proposed",
  "baselineCommit": null,
  "candidateCommit": null,
  "recipe": "hair-bob-001",
  "seed": "hair-bob-001",
  "lod": 0,
  "hardware": null,
  "browser": null,
  "metrics": null,
  "evidence": [],
  "notes": "Example only; no measurement."
}
```

Estado permitido: proposed, running, measured, accepted, rejected, blocked. Só usar measured quando dados existirem; accepted exige gates e revisão artística quando aplicável. Não publicar receitas, imagens ou código de repositórios privados sem autorização.

## Processo

1. Selecionar conjunto de seeds fixas, presets e extremos válidos; registrar inputs.
2. Rodar testes e build da baseline. Medir geração separada de render, inicialização WASM e bake.
3. Capturar frente, lateral, costas, 3/4 e topo; PBR, clay e wireframe, sem rotação aleatória.
4. Executar candidato no mesmo ambiente, com aquecimento e repetições; registrar p50/p95, não apenas melhor tempo.
5. Exportar GLB, rodar [glTF Validator](https://github.com/KhronosGroup/glTF-Validator), reimportar em Three.js e ferramenta alvo (Blender/Godot/Unity/Unreal conforme escopo).
6. Comparar métricas, revisar imagens e documentar falhas; manter baseline se ganho não comprovado.

## Métricas

| Métrica | Definição |
|---|---|
| Silhouette IoU | área de interseção das máscaras / união; câmera fixa |
| Erro de superfície | distância amostrada a referência, preferencialmente simétrica; informar amostragem |
| Degeneradas | área abaixo de tolerância dependente da escala |
| Penetração | distância negativa além de tolerância; excetuar contatos autorizados |
| Conectividade | componentes e relações semânticas esperadas |
| UV | distorção e overlap indevido; não confundir UV repetido intencional |
| Skinning | soma de pesos, juntas válidas, deformação em pose |
| Performance | p50/p95 CPU e GPU; draw calls, triângulos, overdraw, memória |
| Portabilidade | validade, bounds, escala, materiais, clips, morphs e extensões |

Para IoU de LOD, avaliar múltiplos ângulos e distâncias de uso; não definir uma única métrica universal. Frame time é mais informativo que FPS médio; timer GPU pode ser assíncrono e disjoint, descartar resultados inválidos. Medir com e sem sombras e transparência.

## LOD e compressão

[meshoptimizer](https://github.com/zeux/meshoptimizer) dispõe de simplificação considerando atributos; preservar seams, material, bordas semânticas e pesos quando aplicável. [glTF Transform simplify](https://gltf-transform.dev/modules/functions/functions/simplify) usa meshoptimizer; testar efeito de weld em atributos e seams. Não simplificar sem verificar skinning/morphs, conectores e LOD de folhagem. Compressão de buffers e texturas é etapa separada; [Basis Universal](https://github.com/BinomialLLC/basis_universal), [KTX Software](https://github.com/KhronosGroup/KTX-Software). Registrar suporte de decoder e extensões.

## Gates propostos por categoria

| Projeto | Gate obrigatório |
|---|---|
| PropCraft | apoio, conectores, partes móveis e espessura |
| PolyCraft | reservas, aberturas, cobertura, circulação e receitas legadas |
| FloraGen | grafo conectado, órgãos ancorados, silhueta de espécie e LOD |
| CharsCraft | anatomia, cobertura, cabelo, rig, poses e round-trip |
| Todos | índices válidos, finitude, normais, material e seed |

Ferramentas: [Playwright](https://github.com/microsoft/playwright), [fast-check](https://github.com/dubzzz/fast-check), [pixelmatch](https://github.com/mapbox/pixelmatch). Fixar hardware/driver para regressão pixel a pixel; em máquinas diferentes usar tolerância e métricas geométricas. Manter screenshots com metadados e revisão humana.

## Tarefas para agentes

Ler [roadmap](roadmap.md) e pesquisa do projeto. Escolher um experimento, localizar código vigente, verificar licença, criar branch, preservar presets, acrescentar testes, registrar antes/depois e abrir revisão. O documento não autoriza alterar projetos irmãos automaticamente.
