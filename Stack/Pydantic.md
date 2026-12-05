![Logo de Pydantic|24x24](../View/assets/icons/pydantic.svg) [Documentação oficial](https://docs.pydantic.dev/latest/concepts/models/)

**Pydantic** é uma biblioteca Python usada para validar e estruturar dados através de modelos baseados em classes.  
Permite definir quais campos devem existir e quais tipos de dados eles devem possuir.  
Quando os dados são recebidos, o Pydantic verifica se estão de acordo com o modelo e informa erros quando são inválidos.  
Também pode realizar conversões de tipos e transformar os modelos em estruturas como dicionários e JSON.  
É muito utilizado na construção de APIs, principalmente com **FastAPI**, que usa Pydantic para validar requisições e estruturar respostas.  
Seu objetivo principal é tornar o tratamento de dados mais **seguro, organizado e previsível**.

![Um modelo Pydantic valida campos e restrições, produzindo uma instância ou erros de validação.](../View/assets/notes/Specific/pydantic.svg)

*Um modelo Pydantic valida campos e restrições, produzindo uma instância ou erros de validação.*

## Exemplo com restrições

```python
from pydantic import BaseModel, Field

class Tarefa(BaseModel):
    titulo: str = Field(min_length=1, max_length=120)
    prioridade: int = Field(ge=1, le=3)

tarefa = Tarefa(titulo='Revisar documentação', prioridade=2)
print(tarefa.model_dump())
```

O exemplo utiliza a API do Pydantic 2. Uma prioridade fora da faixa gera erro de validação.

## Validação e conversão

Por padrão, alguns valores podem ser convertidos para o tipo esperado. Quando conversões não forem aceitáveis, avalie tipos ou configurações estritas. Defina também como tratar campos extras conforme o contrato desejado.

> **Limite:** um modelo válido não garante permissão de acesso nem existência de registros no banco. Essas verificações pertencem às regras da aplicação.

Use modelos de saída para controlar quais campos são devolvidos. Evite expor um objeto interno inteiro quando ele contém dados que o cliente não precisa receber.

[[Python]]

#Library
