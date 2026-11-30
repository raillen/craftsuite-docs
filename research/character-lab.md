# CharsCraft — anatomia, vestuário e rigging

30/11/2026 · proposta técnica v0.2 · [Pesquisa principal](charscraft.md) · [Cabelos](hair-lab.md).

## CHAR-ANAT-01 — topologia semântica

Manter o gerador de corpo contínuo e associar IDs a loops de clavícula, axila, cotovelo, joelho, órbita, lábios e dedos. A topologia deve permitir personalização e deformação mantendo correspondência de vértices quando morphs são usados. Não remeshear aleatoriamente durante uma expressão. Testar landmarks em proporções extremas e medidas coerentes.

[MakeHuman](https://github.com/makehumancommunity/makehuman), [MPFB2](https://github.com/makehumancommunity/mpfb2), [libigl](https://libigl.github.io/libigl/tutorial/) e [Bounded Biharmonic Weights](https://igl.ethz.ch/projects/bbw/) como referências. Manter geração por código; licenças de malhas, morphs e software são separadas.

## Skinning e corretivos

Skinning linear (LBS): p' = soma(w_i · M_i · p). Pesos não negativos e soma 1; M inclui transformação atual e inversa do bind. Testar pose neutra, 90° de cotovelo, torção de antebraço, joelho, ombro, punho e preensão. DQS pode reduzir colapso em torção, mas glTF padrão usa LBS. Priorizar corretivos por pose exportáveis como morph targets para distorções importantes. [Pose Space Deformation](https://doi.org/10.1145/344779.344862) como referência. Não presumir que morphs corretivos são acionados automaticamente em qualquer engine: exportar clips ou contrato de runtime.

Para pesos iniciais, influência por distância aos segmentos e restrições anatômicas; comparar suavização e BBW offline. Não permitir influência cruzada entre dedos ou lados. Limitar influências conforme engine alvo e renormalizar. Reimportar rig, animações e morphs.

## CHAR-ANAT-02 — rosto e expressões

Landmarks em superfície, loops em olhos/lábios, pálpebras com espessura e contato sobre esfera ocular; narinas e cavidade oral conforme nível de detalhe. Morfologia e expressão independentes; expressões (sorriso, franzir, surpresa, blink) e visemas com deltas estáveis. Atlas deriva de landmarks, não coordenadas fixas para todos os rostos. [VRM](https://vrm.dev/en/) e [three-vrm](https://github.com/pixiv/three-vrm) para expressões e spring bones; verificar extensão e licença do material.

## CHAR-CLOTH-01 — moldes

A implementação oficial [GarmentCode](https://github.com/maria-korosteleva/GarmentCode) complementa o estudo do [GarmentCode-Draping](https://github.com/AstitvaSri/GarmentCode-Draping). [Guia de execução](https://github.com/maria-korosteleva/GarmentCode/blob/main/docs/Running_garmentcode.md). Estudar representação de painéis 2D, curvas de borda, costuras e medidas. Não importar pipeline pesado como dependência padrão.

Começar com camiseta: frente/costas, manga esquerda/direita, gola. Definir perímetros de cava e cabeça de manga compatíveis, folga em tórax e cintura, comprimento. Triangular painéis com resolução consistente; associar pares de bordas por comprimento de arco e costurar. Inicializar ao redor do corpo, conformar, relaxar e validar abertura real. Roupas soltas não devem ser shrinkwrap integral. Preservar UV do molde, tags de costura e bordas.

## CHAR-CLOTH-02 — relaxação XPBD

Para constraint de distância C(p)=|p1−p2|−restLength, compliance α, passo Δt e inversas de massa w1,w2: α̃=α/Δt²; Δλ=(-C−α̃λ)/(w1+w2+α̃). Aplicar Δp_i=w_i·∇C_i·Δλ. Tratar distância zero e denominador nulo. Reset/acúmulo de λ conforme integrador e passo; não reutilizar indefinidamente entre builds. [XPBD paper](https://doi.org/10.1145/2994258.2994272), [implementação C++](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics), [demo web](https://github.com/InteractiveComputerGraphics/physics-simulation).

Usar somente durante build experimental: iterações fixas, pins, constraints de costura/stretch/bend e projeção de colisão SDF. O conform atual já usa campo suave e Taubin, então testar ganho real sobre baseline. Em runtime, rig e corretivos dependentes da pose. Simulação não elimina necessidade de validar interseções.

## Dobras e materiais

Macro em geometria (gravidade e tensão), micro em normal. Usar distância de costura, eixo do membro, compressão relativa e curvatura. Dobras em cotovelo e joelho variam com pose. Não aplicar ruído uniforme a toda roupa. Combinar textura de trama em escala física, costura e roughness.

## Aceite

| Experimento | Métrica/evidência |
|---|---|
| 5 biotipos × 6 poses | penetração de roupa, área de triângulos degenerados, volumes |
| mãos e grip | quiralidade, dedos, pesos, clip exportado |
| rosto | landmarks, blink, boca e morphs em 3 ângulos |
| camiseta e casaco | cava, gola, folga e costura real |
| GLB/glTF | validator, escala, bind, animações, morphs e fallback de shader |

Registrar baseline e propostas separadamente. [Protocolo](benchmark-lab.md).
