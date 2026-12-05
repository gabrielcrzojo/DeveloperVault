![Logo de Swagger UI|24x24](../View/assets/icons/swagger.svg) [Site oficial](https://swagger.io/open-source/swagger-ui/)

**Swagger** é um conjunto de ferramentas utilizado para documentar, visualizar e testar APIs.  
Ele trabalha principalmente com a especificação **OpenAPI**, que descreve endpoints, parâmetros, respostas, autenticação e modelos de dados.  
O **Swagger UI** transforma essa especificação em uma documentação interativa acessível pelo navegador.  
Através dela, é possível visualizar os endpoints e executar requisições utilizando o recurso **Try it out**.  
Frameworks como **FastAPI** podem gerar automaticamente a especificação OpenAPI e disponibilizar uma interface Swagger UI.  
**OpenAPI** é o padrão de especificação, enquanto **Swagger** é o ecossistema de ferramentas que utiliza essa especificação.

![Swagger UI transforma uma especificação OpenAPI em documentação interativa e pode enviar chamadas à API configurada.](../View/assets/notes/Specific/swagger-ui.svg)

*Swagger UI transforma uma especificação OpenAPI em documentação interativa e pode enviar chamadas à API configurada.*

## Como explorar uma operação

1. Confira método, caminho e finalidade.
2. Leia parâmetros obrigatórios e o esquema do corpo.
3. Examine respostas de sucesso e de erro.
4. Configure autenticação, se a API exigir.
5. Execute uma requisição em um ambiente apropriado e compare a resposta ao contrato.

## Exemplo de uso

Ao testar `POST /tarefas`, preencha um título válido, envie a requisição e observe status e JSON retornados. Depois teste um campo ausente para entender como os erros de validação são apresentados.

## Cuidados

O botão **Try it out** pode executar operações reais. Verifique qual servidor está selecionado antes de alterar dados. Uma interface bonita não comprova que exemplos, permissões e códigos de resposta estejam corretos.

> **Distinção para lembrar:** OpenAPI é a especificação; Swagger UI é uma ferramenta que a interpreta. A documentação deve evoluir junto com a implementação da API.

[[OpenAPI]]
