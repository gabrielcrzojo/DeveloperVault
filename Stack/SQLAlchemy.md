![Logo de SQLAlchemy|24x24](../View/assets/icons/sqlalchemy.svg) [Site oficial](https://www.sqlalchemy.org/)

SQLAlchemy é um toolkit e **ORM para Python** utilizado para conectar aplicações a bancos de dados relacionais. Permite representar tabelas como classes Python e realizar consultas, inserções, atualizações e relacionamentos através de uma interface programática. Também oferece recursos de conexão e gerenciamento de transações. Possui o **Core**, para trabalhar diretamente com estruturas SQL, e o **ORM**, para mapeamento objeto-relacional. Atua na camada de **persistência de dados do Backend**.

![Core expressa operações SQL; o ORM acrescenta mapeamento entre objetos e tabelas.](../View/assets/notes/Database/sqlalchemy.png)

*Core expressa operações SQL; o ORM acrescenta mapeamento entre objetos e tabelas.*

## Peças principais

| Peça | Responsabilidade |
| --- | --- |
| Engine | Coordena conexões e o dialeto do banco |
| Core | Constrói e executa expressões SQL |
| ORM | Mapeia classes e relacionamentos |
| Session | Organiza o trabalho do ORM e seu contexto transacional |

## Exemplo de consulta parametrizada

Considerando um `engine` configurado e a tabela `tarefas` existente:

```python
from sqlalchemy import text

with engine.connect() as conexao:
    resultado = conexao.execute(
        text('SELECT id, titulo FROM tarefas WHERE id = :id'),
        {'id': 42},
    )
    tarefa = resultado.mappings().first()
```

O valor é passado como parâmetro, sem interpolação na string SQL.

> **Cuidado:** usar ORM não elimina a necessidade de entender SQL. Observe consultas repetidas, carregamento de relações e limites das transações. Migrações de esquema costumam ser tratadas por uma ferramenta própria, como Alembic.

## Referências

- [Tutorial do SQLAlchemy 2.0](https://docs.sqlalchemy.org/en/20/tutorial/)

[[SQL]]

#Library
