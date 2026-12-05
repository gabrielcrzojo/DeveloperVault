**SSR (Server-Side Rendering)** e **CSR (Client-Side Rendering)** são estratégias de renderização de aplicações web. No **SSR**, o servidor gera o HTML da página antes de enviá-lo ao navegador, favorecendo carregamento inicial e SEO. No **CSR**, o navegador recebe o JavaScript e é responsável por gerar grande parte da interface, sendo comum em SPAs. SSR prioriza a renderização no **servidor**, enquanto CSR prioriza a renderização no **cliente**. A escolha depende das necessidades de desempenho, SEO e interatividade da aplicação.

![CSR, SSR e SSG diferem principalmente pelo momento e pelo local de geração do HTML.](../View/assets/notes/Frontend/ssr-csr-ssg.png)

*CSR, SSR e SSG diferem principalmente pelo momento e pelo local de geração do HTML.*

## Comparação prática

| Estratégia | Onde o HTML inicial é produzido | Uso frequente |
| --- | --- | --- |
| CSR | No navegador, com JavaScript | Interfaces com muitas interações |
| SSR | No servidor, atendendo uma requisição | Conteúdo dinâmico e personalizado |
| SSG | Durante a geração do site | Documentação e conteúdo pré-calculável |

Uma aplicação pode combinar estratégias por rota. HTML produzido no servidor também pode receber JavaScript para se tornar interativo; esse processo costuma envolver hidratação.

## Exemplo de decisão

Uma página pública de apresentação pode ser estática. Um painel precisa carregar dados do usuário autenticado. Em ambos os casos, considere o conteúdo inicial, a quantidade de JavaScript e o comportamento em conexões lentas.

> **Cuidado:** SSR não garante bom desempenho ou SEO sozinho. Respostas lentas do servidor, scripts excessivos, marcação inadequada e conteúdo incorreto continuam sendo problemas. CSR também exige atenção ao carregamento inicial e à indexação.

[[Concepts]]
