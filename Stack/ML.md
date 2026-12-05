**Machine Learning (ML)** é uma subárea da **Inteligência Artificial** dedicada ao desenvolvimento de algoritmos e modelos capazes de aprender padrões a partir de dados, realizando previsões, classificações e tomadas de decisão sem depender exclusivamente de regras explicitamente programadas. Utiliza fundamentos de estatística, probabilidade e otimização matemática para ajustar parâmetros durante o **treinamento** e generalizar o aprendizado durante a **inferência**. Possui paradigmas como **Supervised Learning, Unsupervised Learning, Self-supervised Learning e Reinforcement Learning**. Abrange algoritmos de regressão, classificação, clustering e redes neurais, tendo o **Deep Learning** como uma de suas subáreas. Integra-se a ferramentas como Scikit-learn, PyTorch e TensorFlow, atuando na **camada de desenvolvimento, treinamento e execução de modelos de Inteligência Artificial**.

![O ciclo envolve dados, avaliação e acompanhamento, além do treinamento.](../View/assets/notes/AI/ml-ciclo.png)

*O ciclo envolve dados, avaliação e acompanhamento, além do treinamento.*

## Formas de aprendizado

| Abordagem | Exemplo |
| --- | --- |
| Supervisionado | Classificar tarefas usando exemplos rotulados |
| Não supervisionado | Agrupar descrições semelhantes sem categorias prévias |
| Por reforço | Aprender ações a partir de recompensas em um ambiente |

## Exemplo de experimento

Para classificar tarefas, reúna textos e categorias, separe treino, validação e teste e estabeleça uma baseline simples. Use a validação para ajustar decisões e reserve o teste para uma avaliação final.

## O que observar

Uma boa métrica depende do problema. Acurácia pode esconder falhas em classes raras; precisão, recall e matrizes de confusão ajudam a entender tipos de erro.

> **Armadilha:** informações do conjunto de teste não devem participar do treinamento ou do ajuste do pré-processamento. Vazamento de dados produz resultados otimistas que não se repetem em uso real.

Em dados temporais, a separação deve respeitar a cronologia. Depois da publicação, acompanhe mudanças na distribuição e na qualidade das previsões.

[[AI]]
