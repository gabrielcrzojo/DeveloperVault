![Logo de Vite|24x24](../View/assets/icons/vitejs.svg) [Site oficial](https://vite.dev/)

**Vite** é uma ferramenta de desenvolvimento e build para aplicações web modernas. Fornece um servidor local rápido com **Hot Module Replacement (HMR)** e realiza a transformação e empacotamento da aplicação para produção. Possui integração com frameworks como React, Vue e Svelte e suporte a TypeScript, JSX e CSS. É utilizado na camada de **Tooling/Build**, facilitando o desenvolvimento e a preparação da aplicação para produção.

![O servidor de desenvolvimento e o build de produção têm finalidades diferentes.](../View/assets/notes/Frontend/vite.png)

*O servidor de desenvolvimento e o build de produção têm finalidades diferentes.*

## Dois momentos de uso

| Momento | Objetivo |
| --- | --- |
| Desenvolvimento | Servir a aplicação e atualizar módulos durante a edição |
| Build | Preparar arquivos para distribuição |
| Preview local | Inspecionar o resultado do build |

## Exemplo de rotina

Em um projeto com os scripts correspondentes no `package.json`:

```sh
npm run dev
npm run build
npm run preview
```

O endereço local é o informado no terminal; a porta pode variar conforme configuração e disponibilidade.

## Cuidados

Vite transforma TypeScript, mas a checagem de tipos deve ser executada separadamente quando necessária. Variáveis expostas ao código do cliente passam a integrar o que o navegador recebe; não coloque segredos nelas.

Ao hospedar em uma subpasta, confira a configuração de base e os caminhos de imagens, scripts e rotas. Verifique o resultado do build, porque um recurso acessível no servidor de desenvolvimento pode ter um caminho incorreto na publicação.

## Referências

- [Guia oficial do Vite](https://vite.dev/guide/)

[[React]]
