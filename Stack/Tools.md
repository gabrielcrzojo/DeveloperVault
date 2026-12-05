Esta nota tem como objetivo reunir e organizar ferramentas que auxiliam as diferentes etapas do desenvolvimento de software. Serve como referência para registrar a finalidade de cada recurso, suas formas de utilização e como pode contribuir para preparar ambientes, automatizar tarefas, colaborar em projetos e acompanhar a entrega e a manutenção de aplicações.

![Ferramentas apoiam histórico, execução, entrega e observação, conforme a responsabilidade necessária.](../View/assets/notes/Specific/tools.svg)

*Ferramentas apoiam histórico, execução, entrega e observação, conforme a responsabilidade necessária.*

## Escolher pela tarefa

| Necessidade | Tipo de ferramenta | Exemplo nesta vault |
| --- | --- | --- |
| Preservar histórico | Controle de versão | Git |
| Reproduzir o ambiente | Empacotamento e isolamento | Docker |
| Publicar alterações | Hospedagem e deploy | Vercel |
| Reduzir consultas repetidas | Cache | Redis |
| Executar trabalho depois | Entrega de mensagens | QStash |
| Entender utilização | Análise de produto | PostHog |

## Exemplo de fluxo

Uma alteração nasce no repositório, passa por revisão e testes, vira um artefato e chega a um ambiente de execução. Depois da publicação, logs e métricas ajudam a confirmar se a funcionalidade funciona para as pessoas.

## Critérios de avaliação

Registre qual problema a ferramenta resolve, como se integra à stack, quais dados recebe e como sair dela se necessário. Considere também o trabalho operacional: credenciais, atualizações, limites e recuperação de falhas.

> **Experimento útil:** use a ferramenta em uma tarefa pequena e verificável antes de incorporá-la ao fluxo principal. Uma lista longa de serviços não substitui uma arquitetura compreensível.

[[Stack]]

#Class
