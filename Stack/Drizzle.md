![Logo de Drizzle|24x24](../View/assets/icons/drizzle.svg) [Documentação oficial](https://orm.drizzle.team/docs/overview)

O **Drizzle ORM** é uma biblioteca de persistência para TypeScript e JavaScript. Ela permite declarar tabelas em código e montar consultas com operações próximas de SQL, como `select`, `where` e `join`. No TypeScript, o esquema e a seleção de colunas permitem inferir o tipo dos resultados. Há APIs específicas por dialeto, incluindo PostgreSQL, MySQL e SQLite.

![O Drizzle usa a definição da tabela para montar a consulta SQL e inferir o tipo dos resultados no TypeScript.](../View/assets/notes/Specific/drizzle.svg)

*O Drizzle usa a definição da tabela para montar a consulta SQL e inferir o tipo dos resultados no TypeScript.*

## Esquema, consultas e ferramentas

| Parte | Responsabilidade |
| --- | --- |
| Esquema | Declarar tabelas, colunas, chaves e restrições com a API do dialeto |
| Drizzle ORM | Montar consultas de leitura e escrita, joins e transações e usar o driver para executá-los |
| Drizzle Kit | Gerar arquivos de migração com `generate` e aplicar migrações pendentes com `migrate` |
| Drizzle Studio | Explorar e editar os dados do banco por uma interface visual |

## Exemplo de consulta com PostgreSQL

Com uma conexão Drizzle configurada em `db` e a migração da tabela aplicada, a consulta abaixo lista os títulos das tarefas pendentes.

```ts
import { eq } from 'drizzle-orm'
import { boolean, pgTable, serial, text } from 'drizzle-orm/pg-core'

export const tarefas = pgTable('tarefas', {
  id: serial('id').primaryKey(),
  titulo: text('titulo').notNull(),
  concluida: boolean('concluida').notNull().default(false),
})

const pendentes = await db
  .select({ titulo: tarefas.titulo })
  .from(tarefas)
  .where(eq(tarefas.concluida, false))
```

O resultado é um array do tipo `{ titulo: string }[]`. A projeção seleciona somente `titulo`, e o filtro equivale a `WHERE concluida = false`. Se nenhuma linha corresponder, o array fica vazio.

## Cuidados

- Versione os arquivos de migração e revise o SQL gerado, especialmente ao renomear colunas ou transformar dados já gravados.
- A inferência do TypeScript descreve os tipos durante o desenvolvimento. Valide dados recebidos pela API em tempo de execução e aplique restrições no banco.
- Use a API de tabelas, a conexão e o driver compatíveis com o dialeto escolhido.

## Referências

- [Declaração do esquema](https://orm.drizzle.team/docs/sql-schema-declaration)
- [Consultas com SELECT](https://orm.drizzle.team/docs/select)
- [Comandos do Drizzle Kit](https://orm.drizzle.team/docs/kit-overview)

[[ORM]]

#Library
