![Logo de PostHog|24x24](../View/assets/icons/posthog.svg) [Documentação oficial](https://posthog.com/docs/product-analytics)

**PostHog** é uma plataforma de análise e observabilidade de produtos digitais que permite acompanhar o comportamento dos usuários e avaliar o desempenho de funcionalidades. Oferece recursos como coleta de eventos, análise de conversão e retenção, reprodução de sessões, feature flags, testes A/B e monitoramento de erros. Também disponibiliza ferramentas para analisar aplicações baseadas em LLMs. Seu principal objetivo é centralizar dados de utilização e experimentação, ajudando desenvolvedores a identificar problemas, melhorar a experiência dos usuários e tomar decisões baseadas em métricas reais.

![Eventos alimentam análises; experimentos e decisões precisam de objetivos definidos.](../View/assets/notes/Tools/posthog.png)

*Eventos alimentam análises; experimentos e decisões precisam de objetivos definidos.*

## Começar pela pergunta

Antes de capturar eventos, defina o que quer aprender. Para uma lista de tarefas, uma pergunta útil é: quantas pessoas criam a primeira tarefa depois do cadastro?

| Evento sugerido | Quando registrar |
| --- | --- |
| `cadastro_concluido` | Cadastro confirmado |
| `tarefa_criada` | Criação concluída com sucesso |
| `tarefa_concluida` | Mudança de estado persistida |

Nomes e significados consistentes permitem comparar períodos. Diferencie clique no botão de sucesso da operação.

## Cuidados de interpretação

Um funil mostra onde há queda, mas não explica sozinho a causa. Combine métricas com investigação da experiência. Identificação inconsistente de usuários e eventos duplicados distorcem conversão e retenção.

> **Dados coletados:** capture apenas propriedades necessárias ao objetivo e configure mascaramento e acesso conforme o tipo de informação. Não envie senhas, tokens ou conteúdo privado sem necessidade.

## Referências

- [PostHog — painel de acesso](https://us.posthog.com/)

[[Tools]]
