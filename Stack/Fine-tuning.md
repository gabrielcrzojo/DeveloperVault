**Fine-tuning** é uma técnica de **Transfer Learning** que consiste em realizar um treinamento adicional sobre um modelo pré-treinado, ajustando seus parâmetros para especializá-lo em tarefas, domínios ou comportamentos específicos. Aproveita o aprendizado adquirido durante o pré-treinamento, reduzindo o custo computacional em relação ao treinamento do zero. Pode atualizar todos os parâmetros (**Full Fine-tuning**) ou utilizar técnicas eficientes como **PEFT, LoRA e QLoRA**. Emprega estratégias de treinamento como SFT e DPO para adaptar capacidades e comportamentos. Diferentemente do RAG e do Prompt Engineering, modifica parâmetros treináveis do modelo, produzindo uma adaptação persistente. Integra-se a ferramentas como PyTorch e Hugging Face, atuando na **camada de treinamento e especialização de modelos de Inteligência Artificial**.

![Treinamento adicional adapta parâmetros ou componentes treináveis a exemplos específicos.](../View/assets/notes/AI/fine-tuning.png)

*Treinamento adicional adapta parâmetros ou componentes treináveis a exemplos específicos.*

## Quando investigar

Fine-tuning pode ajudar a ajustar comportamento, formato de saída ou desempenho em uma tarefa bem definida. Antes dele, estabeleça uma referência com instruções claras e dados de avaliação separados.

## Exemplo de especialização

Um conjunto de mensagens revisadas pode ensinar um modelo a classificar solicitações em categorias próprias de um produto. Os exemplos precisam representar os casos reais, incluindo ambiguidades e entradas difíceis.

## Processo de avaliação

1. Definir o comportamento desejado e os critérios de qualidade.
2. Revisar exemplos e separar treino de avaliação.
3. Treinar e registrar configuração e versão dos dados.
4. Comparar ao modelo original e verificar regressões.

> **Distinção:** fornecer documentos no contexto não é fine-tuning. Para fatos que mudam frequentemente e exigem referência de origem, recuperação de documentos pode ser mais apropriada.

A adaptação pode envolver todos os parâmetros ou técnicas eficientes que treinam apenas uma parte do sistema.

[[Transfer Learning]]
