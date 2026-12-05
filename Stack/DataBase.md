Esta nota tem como objetivo reunir e organizar conhecimentos sobre bancos de dados e armazenamento de informações. Seu intuito é apoiar o estudo de modelagem, consultas, persistência e estratégias de acesso aos dados, registrando conceitos e práticas que ajudem a compreender as escolhas de armazenamento e seus efeitos na integridade, organização e desempenho das aplicações.

![Em um modelo relacional, uma chave estrangeira conecta tarefas a usuários e protege a integridade da relação.](../View/assets/notes/Specific/database.svg)

*Em um modelo relacional, uma chave estrangeira conecta tarefas a usuários e protege a integridade da relação.*

## O que modelar primeiro

Um banco representa entidades e relações do domínio. Antes de escolher a ferramenta, defina quais dados existem, como se relacionam e quais condições precisam permanecer verdadeiras.

| Conceito | Exemplo em tarefas |
| --- | --- |
| Chave primária | Identificador único de cada tarefa |
| Chave estrangeira | Usuário responsável pela tarefa |
| Restrição | Título obrigatório |
| Índice | Acelerar buscas por responsável |
| Transação | Gravar mudanças relacionadas de forma atômica |

## Exemplo de decisão

Se uma tarefa tem um único responsável, um campo `usuario_id` pode representar a relação. Se passa a aceitar vários responsáveis, uma tabela associativa evita armazenar uma lista improvisada em uma coluna de texto.

## Cuidados na prática

Mantenha alterações de esquema em migrações versionadas. Planeje backups e teste a restauração: possuir uma cópia sem saber recuperá-la não comprova recuperabilidade. Índices custam armazenamento e trabalho nas escritas, portanto devem corresponder a consultas reais.

[[Stack]]

#Class
