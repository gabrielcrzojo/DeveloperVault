[Documentação oficial](https://upstash.com/docs/qstash/overall/getstarted)

**QStash** é um serviço da Upstash usado para executar tarefas de forma assíncrona por meio de requisições HTTP.  
Ele permite que uma aplicação envie uma tarefa para ser executada depois, sem precisar esperar seu processamento terminar.  
Pode ser usado para **background jobs, envio de notificações, processamento de arquivos, relatórios e tarefas de IA**.  
Também permite **agendar tarefas** para horários específicos e realizar novas tentativas quando uma execução falha.  
Em projetos, ajuda a separar tarefas demoradas do fluxo principal da aplicação, deixando APIs mais rápidas e organizadas.  
O QStash entrega a tarefa para um endpoint, enquanto o próprio sistema é responsável por executar o processamento.

![A plataforma entrega mensagens por HTTP; o endpoint da aplicação executa o trabalho.](../View/assets/notes/Tools/qstash.png)

*A plataforma entrega mensagens por HTTP; o endpoint da aplicação executa o trabalho.*

## Exemplo: gerar um relatório

A API registra uma solicitação e publica uma mensagem com seu identificador. O endpoint de processamento valida a origem da mensagem, consulta os dados, gera o relatório e marca a solicitação como concluída.

## Projetar para novas tentativas

Uma entrega pode ser repetida. Use uma chave de idempotência ou um identificador de trabalho e registre o estado de processamento, evitando produzir efeitos duplicados.

| Situação | Comportamento esperado |
| --- | --- |
| Mensagem nova | Validar e iniciar o trabalho |
| Mensagem já concluída | Reconhecer sem repetir o efeito |
| Falha temporária | Permitir uma nova tentativa apropriada |
| Falha definitiva | Registrar o motivo para investigação |

> **Cuidado:** o endpoint deve verificar a assinatura conforme o SDK ou protocolo. Uma URL difícil de adivinhar não comprova que a mensagem veio do serviço.

[[Upstash]]
