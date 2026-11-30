# AGENTS.md — CraftSuite Docs

## Propósito

Base pública de pesquisa técnica para apoiar agentes e desenvolvedores. Leia research/index.md, depois o documento do projeto alvo e research/roadmap.md, research/quality.md e research/references.md. No site publicado, use llms.txt para localizar Markdown e llms-full.txt para contexto completo.

## Regras

1. Markdown em research/ é a fonte canônica. Não duplicar texto em HTML manual; não editar dist.
2. Preserve IDs de tarefas, links relativos, títulos estáveis e histórico. Adicione páginas ao navigation.json.
3. Distinguir estado observado (snapshot + URL), proposta, hipótese, implementação e resultado validado. Não inventar benchmarks, licenças ou screenshots.
4. Para cada fonte: URL primária, descrição, técnica, aplicabilidade, stack, licença confirmada ou pendente, limitações. Fixar commit/tag quando possível.
5. Cada experimento precisa de ID, projeto, baseline, passos, seed, métricas, riscos e aceite verificável. Atualizar o roadmap após evidência.
6. Não publicar código privado, tokens, dados pessoais ou assets de terceiros sem autorização. Links privados podem exigir login.
7. Não fazer mudanças nos projetos irmãos como efeito colateral de uma alteração documental; seguir AGENTS.md do repositório alvo.
8. Texto deve ser compreensível sem imagem, gráficos com dados em tabelas, SVGs originais com descrição, referências visuais externas em links com atribuição.
9. HTML estático sem scripts obrigatórios, sem CDN, links de Markdown, navegação por teclado, responsividade, semântico e com contraste.
10. Execute python scripts/build.py e python -m unittest discover -s tests; reporte resultados reais e atualize CHANGELOG.md.

## Modelo de nova pesquisa

Título; data/revisão; projeto; status; evidência; objetivo; algoritmo; fontes; aplicação no código; alternativas; licença/riscos; experimento; critérios; resultados ou pendências. Use português e termos técnicos originais quando úteis.

## Roteamento de pesquisas v0.2

Leia o laboratório relevante (prop-lab, poly-lab, flora-lab, hair-lab, character-lab) após o diagnóstico. Consulte core-lab e baking-lab para operações compartilhadas, benchmark-lab para registro de evidências. Pseudocódigo é original e ilustrativo, não uma API implementada. Antes de adaptar, confirme os arquivos e contratos no projeto atual.

## Backlog editorial e apresentação

Atualize research/documentation-backlog.md e CHANGELOG.md a cada revisão. A resposta de entrega deve incluir tabela do que ainda precisa ser documentado, com prioridade, estado e entregável faltante. Não confundir cobertura documental com implementação dos produtos. Tema claro deve permanecer padrão, independente de prefers-color-scheme; tema escuro somente por escolha explícita. O conteúdo e links devem funcionar sem JS; o script do tema é opcional. Rode também `node --test tests/theme.test.cjs` ao alterar o tema.

## v0.4–v0.9

Materiais: material-catalog; estilos: art-direction; modelos: spec-props/spec-buildings/spec-flora/spec-characters; backend: gpu-architecture; testes: validation-suite; integração: integration-contracts/integration-scenes/agent-api/agent-workflow. Use pacotes de contexto por projeto no llms.txt ou manifest project-bundles.json. Schemas em research/assets/contracts são propostos, não API ativa; validar exemplos e não chamar operações inexistentes. Demos são CPU e não produtos. Ao modificar código de referência rode node --test tests/theme.test.cjs tests/reference.test.mjs; compile os shaders offline com glslangValidator e informe limitações. Não publicar benchmarks inventados.

## v1.0 — evidência e compatibilidade

Ler release-1, generator-contracts, product-evidence, shader-library, reference-kernel e export-evidence. Node 22 é requerido para build de fixtures. Execute também tests/mesh.test.mjs. Nunca tratar schemas de pesquisa como APIs nativas; seed, versionamento, estilo, rotação e Three.js diferem. Relatórios CI distinguem fixtures sintéticas de produtos e estados not-run/blocked/failed. Preserve os commits de baseline; não executar código de outros repositórios não autorizado nem publicar logs sensíveis. Light Mode e tabela permanente preservados.

## Organização por projeto (obrigatória)

navigation.json usa grupos com id/label e categorias com id/label/pages; grupos de produto têm project=true. Cada slug canônico aparece exatamente uma vez em pages. Use related para links transversais dentro do projeto, sem duplicar Markdown. A ordem é Início, PolyCraft, FloraGen, CharsCraft, PropCraft, Biblioteca compartilhada, Manutenção. Novas páginas entram na categoria do projeto ou biblioteca pertinente, nunca em grupos de versão. Versões ficam no CHANGELOG.md. O build deriva sidebar, breadcrumbs, llms.txt, manifesto, navigation.json publicado e bundles da mesma hierarquia. Preserve URLs e não use JS obrigatório para navegar. Atualize o backlog editorial em cada entrega.
