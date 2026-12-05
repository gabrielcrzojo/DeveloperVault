![Logo de Upstash|24x24](../View/assets/icons/upstash.svg) [Documentação oficial](https://upstash.com/docs/introduction)

**Upstash** é uma plataforma serverless que oferece serviços gerenciados de armazenamento de dados e mensageria, como Redis, QStash e Workflow. Permite implementar cache, rate limiting, armazenamento temporário, filas de mensagens e execução de tarefas assíncronas sem gerenciar servidores diretamente. Seus serviços podem ser acessados por APIs HTTP e SDKs, facilitando a integração com aplicações modernas. Seu principal objetivo é simplificar a infraestrutura necessária para armazenar dados de acesso rápido, distribuir mensagens e automatizar processos, oferecendo escalabilidade e cobrança baseada em utilização.

![Na Upstash, Redis, QStash e Workflow atendem a armazenamento rápido, entrega de mensagens e coordenação de etapas.](../View/assets/notes/Specific/upstash.svg)

*Na Upstash, Redis, QStash e Workflow atendem a armazenamento rápido, entrega de mensagens e coordenação de etapas.*

## Separar os serviços por função

| Necessidade | Serviço relacionado |
| --- | --- |
| Consultar valores rapidamente | Redis |
| Entregar uma tarefa a um endpoint HTTP | QStash |
| Coordenar etapas duráveis | Workflow |

## Exemplo de aplicação

Uma API pode usar Redis para limitar requisições e armazenar resultados temporários. Ao receber um pedido de relatório, publica uma mensagem para que outro endpoint faça o trabalho depois. Os dois fluxos resolvem problemas distintos.

## Cuidados

Observe região, latência, limites de conexão ou requisição e consumo real. Armazene credenciais apenas nos ambientes que devem usá-las. Se um cache falhar, decida se a aplicação deve consultar a origem, reduzir funcionalidades ou retornar um erro controlado.

> **Para lembrar:** serverless reduz administração de servidores, mas não elimina o desenho de timeouts, tentativas, consistência e observabilidade. Condições comerciais e limites devem ser conferidos no plano utilizado.

[[Tools]]
