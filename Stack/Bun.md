![Logo de Bun|24x24](../View/assets/icons/bun.svg) [Site oficial](https://bun.com/)

**Bun** é um runtime para **JavaScript e TypeScript** que também integra gerenciador de pacotes, bundler, test runner e executor de scripts. Foi desenvolvido para oferecer alto desempenho e simplificar o desenvolvimento de aplicações web. Possui compatibilidade com grande parte do ecossistema Node.js e npm. Pode ser utilizado tanto para executar aplicações backend quanto para gerenciar o desenvolvimento e build de projetos frontend. Atua na camada de **Runtime e Tooling**.

![Executar, instalar dependências e construir a aplicação são etapas distintas.](../View/assets/notes/Custom/runtime.svg)

*Executar, instalar dependências e construir a aplicação são etapas distintas.*

### Executar o script de desenvolvimento do projeto

```
bun run dev
```

## Funções no projeto

| Comando | Finalidade |
| --- | --- |
| `bun install` | Instalar dependências do projeto |
| `bun run dev` | Executar o script `dev` definido no projeto |
| `bun test` | Executar testes compatíveis com seu test runner |
| `bun arquivo.ts` | Executar um arquivo TypeScript |

## Exemplo de uso

```ts
const tarefas: string[] = ['Estudar', 'Praticar'];
console.log(tarefas.map(tarefa => tarefa.toUpperCase()));
```

Salve como `exemplo.ts` e execute `bun exemplo.ts`. O suporte a TypeScript permite executar o arquivo, mas não substitui a checagem estática com ferramentas como `tsc --noEmit`.

## Cuidados

A compatibilidade com o ecossistema Node.js deve ser verificada nas dependências reais do projeto, especialmente em módulos nativos e APIs específicas. Evite alternar gerenciadores de pacotes sem revisar o lockfile e o ambiente de CI.

## Referências

- [TypeScript no Bun](https://bun.com/docs/runtime/typescript)

[[TypeScript]]
