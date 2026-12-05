![Logo de Git|24x24](../View/assets/icons/git.svg) [Documentação oficial](https://git-scm.com/doc)

**Git** é um sistema de controle de versão distribuído usado para acompanhar e gerenciar alterações em projetos.  
Ele mantém um histórico das modificações por meio de **commits**, permitindo consultar, comparar e recuperar versões anteriores.  
Utiliza **branches** para desenvolver funcionalidades, correções ou experimentos de forma isolada.  
Por ser distribuído, cada repositório possui seu próprio histórico e pode ser utilizado localmente sem depender de um servidor.  
É amplamente utilizado em equipes para organizar o desenvolvimento e facilitar a colaboração no código-fonte.

![Alterações passam da pasta de trabalho para o staging e depois para o histórico local.](../View/assets/notes/Tools/git.png)

*Alterações passam da pasta de trabalho para o staging e depois para o histórico local.*

## Principais comandos do Git

### Iniciar um repositório

```
 git init
```

### Clonar um repositório

```
 git clone <url>
```

### Verificar alterações

```
 git status
```

### Adicionar alterações

```
 git add .
```

### Registrar alterações

```
 git commit -m "mensagem"
```

### Enviar alterações

```
 git push
```

### Baixar e integrar alterações

```
 git pull
```

### Criar ou visualizar branches

```
 git branch
```

### Trocar de branch

```
 git switch <branch>
```

### Visualizar o histórico

```
 git log
```

### Buscar alterações remotas

```
 git fetch
```

### Mesclar branches

```
 git merge <branch>
```

### Retirar um arquivo do staging

```
 git restore --staged <arquivo>
```

### Guardar alterações temporariamente

```
 git stash
```

### Visualizar diferenças

```
 git diff
```

## Os três estados do trabalho

| Lugar | Como inspecionar |
| --- | --- |
| Working tree | `git diff` |
| Staging area | `git diff --staged` |
| Histórico | `git log --oneline` |

Um commit registra o conteúdo preparado no staging, não necessariamente todas as alterações presentes no diretório.

## Exemplo de revisão antes de registrar

```sh
git status
git diff
git add caminho/arquivo.md
git diff --staged
git commit -m "docs: detalha conceito e exemplo"
```

Adicionar caminhos específicos facilita revisar o que pertence à mudança. Antes de publicar, confira o destino remoto e a branch.

## Comandos que parecem semelhantes

`fetch` atualiza referências remotas; `pull` também integra mudanças conforme a configuração. `git restore --staged arquivo` retira o arquivo do staging sem descartar a edição local. Já descartar conteúdo da pasta de trabalho é outra operação.

> **Para lembrar:** Git é o sistema de versionamento. GitHub é uma plataforma que hospeda repositórios e acrescenta colaboração e automação.

[[Tools]]
