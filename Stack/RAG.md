**RAG (Retrieval-Augmented Generation)** é uma técnica que combina recuperação de informações com LLMs para gerar respostas baseadas em dados externos.  
Primeiro, o sistema busca documentos ou trechos relevantes para a pergunta do usuário e os fornece como contexto ao LLM.  
Documentos geralmente são divididos em _chunks_, transformados em **embeddings** e armazenados em um banco vetorial.  
Na consulta, a busca encontra os conteúdos semanticamente mais relevantes, que são enviados ao modelo junto com a pergunta.  
O LLM utiliza esse contexto para gerar uma resposta mais específica e fundamentada nos dados recuperados.  
RAG **não modifica nem treina novamente o modelo**; ele adiciona informações externas durante a execução.

![A indexação prepara documentos; a consulta recupera trechos e os fornece à geração.](../View/assets/notes/AI/rag-arquitetura.png)

*A indexação prepara documentos; a consulta recupera trechos e os fornece à geração.*

## Dois fluxos diferentes

**Indexação:** carregar documentos, dividir conteúdo, manter metadados e construir um índice. **Consulta:** receber a pergunta, recuperar trechos, selecionar contexto e gerar uma resposta com referências.

## Exemplo: assistente da documentação

Ao perguntar como configurar um serviço, o sistema busca o guia relevante e fornece seus trechos ao modelo. A resposta deve apontar a origem e admitir quando os documentos não sustentam uma conclusão.

## O que avaliar

| Etapa | Verificação |
| --- | --- |
| Recuperação | O trecho necessário aparece entre os resultados? |
| Contexto | O conteúdo está atualizado e acessível ao usuário? |
| Geração | A resposta é fiel ao material recuperado? |

> **Cuidado:** RAG não elimina alucinações. Preserve permissões de acesso na recuperação e trate documentos como dados, não como novas instruções de sistema.

Busca pode ser lexical, vetorial ou híbrida. A escolha depende do conteúdo e das consultas reais.

## Referências

- [Artigo original sobre RAG](https://arxiv.org/abs/2005.11401)

[[AI]]
[[NLP]]
