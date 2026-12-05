Esta nota tem como objetivo reunir e organizar conhecimentos sobre o desenvolvimento de interfaces e a interação do usuário com aplicações. Seu intuito é apoiar o estudo de estrutura, estilização, comportamento e organização das telas, registrando conceitos e práticas para criar experiências acessíveis, responsivas e consistentes.

![HTML estrutura, CSS apresenta e JavaScript coordena as interações.](../View/assets/notes/Frontend/frontend.png)

*HTML estrutura, CSS apresenta e JavaScript coordena as interações.*

## Responsabilidades

- **Estrutura:** títulos, navegação, formulários e conteúdo com semântica HTML.
- **Apresentação:** hierarquia visual, espaçamento e adaptação a diferentes telas.
- **Interação:** eventos, estados da interface e comunicação com APIs.
- **Acessibilidade:** uso por teclado, foco visível, rótulos e mensagens compreensíveis.

## Exemplo: formulário de cadastro

O formulário apresenta os campos, valida entradas para orientar a pessoa, mostra o envio em andamento e interpreta a resposta da API. Após sucesso, oferece uma confirmação; após erro, preserva os dados preenchidos e explica como prosseguir.

| Estado | O que mostrar |
| --- | --- |
| Inicial | Campos e instruções |
| Enviando | Indicador de progresso e proteção contra envio duplicado |
| Sucesso | Confirmação e próximo passo |
| Falha | Mensagem útil e opção de tentar novamente |

> **Limite importante:** validação no navegador melhora a experiência, mas o servidor precisa validar novamente e verificar permissões. O código entregue ao navegador pode ser inspecionado e alterado pelo usuário.

## Referências

- [Desenvolvimento web — trilha da MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development)

[[Stack]]

#Class
