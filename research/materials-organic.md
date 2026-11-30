# Materiais — tecido, couro, pele, cabelo e botânica

v0.4 · 30/11/2026 · [Catálogo](material-catalog.md) · [Cabelo](hair-lab.md) · [Vestuário](character-lab.md).

## Tecido

Separar microtrama, mesodobras e macro geometria. Coordenadas UV por molde; fibras orientadas em urdume/trama. Linho e algodão: grid de bandas cruzadas com alternância de altura; denim: sarja diagonal (índice de entrelaçamento dependente de linha/coluna), dois tons de fio; seda/veludo: reflexo direcional ou sheen. Evitar moiré por filtragem, mip e redução de microdetalhe com distância.

| Preset | Roughness inicial | Campo | Export |
|---|---:|---|---|
| algodão/linho | .65–.9 | trama, fio irregular | PBR |
| jeans | .6–.9 | sarja, costura e desgaste | PBR |
| lã | .75–.95 | fibras e fuzz | PBR/sheeen opcional |
| seda | .25–.55 | anisotropia | anisotropy opcional |
| veludo | .55–.85 | grazing sheen | sheen opcional |
| couro | .4–.8 | poros, dobras e borda | PBR/clearcoat opcional |

Costura deve usar curva de borda e spacing físico, geometria em close e mapa no LOD. Compressão/tensão derivam de fitting e pose, não noise uniforme. Ver [Filament material models](https://google.github.io/filament/main/materials.html) e [KHR_materials_sheen](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_sheen/README.md).

## Pele estilizada

Base por região anatômica (maçãs, orelha, nariz, lábio, mãos), variação de baixa frequência e máscara de microtextura. Evitar associação automática de características físicas a etnia; parâmetros independentes e direção artística. Metallic 0; roughness inicial .35–.7 por região; subsurface/scattering aproximado no preview se suportado. Não gravar luz no albedo. Normal suave e anatomia têm mais impacto que poros em personagem low poly. Lábios e pálpebras seguem landmarks, olhos exigem materiais separados.

## Cabelo

Tangente longitudinal, raiz-ponta, dois lobos especulares, clumps e cavity. Atlas de cards: coverage, base color, direction, depth aproximada e normal. Para mecha sólida, usar UV longitudinal e reflexo orientado; para anime, faixa de highlight controlada por normal/tangent e paleta. [Marschner](https://graphics.stanford.edu/papers/hair/) e [Three.js Hair Shader](https://github.com/creategamecharacters/threejs-hair-shader). PBR anisotropy pode ser fallback, não equivalência física. Testar couro cabeludo, contraluz, sorting e mip de alpha.

## Folhas, pétalas, casca e musgo

| Órgão | Campo | Roughness | Observação |
|---|---|---:|---|
| folha | nervura central, secundárias, margem, pigmento | .35–.8 | translucência e face inferior |
| pétala | veios, pigmento radial, bordas | .4–.8 | fina, sem metallic |
| casca | fissuras longitudinais, placas | .65–.95 | fluxo de tronco e junções |
| musgo | cobertura por umidade, cavidade e altura | .75–.95 | distribuição semântica |
| fruto | gradiente maturação, poros, manchas | .25–.75 | variação por órgão |
| agulha | fibra, tonalidade e agrupamento | .45–.8 | alpha/mesh conforme LOD |

Folha: coordenada v da base à ponta, largura w(v), distância à nervura central e linhas secundárias inclinadas; derivar altura e cor do mesmo campo. Pétala: pigmento radial com veios e gradiente de ponta. Material de folha com contraluz não é automaticamente glTF transmissivo realista; usar fallback e testar suporte. Atlas de folhagem precisa padding e alpha coverage. Ver [Algorithmic Botany](https://algorithmicbotany.org/papers/), [FloraGen lab](flora-lab.md).

## Gates

Avaliar sob luz frontal e contraluz, mips, seam, cor e direção de fibra. Comparar material em diferentes poses/espécies; validar exportação e alpha. Não foram renderizados personagens ou árvores dos produtos.
