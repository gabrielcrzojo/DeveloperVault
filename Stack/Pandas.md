![Logo de pandas|24x24](../View/assets/icons/pandas.svg) [Documentação oficial](https://pandas.pydata.org/docs/user_guide/10min.html)

Pandas é uma biblioteca Python voltada para **manipulação e análise de dados**. Utiliza estruturas como `DataFrame` e `Series` para trabalhar com dados tabulares de forma eficiente. Permite carregar, limpar, filtrar, transformar, agrupar e analisar dados provenientes de diferentes fontes e formatos. É amplamente utilizada em **Data Science, Machine Learning e processamento de dados**, servindo como uma das principais ferramentas para preparação e exploração de datasets.

![Um DataFrame pandas pode agrupar linhas por categoria e somar os valores de cada grupo.](../View/assets/notes/Specific/pandas.svg)

*Um DataFrame pandas pode agrupar linhas por categoria e somar os valores de cada grupo.*

## Exemplo: resumir tarefas

```python
import pandas as pd

dados = pd.DataFrame({
    'categoria': ['estudo', 'estudo', 'trabalho'],
    'minutos': [30, 45, 60],
})
resumo = dados.groupby('categoria', as_index=False)['minutos'].sum()
print(resumo)
```

O agrupamento calcula uma soma para cada categoria. Um DataFrame combina colunas, índice e tipos; uma Series representa uma sequência rotulada, como uma coluna.

## Fluxo de análise

Inspecione dimensões e tipos, identifique valores ausentes, normalize campos e só depois calcule métricas. Confirme quantas linhas existem antes e depois de filtros e junções.

> **Cuidado:** preencher todos os valores ausentes com zero pode alterar o significado dos dados. Em joins, chaves duplicadas podem multiplicar linhas e inflar totais.

Prefira operações claras e vetorizadas quando adequadas. Para alterar partes do DataFrame, use seleção explícita com `.loc` e evite atribuições encadeadas difíceis de interpretar.

[[Python]]
[[NumPy]]

#Library
