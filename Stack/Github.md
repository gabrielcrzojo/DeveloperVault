![Logo de GitHub|24x24](../View/assets/icons/github.svg) [Documentação oficial](https://docs.github.com/)

**GitHub** é uma plataforma de desenvolvimento colaborativo que utiliza **Git** para hospedar e gerenciar repositórios de código.  
Permite armazenar projetos remotamente, acompanhar seu histórico e trabalhar em equipe.  
Possui recursos como **Branches, Pull Requests, Issues, Forks e Code Review** para organizar o desenvolvimento.  
Também oferece **GitHub Actions**, que permite automatizar tarefas como testes, builds e processos de CI/CD.  
Repositórios podem ser públicos ou privados e possuem sistemas de permissões para controlar o acesso.  
O fluxo comum envolve desenvolver com Git localmente, enviar os commits para o GitHub e utilizar Pull Requests para revisar e integrar alterações.

![No GitHub, um pull request apresenta alterações de uma branch para revisão, verificações e integração.](../View/assets/notes/Specific/github.svg)

*No GitHub, um pull request apresenta alterações de uma branch para revisão, verificações e integração.*

## Fluxo de colaboração

1. Uma issue descreve o problema e o resultado esperado.
2. Uma branch reúne alterações relacionadas.
3. Um pull request apresenta o diff para revisão.
4. Verificações automáticas e revisão ajudam a avaliar a mudança.
5. O merge integra o trabalho conforme as regras do repositório.

## O que incluir em um pull request

Explique o problema, o comportamento resultante e como a alteração foi verificada. Uma captura de tela ajuda em mudanças visuais; exemplos de entrada e saída ajudam em mudanças de contrato.

| Recurso | Finalidade |
| --- | --- |
| Issues | Organizar problemas e propostas |
| Pull requests | Revisar e integrar mudanças |
| Actions | Executar automações |
| Releases | Apresentar versões distribuídas |

> **Cuidado:** remover uma credencial do arquivo atual não a remove do histórico. Segredos expostos precisam ser revogados ou substituídos; evite registrá-los desde o início.

[[Tools]]
[[Git]]
