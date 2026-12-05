![Logo de Next.js|24x24](../View/assets/icons/nextjs.svg) [Site oficial](https://nextjs.org/)

**Next.js** é um framework baseado em **React** para criação de aplicações web modernas. Ele adiciona recursos como roteamento, SSR, geração estática, Server Components, otimizações e funcionalidades executadas no servidor. Permite combinar **SSR, SSG e CSR** conforme a necessidade da aplicação. Também pode ser utilizado para desenvolver aplicações full-stack, reunindo frontend e funcionalidades server-side em um mesmo projeto. Atua na camada de **Framework Web/Frontend**, podendo também assumir responsabilidades de backend.

![Uma aplicação Next.js pode combinar conteúdo processado no servidor com componentes interativos no cliente.](../View/assets/notes/Specific/nextjs.svg)

*Uma aplicação Next.js pode combinar conteúdo processado no servidor com componentes interativos no cliente.*

## Responsabilidades do framework

Next.js organiza aplicações React com convenções de rotas, layouts e execução no servidor. No App Router, a divisão entre componentes de servidor e de cliente ajuda a decidir onde buscar dados e onde manter interações.

| Necessidade | Lugar comum no App Router |
| --- | --- |
| Consultar dados com credenciais privadas | Código executado no servidor |
| Usar estado, eventos ou APIs do navegador | Componente de cliente |
| Compartilhar estrutura entre páginas | Layout |
| Expor um endpoint HTTP | Route Handler |

## Exemplo de organização

Uma página de tarefas pode obter a lista no servidor e entregar os dados a um componente interativo responsável pelos filtros. Passe apenas os dados necessários para a fronteira do cliente.

> **Cuidado:** `'use client'` define uma fronteira de módulos; não significa que toda a página deva ser enviada como código de cliente. Regras de cache e renderização precisam ser conferidas na versão adotada.

## Referências

- [Server e Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

[[React]]

#Framework
