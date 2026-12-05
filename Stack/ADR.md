**ADR (Architecture Decision Record)** é um documento utilizado para registrar decisões importantes sobre a arquitetura de um software.

![Um ADR registra o contexto, a decisão e suas consequências para explicar uma escolha arquitetural.](../View/assets/notes/Specific/adr.svg)

*Um ADR registra o contexto, a decisão e suas consequências para explicar uma escolha arquitetural.*

Descreve o contexto, as alternativas consideradas, a decisão tomada e suas consequências, mantendo um histórico das escolhas técnicas e suas justificativas.

## Estrutura de um registro

| Campo | Conteúdo |
| --- | --- |
| Status | Proposto, aceito, substituído ou outro estado definido |
| Contexto | Problema, restrições e forças envolvidas |
| Alternativas | Opções consideradas e critérios de comparação |
| Decisão | Escolha feita e justificativa |
| Consequências | Benefícios, custos e compromissos assumidos |

## Exemplo resumido

**Decisão:** usar PostgreSQL para tarefas e usuários. **Contexto:** relacionamentos claros e necessidade de transações. **Consequência:** a equipe precisa manter migrações e compreender modelagem relacional.

O exemplo não afirma que a opção seja universal; registra por que ela atende a um contexto específico.

## Manutenção

Quando uma decisão for substituída, preserve seu histórico e registre a nova decisão com a relação correspondente. Evite reescrever o passado como se as restrições antigas nunca tivessem existido.

> **Teste de utilidade:** alguém que chega ao projeto consegue entender por que uma alternativa aparentemente óbvia não foi escolhida?

[[Planning]]
