[Site oficial](https://uvicorn.dev/)

**Uvicorn** é um **servidor web ASGI para Python** utilizado para executar aplicações assíncronas, como APIs desenvolvidas com FastAPI e Starlette. Ele recebe requisições HTTP, encaminha para a aplicação e retorna as respostas ao cliente. Não é um framework, mas a infraestrutura responsável por executar e servir a aplicação Python. Atua na camada de **Backend/Web Server**, sendo frequentemente utilizado junto ao FastAPI.

![Uvicorn recebe conexões HTTP e comunica-se com uma aplicação ASGI, que produz a resposta.](../View/assets/notes/Specific/uvicorn.svg)

*Uvicorn recebe conexões HTTP e comunica-se com uma aplicação ASGI, que produz a resposta.*

### Executar a API localmente

[API local — Uvicorn](http://127.0.0.1:8000/)

```
uvicorn main:app --reload
```

## Entendendo o comando

```sh
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

| Parte | Significado |
| --- | --- |
| `main` | Módulo Python a importar |
| `app` | Objeto de aplicação dentro do módulo |
| `--reload` | Reiniciar durante a edição em desenvolvimento |
| `--host` | Interface de rede em que escutar |
| `--port` | Porta usada pelo servidor |

## Diagnóstico rápido

Se a aplicação não inicia, confirme o ambiente virtual, o diretório atual e o caminho do módulo. Se a porta está ocupada, identifique o processo antes de escolher outra porta ou encerrá-lo.

> **Distinção:** FastAPI organiza a aplicação; Uvicorn a serve. Quantidade de workers, timeouts e proxy reverso pertencem à estratégia de execução e devem corresponder ao ambiente de hospedagem.

O modo de recarga não é uma configuração de produção. Escutar em `0.0.0.0` amplia as interfaces acessíveis e exige entender a exposição de rede.

## Referências

- [Documentação do Uvicorn](https://uvicorn.dev/settings/)

[[FastAPI]]

#Library
