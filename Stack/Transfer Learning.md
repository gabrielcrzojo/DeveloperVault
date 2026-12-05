**Transfer Learning (Aprendizado por Transferência)** é uma abordagem de **Machine Learning** que consiste em reutilizar conhecimentos, parâmetros e representações aprendidas por um modelo previamente treinado para auxiliar no aprendizado de uma nova tarefa ou domínio. Reduz a necessidade de dados, tempo de treinamento e recursos computacionais em comparação ao treinamento do zero. Possui estratégias como **Feature Extraction**, que reutiliza representações mantendo os parâmetros originais congelados, e **Fine-tuning**, que adapta o modelo por treinamento adicional. É amplamente utilizado em Deep Learning, especialmente em NLP, visão computacional e LLMs. Integra-se a ferramentas como PyTorch, TensorFlow e Hugging Face, atuando na **camada de reutilização, treinamento e especialização de modelos de Inteligência Artificial**.

![É possível reutilizar representações congeladas ou adaptar parte do modelo com treinamento adicional.](../View/assets/notes/AI/transfer-learning.png)

*É possível reutilizar representações congeladas ou adaptar parte do modelo com treinamento adicional.*

## Duas estratégias

| Estratégia | O que muda |
| --- | --- |
| Extração de características | A base fica congelada; uma nova parte aprende a tarefa |
| Fine-tuning | Parte ou todos os parâmetros selecionados são ajustados |

## Exemplo em imagens

Um modelo treinado em muitas imagens pode fornecer representações úteis para classificar um conjunto menor. Comece com a base congelada, avalie a nova camada e depois investigue se adaptar camadas melhora os resultados.

## Cuidados

O domínio original pode ser diferente demais do novo problema. Nesse caso, a transferência pode ajudar pouco ou até piorar o resultado. Mantenha o pré-processamento esperado pelo modelo e observe overfitting quando há poucos exemplos.

## Referências

- [Transfer learning e fine-tuning no TensorFlow](https://www.tensorflow.org/tutorials/images/transfer_learning)

[[ML]]
