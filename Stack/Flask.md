![Logo de Flask|24x24](../View/assets/icons/flask.svg) [Documentação oficial](https://flask.palletsprojects.com/en/stable/quickstart/)

**Flask** é um microframework web para **Python** utilizado para desenvolver aplicações web e APIs HTTP/REST. Fornece recursos essenciais como roteamento, processamento de requisições e geração de respostas, mantendo a arquitetura simples e flexível. Por não impor uma estrutura completa, funcionalidades adicionais podem ser incorporadas conforme a necessidade do projeto. É utilizado principalmente na camada de **Backend**, atuando como servidor da aplicação e API.

![Um servidor WSGI encaminha a requisição à aplicação Flask e recebe sua resposta.](../View/assets/notes/Backend/flask.png)

*Um servidor WSGI encaminha a requisição à aplicação Flask e recebe sua resposta.*

## Exemplo mínimo

```python
from flask import Flask, jsonify

app = Flask(__name__)

@app.get('/saude')
def saude():
    return jsonify(status='ok')
```

Salve como `app.py` e, com Flask instalado, execute `flask --app app run --debug` para desenvolvimento local.

## Como cresce uma aplicação

Blueprints agrupam rotas por funcionalidade. Uma application factory organiza a criação da aplicação e facilita configurações diferentes em desenvolvimento e testes. Extensões podem adicionar banco, autenticação e outros recursos.

## Cuidados

Validação e documentação de contrato precisam ser planejadas; não surgem automaticamente de qualquer função de rota. Mantenha regras de negócio separadas do transporte HTTP para simplificar testes.

> **Ambientes:** o servidor de desenvolvimento e o debugger são ferramentas locais. Para publicar, use uma configuração de execução apropriada e mantenha detalhes de erro internos fora das respostas públicas.

[[RestAPI]]

#Framework
