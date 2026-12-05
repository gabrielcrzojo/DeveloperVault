![Logo de Neon|24x24](../View/assets/icons/neon.svg) [Site oficial](https://neon.com/)

O **Neon** é uma plataforma de banco de dados _serverless_ que pega a engine nativa, robusta e confiável do **PostgreSQL** e a reinventa para a era da nuvem e da inteligência artificial. O seu grande diferencial em relação ao Postgres tradicional é a arquitetura de **separação entre armazenamento e processamento**, permitindo que o processamento seja retomado sob demanda, faça escalonamento automático de recursos de acordo com a demanda e reduza a zero quando inativo para economizar custos. Além disso, o Neon traz o conceito de **ramificação (_database branching_)**, permitindo criar cópias instantâneas e isoladas do seu banco de dados (como no Git) para testes e ambientes de desenvolvimento sem impactar a produção — preservando compatibilidade com PostgreSQL, com suporte a extensões e recursos conforme o ambiente.

![No Neon, o compute executa consultas PostgreSQL enquanto o armazenamento mantém os dados separadamente.](../View/assets/notes/Specific/neon.svg)

*No Neon, o compute executa consultas PostgreSQL enquanto o armazenamento mantém os dados separadamente.*

## Conceitos para entender

| Conceito | Consequência prática |
| --- | --- |
| Compute | Processa conexões e consultas |
| Storage separado | Persiste dados independentemente do processo de consulta |
| Branch de banco | Cria um ambiente derivado para desenvolvimento ou testes |
| Pooling | Ajuda a administrar conexões de aplicações concorrentes |

## Exemplo: testar uma migração

Crie um ambiente derivado, aplique a mudança e teste as consultas da aplicação antes de alterar o ambiente principal. Uma branch não significa que futuras alterações de esquema ou dados serão mescladas automaticamente como arquivos Git.

## Cuidados

Confira suporte às extensões necessárias e os limites do ambiente. Suspensão e retomada do compute podem afetar latência, conforme a configuração. Uma cópia de produção também pode carregar dados sensíveis; use dados apropriados para testes.

> **Precisão:** compatibilidade com PostgreSQL não significa disponibilidade irrestrita de todas as extensões e privilégios de uma instalação própria.

## Referências

- [Arquitetura do Neon](https://neon.com/docs/introduction/architecture-overview)

[[PostgreSQL]]
