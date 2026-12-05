**SSG (Static Site Generation)** é uma estratégia de geração de sites em que páginas HTML são produzidas durante o build, a partir de conteúdo, templates e configuração. Os arquivos resultantes podem ser distribuídos por um servidor estático ou CDN. É comum em documentação técnica, blogs e páginas cujo conteúdo inicial pode ser preparado antes da visita.

![Na geração estática, o build produz arquivos que depois são publicados e entregues ao navegador.](../View/assets/notes/Specific/ssg.svg)

*Na geração estática, o build produz arquivos que depois são publicados e entregues ao navegador.*

## Como funciona

1. O gerador lê conteúdo, templates e configuração.
2. O build produz páginas HTML e seus recursos.
3. Um servidor ou CDN entrega esses arquivos aos visitantes.
4. Mudanças de conteúdo entram em uma nova geração, conforme o fluxo adotado.

## Exemplo: documentação de um projeto

Guias escritos em Markdown podem virar páginas navegáveis. A publicação precisa distribuir o HTML, as imagens, o CSS e os scripts necessários ao leitor.

| Benefício | Contrapartida |
| --- | --- |
| Entrega simples de arquivos | Atualizações podem exigir novo build |
| HTML pronto para leitura | Personalização por usuário precisa de outra estratégia |
| Menos processamento por visita | Sites muito grandes podem ter builds demorados |

> **Distinção:** estático não significa sem interatividade. Uma página pré-gerada pode executar JavaScript e consultar APIs depois de carregada. O termo descreve como o conteúdo inicial é produzido.

## Referências

- [Geração estática — introdução ao Docusaurus](https://docusaurus.io/docs)

[[Documentation]]
