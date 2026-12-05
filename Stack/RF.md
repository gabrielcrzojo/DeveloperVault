**RF (Requisitos Funcionais)** descrevem as funcionalidades e ações que um sistema deve oferecer aos usuários.

![Um requisito funcional descreve entrada, comportamento e resultado observável de uma operação.](../View/assets/notes/Specific/functional-requirements.svg)

*Um requisito funcional descreve entrada, comportamento e resultado observável de uma operação.*

Definem o que o sistema deve fazer, especificando seus comportamentos, operações e serviços, como cadastro, autenticação, consultas e gerenciamento de informações.

## Como escrever

Use um identificador, uma ação, condições e resultado esperado. Evite misturar vários comportamentos em uma frase vaga como “gerenciar tarefas de forma completa”.

## Exemplo

**RF-01 — Criar tarefa:** a pessoa autenticada pode cadastrar uma tarefa com título obrigatório de até 120 caracteres. Após a confirmação, a tarefa aparece na lista com estado pendente.

### Critérios de aceitação

- Título válido cria uma única tarefa.
- Título vazio é rejeitado com mensagem compreensível.
- A tarefa criada pertence à pessoa autenticada.
- Uma falha de persistência não é apresentada como sucesso.

## Relação com outros registros

A regra que define quem pode criar tarefas pertence ao domínio. O tempo de resposta esperado é uma característica de qualidade. Separar esses aspectos facilita testar e revisar mudanças.

[[Planning]]
