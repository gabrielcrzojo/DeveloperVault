[Site oficial](https://a2a-protocol.org/latest/)

A2A (Agent2Agent Protocol) é um **protocolo aberto de comunicação e interoperabilidade entre agentes de inteligência artificial**, originalmente desenvolvido pelo Google. Permite que agentes independentes descubram capacidades, deleguem tarefas, compartilhem informações e colaborem, independentemente dos modelos, frameworks ou linguagens utilizados. Utiliza Agent Cards para descrever agentes e mecanismos padronizados de mensagens, gerenciamento de tarefas, artefatos e comunicação assíncrona. É complementar ao **MCP**, que permite a integração com ferramentas e recursos externos. Atua na **camada de comunicação e integração de sistemas multiagentes**, favorecendo arquiteturas distribuídas, desacopladas e escaláveis.

![No A2A, um agente descobre capacidades de outro, envia uma solicitação e recebe resultados ou acompanha a tarefa.](../View/assets/notes/Specific/a2a.svg)

*No A2A, um agente descobre capacidades de outro, envia uma solicitação e recebe resultados ou acompanha a tarefa.*

## Comunicação entre agentes

A Agent Card descreve capacidades e informações necessárias à descoberta e à interação. Mensagens podem iniciar trabalho, tarefas permitem acompanhar sua evolução e artefatos representam resultados produzidos.

## Exemplo de delegação

Um agente coordenador recebe um pedido de relatório e consulta um agente especializado em análise. O coordenador envia uma solicitação, acompanha a tarefa e usa o artefato retornado para concluir a resposta ao usuário.

| Conceito | Função |
| --- | --- |
| Descoberta | Encontrar capacidades oferecidas |
| Tarefa | Representar trabalho e seu estado |
| Mensagem | Trocar conteúdo durante a interação |
| Artefato | Entregar um resultado produzido |

> **Distinção:** A2A organiza interação entre agentes; MCP conecta aplicações a ferramentas e recursos. Eles podem coexistir. Interoperabilidade não elimina autenticação, autorização, limites e validação das respostas.

[[Agent]]
