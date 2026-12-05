![Logo de NumPy|24x24](../View/assets/icons/numpy.svg) [Documentação oficial](https://numpy.org/doc/stable/user/absolute_beginners.html)

**NumPy** é uma biblioteca Python voltada para computação numérica e manipulação eficiente de dados.  
Sua principal estrutura é o `ndarray`, que permite trabalhar com vetores e matrizes multidimensionais.  
Facilita operações matemáticas, estatísticas, álgebra linear e geração de números aleatórios.  
É mais eficiente que listas Python para operações numéricas em grandes volumes de dados.  
Serve como base para várias bibliotecas científicas e de análise de dados.  
O Pandas utiliza conceitos e estruturas do NumPy internamente.

![Em uma matriz NumPy de duas linhas, mean(axis=1) calcula a média de cada linha.](../View/assets/notes/Specific/numpy.svg)

*Em uma matriz NumPy de duas linhas, mean(axis=1) calcula a média de cada linha.*

## Array, shape e dtype

Um `ndarray` armazena dados com dimensões e tipo definidos. `shape` descreve o formato, `dtype` descreve o tipo dos elementos e os eixos orientam agregações.

```python
import numpy as np

notas = np.array([[7.0, 9.0], [6.0, 8.0]])
print(notas.shape)         # (2, 2)
print(notas.mean(axis=1))  # média de cada linha
```

## Por que vetorizar

Operações sobre arrays evitam muitos loops explícitos em Python e podem aproveitar implementações numéricas eficientes. Isso não significa que qualquer expressão vetorizada economize memória.

## Cuidados

Broadcasting permite combinar formatos compatíveis, mas também pode produzir resultados inesperados se as dimensões estiverem erradas. Algumas seleções retornam views que compartilham memória; alterar uma view pode alterar o array original.

[[Python]]

#Library
