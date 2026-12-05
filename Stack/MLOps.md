**MLOps (Machine Learning Operations)** é um conjunto de práticas para **desenvolver, implantar, monitorar e manter modelos de Machine Learning em produção**. Combina princípios de DevOps com necessidades específicas de ML, como gerenciamento de dados, treinamento, versionamento de modelos e monitoramento de desempenho. Busca automatizar e tornar confiável o ciclo **dados → modelo → produção → monitoramento → retreinamento**. Atua na interseção entre **Machine Learning, Data Science e DevOps**.

![A operação conecta dados, modelos, publicação e acompanhamento da qualidade.](../View/assets/notes/Concepts/mlops.png)

*A operação conecta dados, modelos, publicação e acompanhamento da qualidade.*

## O que precisa ser reproduzível

Um resultado depende de código, dados, configuração e ambiente. Versionar apenas o arquivo do modelo não explica como ele foi produzido nem permite avaliar uma mudança com confiança.

| Etapa | Evidência útil |
| --- | --- |
| Treinamento | Dados, parâmetros e versão do código |
| Avaliação | Métricas e conjunto de validação |
| Registro | Artefato e identificação da versão |
| Deploy | Ambiente, configuração e estratégia de retorno |
| Monitoramento | Latência, falhas, distribuição e qualidade |

## Exemplo de operação

Uma nova versão de classificador passa por avaliação offline, é publicada de forma controlada e tem seus resultados acompanhados. Uma mudança nos dados pode exigir investigação antes de qualquer retreinamento.

> **Cuidado:** drift é um sinal de mudança, não uma prova automática de piora. Retreinar sem revisar qualidade dos dados e rótulos pode consolidar problemas em vez de corrigi-los.

[[Concepts]]
