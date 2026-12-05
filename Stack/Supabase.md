![Logo de Supabase|24x24](../View/assets/icons/supabase.svg) [Site oficial](https://supabase.com/)

**Supabase** é uma plataforma open source de Backend as a Service (BaaS) que fornece serviços prontos para o desenvolvimento de aplicações. Utiliza PostgreSQL como banco de dados e integra autenticação de usuários, armazenamento de arquivos, APIs automáticas, funcionalidades em tempo real e funções serverless. Permite que aplicações acessem esses recursos por meio de SDKs e APIs, reduzindo a necessidade de construir toda a infraestrutura manualmente. Seu principal objetivo é acelerar o desenvolvimento de software, simplificando a implementação e o gerenciamento dos serviços de backend.

![Um projeto Supabase reúne PostgreSQL, autenticação, armazenamento de arquivos e APIs, com responsabilidades próprias.](../View/assets/notes/Specific/supabase.svg)

*Um projeto Supabase reúne PostgreSQL, autenticação, armazenamento de arquivos e APIs, com responsabilidades próprias.*

## Como as peças se relacionam

PostgreSQL armazena os dados, Auth identifica usuários e as APIs permitem acesso conforme a configuração. Storage cuida de arquivos; seus metadados e permissões precisam ser organizados junto com a aplicação.

## Exemplo: tarefas privadas

Uma tabela pode guardar `usuario_id` para identificar o proprietário de cada tarefa. Políticas de Row Level Security podem restringir quais linhas uma sessão pode consultar ou modificar. O teste deve incluir dois usuários diferentes e uma sessão não autenticada.

## Cuidados

- Ative e configure RLS nas tabelas expostas conforme o modelo de acesso.
- Mantenha chaves privilegiadas no servidor.
- Versione o esquema e as políticas em migrações.
- Confira separadamente permissões de arquivos e dados.

> **Ponto essencial:** esconder um botão na interface não restringe acesso aos registros. A política deve ser aplicada no caminho real de acesso aos dados.

## Referências

- [Row Level Security no Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security)

[[PostgreSQL]]
