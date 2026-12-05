![Logo de PostgreSQL|24x24](../View/assets/icons/postgresql.svg) [Documentação oficial](https://www.postgresql.org/docs/)

O **PostgreSQL** é um sistema de gerenciamento de banco de dados relacional e objeto-relacional de código aberto que se destaca por sua estabilidade, integridade de dados e alta extensibilidade. Seu principal diferencial em relação a outros bancos é a capacidade de unir a confiabilidade transacional rigorosa (ACID) com recursos modernos e flexíveis — como suporte nativo a dados não estruturados via **JSONB**, capacidades avançadas para Inteligência Artificial com busca vetorial (**pgvector**), inteligência geoespacial (**PostGIS**) e a criação de tipos e funções personalizadas, tudo sob o controle de uma comunidade totalmente independente e sem vínculo corporativo exclusivo.

![O planejador escolhe uma estratégia de execução com base na consulta e nas estatísticas.](../View/assets/notes/Database/postgresql.png)

*O planejador escolhe uma estratégia de execução com base na consulta e nas estatísticas.*

## Exemplo de estrutura

```sql
CREATE TABLE tarefas (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    titulo text NOT NULL CHECK (length(trim(titulo)) > 0),
    concluida boolean NOT NULL DEFAULT false,
    criado_em timestamptz NOT NULL DEFAULT now()
);
```

As restrições protegem a consistência mesmo quando dados chegam por caminhos diferentes. `timestamptz` representa instantes; a apresentação depende do fuso da sessão.

## Recursos para estudar

- **Transações:** agrupam alterações e permitem rollback.
- **Índices:** ajudam consultas específicas, com custo de escrita e armazenamento.
- **EXPLAIN:** mostra o plano escolhido pelo banco.
- **JSONB:** permite armazenar e consultar documentos, sem dispensar modelagem.

> **Precisão:** pgvector e PostGIS são extensões, não recursos automaticamente disponíveis em toda instalação. Verifique suporte, permissões e versões no ambiente utilizado.

`EXPLAIN ANALYZE` executa a consulta para medir seu comportamento. Tenha cuidado especialmente com comandos que alteram dados.

[[SQL]]
