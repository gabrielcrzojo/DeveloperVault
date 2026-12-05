**DaaS (Documentation as a Service)** é um modelo de disponibilização de plataformas gerenciadas para criar, organizar, publicar e manter documentação de software. O provedor administra a infraestrutura de hospedagem e os recursos da plataforma, enquanto a equipe permanece responsável pela qualidade, precisão e atualização do conteúdo. Essas soluções podem oferecer integração com Git, publicação automática, busca, controle de acesso, documentação de APIs e análise de uso. São utilizadas em portais de desenvolvedores, guias de produtos e referências técnicas, reduzindo o trabalho de manutenção da infraestrutura de documentação. Mintlify é um exemplo de plataforma que segue esse modelo; já MkDocs e Docsaurus são geradores de sites estáticos cuja hospedagem pode ser definida separadamente.

![Em Documentation as a Service, a equipe mantém o conteúdo e utiliza uma plataforma gerenciada para publicá-lo.](../View/assets/notes/Specific/daas.svg)

*Em Documentation as a Service, a equipe mantém o conteúdo e utiliza uma plataforma gerenciada para publicá-lo.*

## Divisão de responsabilidades

| Plataforma | Equipe |
| --- | --- |
| Recursos de hospedagem e publicação | Precisão técnica |
| Ferramentas de apresentação e busca | Arquitetura da informação |
| Integrações disponíveis | Exemplos e revisão |
| Operação conforme o serviço contratado | Política de acesso e atualização |

## Exemplo de decisão

Uma equipe pequena pode preferir um portal gerenciado para reduzir a operação de infraestrutura. Outra pode precisar de controle maior sobre build, plugins e hospedagem. Compare as necessidades reais antes de escolher.

## Critérios de avaliação

Verifique domínio próprio, exportação, integração com Git, controle de acesso e comportamento de URLs. Considere também como serão preservados conteúdos e links se a plataforma mudar.

> **Ambiguidade:** nesta nota, DaaS significa **Documentation as a Service**. A sigla também aparece com outros significados em tecnologia; explicite o contexto ao usá-la em documentos.

[[Documentation]]
