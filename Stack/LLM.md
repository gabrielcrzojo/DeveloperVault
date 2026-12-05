**LLM (Large Language Model)** é um modelo de inteligência artificial treinado com grandes volumes de dados para compreender e gerar linguagem natural.  
Utiliza principalmente a arquitetura **Transformer** e mecanismos de **Attention** para identificar relações entre diferentes partes do texto.  
A partir de um _prompt_, o modelo processa o contexto e gera uma resposta prevendo os próximos tokens.  
Pode ser utilizado para conversação, geração e análise de textos, tradução, resumo, classificação e geração de código.  
Exemplos de famílias de LLMs incluem **GPT, Claude, Gemini, Llama e Mistral**.  
LLMs podem ser integrados a aplicações por meio de APIs, permitindo adicionar recursos de IA a sistemas existentes.

![Um LLM autorregressivo usa o contexto para gerar tokens sucessivos; a aplicação precisa validar a saída.](../View/assets/notes/Specific/llm.svg)

*Um LLM autorregressivo usa o contexto para gerar tokens sucessivos; a aplicação precisa validar a saída.*

## Peças de uma aplicação

| Peça | Papel |
| --- | --- |
| Prompt | Explica a tarefa e fornece instruções |
| Contexto | Reúne mensagens e informações disponíveis na chamada |
| Modelo | Produz a continuação ou saída solicitada |
| Aplicação | Valida o resultado e decide como utilizá-lo |

## Exemplo de tarefa delimitada

Peça ao modelo para extrair título e categoria de uma descrição, forneça o formato esperado e valide a estrutura retornada. Para decisões importantes, avalie também se o conteúdo é sustentado pela entrada.

## Limitações

Uma resposta fluente pode conter erros. O contexto é limitado e o modelo não ganha acesso automático a arquivos, banco ou internet: essas capacidades dependem da aplicação e de ferramentas conectadas.

> **Para lembrar:** estrutura válida não garante conteúdo correto. Registre exemplos reais, compare resultados e trate explicitamente casos em que faltam informações.

## Referências

- [Curso de LLMs da Hugging Face](https://huggingface.co/learn/llm-course/chapter1/1)

[[AI]]
