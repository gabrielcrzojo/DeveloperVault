![Logo de Docker|24x24](../View/assets/icons/docker.svg) [Documentação oficial](https://docs.docker.com/)

**Docker** é uma plataforma de containerização usada para empacotar e executar aplicações junto com suas dependências em ambientes isolados.  
Uma aplicação é definida normalmente através de um **Dockerfile**, que é utilizado para construir uma **imagem Docker**.  
A partir da imagem, podem ser criados **containers**, que executam a aplicação de forma padronizada.  
Isso facilita o desenvolvimento, testes e implantação, reduzindo diferenças entre ambientes.  
O **Docker Compose** permite configurar e executar vários containers relacionados como uma única aplicação.  
Docker é muito utilizado para ambientes de desenvolvimento, bancos de dados, APIs, microsserviços e processos de **CI/CD**.

![O build produz uma imagem; a execução cria containers a partir dela.](../View/assets/notes/Tools/docker.png)

*O build produz uma imagem; a execução cria containers a partir dela.*

## Fluxo básico

| Elemento | Papel |
| --- | --- |
| Dockerfile | Receita de construção |
| Imagem | Pacote com camadas e configuração |
| Container | Instância em execução ou parada |
| Registry | Distribuição de imagens |
| Volume | Persistência fora da camada gravável do container |

## Exemplo de estudo

```sh
docker run --rm hello-world
```

Com Docker instalado e acesso ao registry, o comando executa uma imagem de demonstração. `--rm` remove o container ao término; a imagem pode continuar armazenada localmente.

## Cuidados

Um container Linux compartilha o kernel do ambiente em que executa, inclusive quando esse ambiente é uma máquina virtual. Isolamento não significa ausência de riscos: permissões, mounts e acesso ao socket do Docker importam.

> **Prática:** use uma imagem base adequada, um `.dockerignore` e versões controladas. Não inclua credenciais no Dockerfile ou nas camadas da imagem.

[[Tools]]
