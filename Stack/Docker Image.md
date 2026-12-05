**Docker Image** é um modelo imutável usado para criar containers.  
Contém a aplicação, suas dependências, bibliotecas, arquivos e configurações necessárias para sua execução.  
As imagens são normalmente construídas a partir de um **Dockerfile**, que define como o ambiente deve ser montado.  
Uma mesma imagem pode ser utilizada para criar vários containers independentes.  
Imagens são compostas por **camadas (layers)**, que podem ser reutilizadas para otimizar armazenamento e o processo de build.  
Elas também podem ser armazenadas e distribuídas por registries, como o **Docker Hub**.

![O build de um Dockerfile produz uma imagem reutilizável, que pode ser distribuída e usada para criar containers.](../View/assets/notes/Specific/docker-image.svg)

*O build de um Dockerfile produz uma imagem reutilizável, que pode ser distribuída e usada para criar containers.*

## Conteúdo de uma imagem

Uma imagem reúne sistema de arquivos em camadas, dependências e configuração de execução. Containers acrescentam uma camada gravável própria; alterar um container não modifica automaticamente a imagem de origem.

## Exemplo de inspeção

```sh
docker image ls
docker image inspect hello-world
```

O segundo comando pressupõe que a imagem esteja disponível localmente. A inspeção ajuda a entender metadados e configuração.

## Tags e digests

| Identificador | Característica |
| --- | --- |
| Tag | Nome legível que pode apontar para outra imagem no futuro |
| Digest | Identifica o conteúdo da imagem |

> **Cuidado:** `latest` é apenas uma tag, não uma garantia de versão adequada. Para reproduzir uma publicação, registre qual conteúdo foi utilizado.

Builds em múltiplos estágios podem separar ferramentas de compilação do ambiente final. Remover arquivos em uma camada posterior nem sempre remove os bytes presentes em camadas anteriores.

## Referências

- [Imagens e containers — guia do Docker](https://docs.docker.com/learn/content/what-is-a-container/)

[[Docker]]
[[Container]]
