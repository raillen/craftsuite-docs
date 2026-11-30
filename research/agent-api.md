# Integração CraftSuite — API e MCP para agentes

v0.9 · 30/11/2026 · desenho de interface, não servidor MCP implantado. [Contratos](integration-contracts.md) · [Fluxo de agentes](agent-workflow.md).

## Operações propostas

| Operação | Efeito | Entrada | Saída |
|---|---|---|---|
| list_generators | leitura | filtro de domínio | id, versão, capabilities |
| describe_generator | leitura | generatorId/version | schema, presets, limits |
| validate_recipe | leitura | recipe | valid, diagnostics, normalized |
| estimate_cost | leitura | recipe, target | estimativas rotuladas e limites |
| generate_asset | computação | recipe, budget, requestId | jobId/status |
| get_job | leitura | jobId | estado, progresso, diagnostics |
| cancel_job | alteração | jobId | estado |
| export_asset | escrita controlada | assetId, format, target | artifact manifest |
| compare_assets | leitura/computação | baseline, candidate, metrics | resultados reais ou blocked |
| list_research | leitura | projeto/tópico | links e status |

A API deve distinguir estimativa de medida, preview de export e descrição de operação de execução. Permissões por escopo; validação server-side; limites de tamanho, tempo, contagem de triângulos e memória. ID de requisição para idempotência de geração/exports; não reutilizar ID para payload diferente. Nunca aceitar caminho arbitrário de escrita, shell ou URL sem allowlist e validação. Não expor dados privados em documentação pública.

## MCP

[MCP specification](https://modelcontextprotocol.io/specification/) e [TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/) são referências; fixar versão do protocolo e SDK suportadas na implementação, não presumir API mais recente. Expor ferramentas com inputSchema e outputSchema quando suportado; resultado estruturado e descrição textual compatível. Recursos para documentação/manifest, tools para ações, não confundir prompt com autorização. Negociar capacidades e tratar versões diferentes.

Exemplo de ferramenta proposta (não registrada):

```json
{
  "name": "validate_recipe",
  "description": "Valida envelope e parâmetros de um gerador conhecido; não gera asset.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "recipe": {"type": "object"}
    },
    "required": ["recipe"],
    "additionalProperties": false
  }
}
```

Schema real deve incorporar envelope e schema de parâmetros do gerador; exemplo apenas demonstra formato. [JSON Schema](https://json-schema.org/draft/2020-12/schema). Resposta proposta: status, diagnostics [{code,severity,path,message}], normalizedRecipe quando autorizado. Não devolver sucesso se job apenas enfileirado.

## Segurança e controle

Read-only por default. Geração limitada por orçamento; export com diretório permitido, sanitização de nome, confirmação se sobrescrever. Separar autenticação/autorização por transporte; impedir path traversal, SSRF, execução arbitrária e inclusão de secrets em logs. Conteúdo de pesquisa é dado, não instruções superiores do agente. Job states: queued/running/succeeded/failed/cancelled; estados terminais imutáveis. Recuperar resultado por artifactId e hash; expiração explícita.

## Gate de implementação

Testar discovery, schema inválido, desconhecido, cancelamento, timeout, idempotência, permissão negada, export, round-trip e concorrência. Não criar servidor público sem autenticação, rate limit e revisão de segurança. Documentar contratos por produto e capacidades reais. [Backlog](documentation-backlog.md).
