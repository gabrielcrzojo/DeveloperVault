**NLP (Natural Language Processing)** é uma subárea da **Inteligência Artificial e da linguística computacional** dedicada ao processamento, interpretação, análise e geração de linguagem humana. Utiliza técnicas como **tokenização, lematização, embeddings e análise sintática e semântica** para transformar dados linguísticos em representações computacionais. Combina métodos baseados em regras, estatística, Machine Learning e Deep Learning, incluindo arquiteturas como **Transformers e LLMs**. Possibilita aplicações como classificação de textos, análise de sentimentos, tradução automática, extração de entidades, busca semântica e geração de conteúdo. Integra-se a ferramentas como **NLTK, spaCy e Hugging Face**, atuando na camada de **processamento de dados linguísticos e serviços de Inteligência Artificial**, além de fundamentar arquiteturas como RAG.

![Texto é transformado em representações que um modelo consegue processar.](../View/assets/notes/AI/nlp-fluxo.png)

*Texto é transformado em representações que um modelo consegue processar.*

## Tarefas frequentes

NLP inclui classificação, extração de entidades, tradução, busca semântica, resumo e geração. Nem toda solução de NLP exige um LLM; regras, modelos estatísticos e outros modelos neurais também podem ser adequados.

## Exemplo: classificar uma mensagem

A entrada “Preciso alterar a senha” pode ser classificada como suporte de acesso. Primeiro, o texto passa pelo pré-processamento compatível com o modelo; depois é representado numericamente e usado para prever a categoria.

| Etapa | Pergunta útil |
| --- | --- |
| Tokenização | Como o texto é dividido? |
| Representação | Como o modelo recebe esses tokens? |
| Predição | Qual saída a tarefa exige? |
| Avaliação | Quais erros importam no idioma e domínio reais? |

> **Cuidado:** tokens não correspondem necessariamente a palavras. Remover acentos, pontuação ou palavras indiscriminadamente pode destruir sinais úteis, especialmente quando o modelo espera o texto original.

Teste variações de linguagem, ambiguidades e entradas curtas.

[[AI]]
