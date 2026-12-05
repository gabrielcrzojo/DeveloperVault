**Parser (Analisador Sintático)** é um componente responsável por analisar a estrutura de uma sequência de dados ou código, verificando se ela segue determinadas regras gramaticais. Organiza os elementos em uma estrutura compreensível, podendo gerar uma AST (Abstract Syntax Tree). É utilizado em compiladores, interpretadores e no processamento de formatos como JSON, XML e HTML.

![Análise sintática transforma uma sequência de entrada em uma estrutura organizada.](../View/assets/notes/Custom/parser.svg)

*Análise sintática transforma uma sequência de entrada em uma estrutura organizada.*

- **Lexer:** identifica os elementos individuais.
    
- **Parser:** analisa e organiza sua estrutura.
    
- **AST:** representa hierarquicamente a estrutura analisada.

## Exemplo simples

A expressão `2 + 3 * 4` pode gerar uma árvore em que a multiplicação é filha da soma. Isso representa precedência: o significado não depende apenas da ordem visual dos caracteres.

```text
    +
   / \
  2   *
     / \
    3   4
```

## Etapas relacionadas

| Etapa | Trabalho |
| --- | --- |
| Análise léxica | Reconhecer tokens, como números e operadores |
| Análise sintática | Verificar a organização segundo uma gramática |
| Análise semântica | Verificar significado e restrições adicionais |
| Execução ou transformação | Usar a estrutura produzida |

Nem todo parser expõe todas essas etapas ou gera uma AST. `JSON.parse`, por exemplo, entrega uma estrutura de dados da linguagem.

> **Cuidado:** aceitar uma entrada sintaticamente válida não comprova que ela seja permitida pelo domínio. Um campo pode existir e ainda conter um valor inválido para a aplicação.

[[Concepts]]
