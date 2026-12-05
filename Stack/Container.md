**Container** é um ambiente isolado utilizado para executar uma aplicação junto com suas dependências e configurações.  
Ele permite que a aplicação seja executada de forma mais previsível e consistente em diferentes ambientes.  
Containers são criados a partir de **imagens**, que funcionam como modelos para o ambiente de execução.  
Diferentemente de uma máquina virtual, um container normalmente compartilha o kernel do sistema operacional hospedeiro, tornando-o mais leve.  
Um mesmo projeto pode utilizar vários containers para executar diferentes serviços, como backend, frontend e banco de dados.  
**Docker** é uma das principais plataformas utilizadas para criar, executar e gerenciar containers.

![Containers são instâncias de execução criadas a partir de uma imagem; volumes podem preservar dados separadamente.](../View/assets/notes/Specific/container.svg)

*Containers são instâncias de execução criadas a partir de uma imagem; volumes podem preservar dados separadamente.*

## O que muda na execução

A imagem é uma base reutilizável. Cada container tem identidade, configuração de rede, variáveis de ambiente e uma camada gravável. Dados importantes devem ter uma estratégia explícita de persistência.

| Aspecto | Pergunta prática |
| --- | --- |
| Processo | O que mantém o container ativo? |
| Rede | Quais portas precisam ser publicadas? |
| Arquivos | O que deve sobreviver à recriação? |
| Recursos | Há limites de memória e CPU? |

## Exemplo de diagnóstico

```sh
docker ps -a
docker logs nome-do-container
docker inspect nome-do-container
```

Substitua o nome por um container existente. Os comandos ajudam a diferenciar uma falha de inicialização de um problema de acesso à aplicação.

> **Distinção:** parar um container não é o mesmo que removê-lo. Remover sua camada gravável pode apagar dados que não estejam em um volume ou outro armazenamento persistente.

## Referências

- [Containers — guia do Docker](https://docs.docker.com/learn/content/what-is-a-container/)

[[Docker]]
