**Pipeline** é uma sequência de **etapas automatizadas** que processam uma tarefa de forma ordenada. Em desenvolvimento de software, é comum em **CI/CD** para automatizar processos como instalação de dependências, testes, análise, build e deploy. Cada etapa pode depender do sucesso da anterior, garantindo que apenas código validado avance no processo. É um conceito de **DevOps e automação**, podendo ser implementado por ferramentas como GitHub Actions, GitLab CI/CD e Jenkins.

![Um pipeline encadeia leitura, transformação e saída, com contratos e tratamento de falhas entre as etapas.](../View/assets/notes/Specific/pipeline.svg)

*Um pipeline encadeia leitura, transformação e saída, com contratos e tratamento de falhas entre as etapas.*

## Contrato de uma etapa

Cada etapa deve declarar entrada, transformação, saída e critério de sucesso. Assim, o fluxo fica mais fácil de observar, testar e retomar quando algo falha.

## Exemplo de processamento

```text
CSV recebido → validar colunas → normalizar dados → calcular resumo → publicar resultado
```

Uma entrada inválida deve falhar na validação, antes de produzir um resumo enganoso. Guarde o identificador do processamento para relacionar logs e artefatos.

| Questão | Decisão necessária |
| --- | --- |
| Posso repetir a etapa? | Definir idempotência |
| Onde retomar? | Persistir checkpoints apropriados |
| O que paralelizar? | Respeitar dependências |
| Como investigar? | Registrar duração e erros por etapa |

> **Cuidado:** uma sequência de scripts sem contratos claros dificulta distinguir falha de dados, de código ou de infraestrutura. Uma saída parcial também precisa ser reconhecida como tal.

[[DevOps]]
