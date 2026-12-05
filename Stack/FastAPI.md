![Logo de FastAPI|24x24](../View/assets/icons/fastapi.svg) [Site oficial](https://fastapi.tiangolo.com/)

FastAPI é um framework web moderno e de alto desempenho para Python, utilizado na construção de APIs baseadas em padrões como OpenAPI e JSON Schema. Ele se destaca pela velocidade extrema — comparável a Node.js e Go — graças ao uso de execução assíncrona (`async`/`await`) e validação automática de dados com Pydantic. Além disso, gera documentação interativa automaticamente, garantindo alta produtividade e menos erros durante o desenvolvimento.

![Uvicorn recebe HTTP, FastAPI encaminha a rota e Pydantic participa da validação.](../View/assets/notes/Backend/fastapi.png)

*Uvicorn recebe HTTP, FastAPI encaminha a rota e Pydantic participa da validação.*

## Exemplo: receber dados estruturados

```python
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class Tarefa(BaseModel):
    titulo: str = Field(min_length=1, max_length=120)

@app.post('/tarefas', status_code=201)
def criar_tarefa(tarefa: Tarefa):
    return {'titulo': tarefa.titulo, 'concluida': False}
```

O exemplo demonstra validação e resposta; não persiste dados. Salvo em `main.py`, pode ser servido com `uvicorn main:app --reload` em desenvolvimento, com as dependências instaladas.

## Organização de uma API maior

Separe rotas, modelos de entrada e saída, regras de negócio e persistência. Dependências podem fornecer contexto de autenticação ou acesso a recursos de forma reutilizável.

> **Cuidado:** use `async def` quando o trabalho envolver operações assíncronas compatíveis. Uma biblioteca bloqueante chamada diretamente dentro de uma rota assíncrona pode bloquear o event loop.

## Referências

- [Tutorial oficial do FastAPI](https://fastapi.tiangolo.com/tutorial/)

[[RestAPI]]

#Framework
