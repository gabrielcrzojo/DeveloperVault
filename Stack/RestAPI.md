**REST API** é uma API baseada nos princípios do **REST**, utilizada para permitir a comunicação entre sistemas através do HTTP. Organiza os dados como **recursos** e utiliza métodos como GET, POST, PUT/PATCH e DELETE para manipulá-los. As informações são frequentemente transmitidas em **JSON** e as requisições seguem o princípio _stateless_. REST é um **estilo arquitetural**, não uma tecnologia específica, e pode ser implementado com frameworks como FastAPI e Flask. Atua principalmente na camada de **Backend e comunicação entre aplicações**.

![Recursos são acessados por requisições HTTP com métodos e respostas coerentes.](../View/assets/notes/Backend/api-rest.png)

*Recursos são acessados por requisições HTTP com métodos e respostas coerentes.*

- **GET** → consultar recursos
- **POST** → criar recursos
- **PUT/PATCH** → atualizar recursos
- **DELETE** → remover recursos

## Exemplo de recursos

| Requisição | Intenção | Resposta possível |
| --- | --- | --- |
| `GET /tarefas` | Listar tarefas | `200 OK` |
| `POST /tarefas` | Criar uma tarefa | `201 Created` |
| `PATCH /tarefas/42` | Alterar parte da tarefa | `200 OK` |
| `DELETE /tarefas/42` | Remover a tarefa | `204 No Content` |

## Semântica importa

`GET` deve ser seguro, sem solicitar alteração de estado. `PUT` representa substituição e é idempotente; `PATCH` descreve uma alteração parcial e não é necessariamente idempotente. Idempotência significa que repetir a operação tem o mesmo efeito pretendido, não que todas as respostas sejam idênticas.

## Cuidados

Stateless significa que cada requisição carrega o contexto necessário ao processamento; o servidor ainda pode armazenar dados persistentes. Planeje paginação, filtros, mensagens de erro e autorização por recurso.

> **Precisão:** expor JSON sobre HTTP não comprova aderência completa ao estilo REST. Consistência de recursos, semântica e restrições arquiteturais também fazem parte do assunto.

[[API]]
