![Logo de MLflow|24x24](../View/assets/icons/mlflow.svg) [Site oficial](https://mlflow.org/)

**MLflow** é uma plataforma open source utilizada para gerenciar o ciclo de vida de modelos de Machine Learning e aplicações de Inteligência Artificial. Permite registrar e comparar experimentos, armazenar parâmetros e métricas, versionar modelos e organizar artefatos de treinamento. Também oferece recursos para rastreamento, observabilidade e avaliação de aplicações baseadas em LLMs e agentes de IA. Seu principal objetivo é facilitar a experimentação, a reprodutibilidade, o gerenciamento e a evolução de modelos e aplicações de IA, centralizando informações e resultados em um ambiente integrado.

![MLflow registra parâmetros, métricas e artefatos das execuções para apoiar a comparação de experimentos.](../View/assets/notes/Specific/mlflow.svg)

*MLflow registra parâmetros, métricas e artefatos das execuções para apoiar a comparação de experimentos.*

## O que registrar em uma execução

| Elemento | Exemplo |
| --- | --- |
| Parâmetro | Taxa de aprendizado |
| Métrica | F1 no conjunto de validação |
| Artefato | Modelo, gráfico ou relatório |
| Contexto | Versão do código e dos dados |

## Exemplo de comparação

Ao testar dois classificadores, registre suas configurações e métricas no mesmo conjunto de avaliação. Compare também tempo de inferência e consumo de recursos antes de escolher uma versão para publicar.

## Cuidados

Métricas com o mesmo nome só são comparáveis se medirem a mesma coisa. Documente conjunto de avaliação, pré-processamento e critérios. Controle o acesso a artefatos e registros que possam incluir dados sensíveis.

> **Distinção:** armazenar um experimento não garante sua reprodutibilidade. É necessário preservar os elementos que permitam executá-lo novamente em condições equivalentes.

## Referências

- [MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

[[MLOps]]
