Uma API (Interface de Programação de Aplicações) é um conjunto de regras e contratos que permite que diferentes sistemas de software se comuniquem e troquem dados entre si. Ela funciona como um "garçom" intermediário, levando a requisição de uma aplicação até um servidor e retornando a resposta esperada. Isso possibilita que desenvolvedores integrem funcionalidades.

![Uma API define um contrato; HTTP é uma das formas de expor esse contrato.](../View/assets/notes/Backend/api-rest.png)

*Uma API define um contrato; HTTP é uma das formas de expor esse contrato.*

## O que compõe um contrato

| Parte | Exemplo |
| --- | --- |
| Operação | Criar uma tarefa |
| Entrada | Título e prazo |
| Saída | Identificador e estado inicial |
| Erros | Título ausente ou usuário sem permissão |
| Regras de acesso | Exigir autenticação e verificar autorização |

## Exemplo HTTP

```http
GET /tarefas/42 HTTP/1.1
Host: api.exemplo.test
Accept: application/json
```

Uma resposta bem-sucedida pode retornar o recurso em JSON. Um recurso inexistente pode retornar `404`; falhas devem ter uma estrutura previsível para o cliente.

## Além da analogia

APIs também existem em bibliotecas e sistemas operacionais; não se limitam à web. A interface especifica como pedir algo, mas não garante segurança por existir. Validação, autorização, limites de uso e tratamento de falhas fazem parte da implementação.

[[Backend]]
