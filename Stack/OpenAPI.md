![Logo de OpenAPI|24x24](../View/assets/icons/openapi.svg) [Site oficial](https://www.openapis.org/)

**OpenAPI** é uma especificação padrão utilizada para descrever APIs HTTP de forma estruturada e independente da linguagem de programação.  
Define endpoints, métodos HTTP, parâmetros, requisições, respostas, códigos de status, modelos de dados e autenticação.  
A especificação pode ser escrita em **YAML ou JSON** e funciona como um contrato entre consumidores e desenvolvedores da API.  
A partir dela, ferramentas podem gerar documentação interativa, clientes e recursos de teste automaticamente.  
O **Swagger UI** é uma das principais ferramentas utilizadas para visualizar e testar uma especificação OpenAPI.  
Frameworks como **FastAPI** podem gerar automaticamente a especificação OpenAPI com base na definição da API.

![A especificação descreve o contrato; ferramentas podem transformá-la em documentação e clientes.](../View/assets/notes/Backend/openapi.png)

*A especificação descreve o contrato; ferramentas podem transformá-la em documentação e clientes.*

## O que registrar

Um documento OpenAPI descreve caminhos, métodos, parâmetros, corpos, respostas e esquemas de segurança de uma API HTTP. Pode ser escrito em YAML ou JSON.

```yaml
openapi: 3.0.3
info:
  title: API de Tarefas
  version: 1.0.0
paths:
  /saude:
    get:
      responses:
        '200':
          description: Serviço disponível
```

Esse exemplo é um contrato mínimo ilustrativo; uma API real deve detalhar seus dados e erros.

## Design-first e code-first

Em design-first, o contrato orienta a implementação. Em code-first, ferramentas extraem o contrato do código. Nos dois casos, confira se a descrição publicada corresponde ao comportamento real.

> **Cuidado:** declarar um esquema de autenticação no documento não implementa a autenticação. Da mesma forma, gerar um cliente não elimina falhas de rede nem mudanças incompatíveis do servidor.

## Referências

- [Especificação OpenAPI 3.0.3 usada no exemplo](https://spec.openapis.org/oas/v3.0.3.html)

[[RestAPI]]
