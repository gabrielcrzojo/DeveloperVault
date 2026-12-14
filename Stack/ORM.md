[Mapeamento objeto-relacional no Hibernate](https://hibernate.org/orm/what-is-an-orm/)

**ORM** (*Object-Relational Mapping*, ou mapeamento objeto-relacional) é uma técnica da camada de persistência que conecta o modelo da aplicação ao esquema de um banco relacional. Um mapeamento pode associar uma classe a uma tabela, converter colunas em atributos e representar relacionamentos entre entidades. Bibliotecas como Hibernate, SQLAlchemy, Prisma e Drizzle oferecem APIs diferentes para esse trabalho.

![O mapeamento associa os atributos de uma tarefa às colunas da tabela e usa a chave estrangeira para representar o responsável.](../View/assets/notes/Specific/orm.svg)

*O mapeamento associa os atributos de uma tarefa às colunas da tabela e usa a chave estrangeira para representar o responsável.*

## Como funciona

Ao consultar o banco, a biblioteca usa o mapeamento para construir ou executar SQL e converter as linhas retornadas em estruturas da linguagem. Nas escritas, usa os valores da aplicação para inserir, atualizar ou excluir registros. Restrições e transações do banco continuam governando a integridade dos dados.

| Padrão | Onde fica a lógica de persistência |
| --- | --- |
| Active Record | O próprio objeto oferece métodos como `tarefa.save()` |
| Data Mapper | Um componente externo, como um mapeador ou uma sessão, transfere dados entre objetos e tabelas |

## Exemplo de leitura de tarefas e responsáveis

Considere a tarefa `{ id: 42, titulo: "Revisar relatório", responsavelId: 7 }`. No banco, ela corresponde a uma linha de `tarefas`, cujo campo `responsavel_id` referencia `usuarios.id`. Para obter o nome do responsável junto com o título da tarefa, a consulta pode usar o seguinte SQL:

```sql
SELECT t.titulo, u.nome AS responsavel
FROM tarefas AS t
JOIN usuarios AS u ON u.id = t.responsavel_id
WHERE t.id = 42;
```

Se o usuário de ID 7 se chama Ana, a biblioteca pode materializar o resultado como `{ titulo: "Revisar relatório", responsavel: "Ana" }`. O formato e a estratégia de carregamento dependem da API. Nesse exemplo, o `JOIN` pressupõe uma linha correspondente em `usuarios`.

## Cuidados

- Observe o SQL emitido ao navegar por relacionamentos. Uma consulta que lista tarefas seguida de uma consulta de responsável por tarefa pode gerar o problema **N+1**. Uma junção ou uma busca em lote pode reduzir o número de consultas.
- Use transações para escritas que precisam ter sucesso ou falhar juntas. Declare restrições no banco para proteger os dados de qualquer caminho de escrita.
- Uma mudança no modelo exige sincronizar o esquema implantado. Revise e aplique as migrações correspondentes.

## Referências

- [Padrão Active Record](https://martinfowler.com/eaaCatalog/activeRecord.html)
- [Padrão Data Mapper](https://martinfowler.com/eaaCatalog/dataMapper.html)

[[DataBase]]
