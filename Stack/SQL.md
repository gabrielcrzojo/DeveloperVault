SQL (Structured Query Language) é a linguagem padrão universal utilizada para gerenciar, consultar e manipular dados em bancos de dados relacionais. Ela permite criar tabelas, inserir novos registros, atualizar dados existentes e realizar buscas complexas por meio de comandos simples e declarativos. Por sua eficiência e robustez, é a base fundamental para a gestão de dados em sistemas corporativos e análise de dados.

![Uma consulta SQL seleciona títulos de tarefas pendentes; o banco escolhe como executar a consulta.](../View/assets/notes/Specific/sql.svg)

*Uma consulta SQL seleciona títulos de tarefas pendentes; o banco escolhe como executar a consulta.*

## Exemplo: tarefas pendentes

Considerando uma tabela `tarefas` com as colunas abaixo:

```sql
SELECT id, titulo, criado_em
FROM tarefas
WHERE concluida = false
ORDER BY criado_em DESC, id DESC
LIMIT 20;
```

O filtro seleciona registros, a ordenação define a sequência e o limite controla a quantidade. O segundo critério de ordenação desempata datas iguais.

## Grupos de operações

| Objetivo | Comandos comuns |
| --- | --- |
| Definir estruturas | `CREATE`, `ALTER`, `DROP` |
| Consultar e alterar dados | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| Controlar transações | `BEGIN`, `COMMIT`, `ROLLBACK` |

## Cuidados

Use parâmetros do driver para valores vindos de usuários; concatenar entradas em SQL pode permitir injeção. Antes de executar `UPDATE` ou `DELETE`, confira o filtro e o conjunto de registros afetados.

> **Para aprofundar:** estude joins, agrupamentos e transações com dados pequenos. Dialetos variam entre bancos, mesmo quando compartilham os fundamentos de SQL.

## Referências

- [SQL — tutorial do PostgreSQL](https://www.postgresql.org/docs/current/tutorial-sql.html)

[[DataBase]]

#Leanguage
