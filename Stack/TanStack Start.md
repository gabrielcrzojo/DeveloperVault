![Logo de TanStack Start|24x24](../View/assets/icons/tanstack.svg) [Site oficial](https://tanstack.com/start/latest)

TanStack Start é um framework full-stack para React baseado no TanStack Router. Permite construir frontend e funcionalidades de servidor em uma única aplicação, oferecendo SSR, streaming, rotas de API, server functions e middleware. Utiliza Vite ou Rsbuild para desenvolvimento e build. Possui suporte a TypeScript e busca fornecer type safety de ponta a ponta. É utilizado na camada de **arquitetura Full-stack** para estruturar aplicações React modernas.

![No TanStack Start, rotas, operações no servidor e interação no navegador compõem o fluxo da aplicação.](../View/assets/notes/Specific/tanstack-start.svg)

*No TanStack Start, rotas, operações no servidor e interação no navegador compõem o fluxo da aplicação.*

## Peças principais

O roteador organiza caminhos, carregamento de dados e navegação. Funções de servidor permitem executar operações no backend a partir de uma aplicação tipada. A fronteira entre cliente e servidor continua importante mesmo quando ambos vivem no mesmo projeto.

## Exemplo: tela de tarefas

1. A rota define quais dados a tela precisa carregar.
2. O servidor consulta os dados autorizados para a pessoa autenticada.
3. A interface apresenta a lista e permite interações.
4. Uma operação de escrita valida a entrada e verifica permissões novamente no servidor.

## Pontos de atenção

Tipagem de ponta a ponta ajuda a detectar incompatibilidades durante o desenvolvimento, mas não autentica usuários nem valida automaticamente qualquer entrada. Segredos e conexões de banco devem permanecer no lado do servidor.

Avalie também como o ambiente de hospedagem executa SSR e funções de servidor. Escolha instruções de instalação compatíveis com a versão do projeto.

## Referências

- [Visão geral oficial do TanStack Start](https://tanstack.com/start/latest/docs/framework/react/overview)

[[React]]

#Framework
