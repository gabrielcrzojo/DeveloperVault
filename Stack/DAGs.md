**DAG (Directed Acyclic Graph)**, ou Grafo Acíclico Direcionado, é uma estrutura composta por nós e conexões direcionadas que não formam ciclos. É utilizado para representar dependências e definir a ordem de execução de tarefas, permitindo identificar operações sequenciais e paralelas. É amplamente aplicado em pipelines de dados, automação de workflows, sistemas de build, CI/CD e orquestração de processos. Seu principal objetivo é organizar fluxos de execução de maneira previsível e eficiente, garantindo que cada tarefa respeite suas dependências sem criar ciclos.

![As setas representam dependências; a ausência de ciclos permite ordenar o trabalho.](../View/assets/notes/Concepts/dag.png)

*As setas representam dependências; a ausência de ciclos permite ordenar o trabalho.*

## O que significa DAG

Um Directed Acyclic Graph é um grafo direcionado sem ciclos. Em orquestração, um nó costuma representar uma tarefa e uma aresta indica que uma tarefa depende de outra.

## Exemplo de dependências

Depois de ingerir e limpar dados, o fluxo pode gerar um relatório e treinar um modelo em ramos distintos. A avaliação depende do modelo treinado, mas o relatório pode não depender dele.

| Propriedade | Consequência |
| --- | --- |
| Direção | Define a precedência entre tarefas |
| Sem ciclos | Evita dependências que voltam ao próprio ponto |
| Ordenação topológica | Permite uma sequência compatível com as dependências |

> **Cuidado:** independência no grafo não garante paralelismo seguro. Duas tarefas ainda podem disputar memória, conexão ou escrever no mesmo destino.

O DAG descreve a estrutura; o orquestrador decide agendamento, tentativas, limites de recursos e comportamento após falhas.

[[CI e CD]]
[[Pipeline]]
