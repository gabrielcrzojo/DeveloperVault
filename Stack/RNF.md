**RNF (Requisitos Não Funcionais)** definem as características de qualidade, desempenho e restrições que um sistema deve atender.

![Um requisito não funcional associa um atributo de qualidade a um contexto e a um critério mensurável.](../View/assets/notes/Specific/nonfunctional-requirements.svg)

*Um requisito não funcional associa um atributo de qualidade a um contexto e a um critério mensurável.*

Estabelecem como o sistema deve funcionar, considerando aspectos como segurança, disponibilidade, escalabilidade, usabilidade e eficiência.

## Tornar a qualidade verificável

“Ser rápido” é uma intenção; um requisito útil define operação, métrica, carga e ambiente. Os valores abaixo são exemplos didáticos e precisam ser negociados em cada projeto.

| Aspecto | Exemplo verificável |
| --- | --- |
| Desempenho | Listagem com p95 abaixo de 500 ms sob uma carga definida |
| Usabilidade | Criar tarefa usando apenas teclado |
| Recuperação | Restaurar um backup em um teste documentado |
| Segurança | Impedir leitura de tarefas de outra conta |

## Exemplo de detalhamento

Para medir latência, especifique o conjunto de dados, número de usuários simultâneos, ponto da medição e duração do teste. Sem essas condições, duas medições podem produzir conclusões incompatíveis.

> **Cuidado:** uma média baixa pode esconder requisições muito lentas. Percentis ajudam, mas precisam ser interpretados junto com volume de amostras e erros.

Requisitos não funcionais influenciam arquitetura, testes e operação; não devem ser lembrados apenas antes da publicação.

[[Planning]]
