**Business Rules (Regras de Negócio)** são condições, políticas e restrições que definem como um negócio ou sistema deve funcionar.

![Antes de editar uma tarefa, a regra de negócio verifica seu estado e a permissão do usuário.](../View/assets/notes/Specific/business-rules.svg)

*Antes de editar uma tarefa, a regra de negócio verifica seu estado e a permissão do usuário.*

Estabelecem critérios para determinar quais ações são permitidas e quais condições precisam ser atendidas, garantindo que o sistema respeite as necessidades e regras do negócio.

## Exemplo de regra

**BR-01 — Edição de tarefa arquivada:** uma tarefa arquivada não pode ter seu título alterado enquanto permanecer nesse estado.

| Situação | Resultado esperado |
| --- | --- |
| Tarefa ativa e usuário autorizado | Edição permitida |
| Tarefa arquivada | Edição rejeitada |
| Usuário sem permissão | Edição rejeitada |

## Onde aplicar

A interface pode explicar ou desabilitar uma ação, mas a regra precisa ser verificada no caminho de execução do servidor. Se diferentes interfaces acessarem o mesmo recurso, todas devem observar a mesma política.

## Como documentar

Registre motivo, responsável pela definição, exceções e exemplos de fronteira. Quando a regra mudar, revise também testes e dados existentes que possam ser afetados.

> **Distinção:** “usar PostgreSQL” é uma decisão técnica. “Uma tarefa arquivada não pode ser editada” descreve uma condição do domínio, independentemente da tecnologia usada.

[[Planning]]
