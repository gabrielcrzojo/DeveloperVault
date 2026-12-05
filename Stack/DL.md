**Deep Learning (DL)** é uma subárea do **Machine Learning** baseada em redes neurais artificiais com múltiplas camadas, capazes de aprender representações hierárquicas e identificar padrões complexos a partir de dados. Utiliza mecanismos como **Forward Propagation, Backpropagation, funções de ativação e algoritmos de otimização** para ajustar os parâmetros da rede durante o treinamento. Destaca-se pelo aprendizado automático de características (_Feature Learning_) e pelo processamento de dados não estruturados. Abrange arquiteturas como **CNNs, RNNs, Transformers, GANs e modelos de difusão**, fundamentando aplicações de NLP, visão computacional e Inteligência Artificial generativa. Integra-se a frameworks como PyTorch, TensorFlow e Keras, utilizando frequentemente aceleração por GPU. Atua na **camada de desenvolvimento, treinamento, especialização e inferência de modelos de Inteligência Artificial**.

![A previsão produz uma perda; gradientes orientam os ajustes dos parâmetros durante o treinamento.](../View/assets/notes/AI/deep-learning.png)

*A previsão produz uma perda; gradientes orientam os ajustes dos parâmetros durante o treinamento.*

## Ciclo de treinamento

1. O forward pass transforma entradas em previsões.
2. A função de perda mede o erro segundo o objetivo definido.
3. Backpropagation calcula gradientes em relação aos parâmetros.
4. O otimizador atualiza os parâmetros.
5. A validação mede o comportamento em exemplos separados.

## Vocabulário essencial

| Termo | Significado |
| --- | --- |
| Batch | Grupo de exemplos processados em uma etapa |
| Época | Uma passagem pelo conjunto de treinamento |
| Learning rate | Escala dos ajustes feitos pelo otimizador |
| Overfitting | Aprender particularidades do treino sem generalizar bem |

## Exemplo de diagnóstico

Se a perda de treino cai enquanto a de validação piora, o modelo pode estar se ajustando demais aos dados de treino. Revise capacidade, regularização, dados e critérios de parada.

> **Distinção:** inferência usa parâmetros já aprendidos para produzir resultados. Ela não atualiza automaticamente o modelo a cada uso.

[[ML]]
