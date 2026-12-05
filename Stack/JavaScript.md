![Logo de JavaScript|24x24](../View/assets/icons/javascript.svg) [Documentação MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

JavaScript é uma linguagem de programação interpretada e dinamicamente tipada, essencial para criar interatividade e dinamismo em páginas web. Ela executa diretamente no navegador do usuário, permitindo manipular o HTML/CSS em tempo real, tratar eventos e realizar requisições assíncronas. Com o surgimento do Node.js, expandiu-se também para o desenvolvimento no lado do servidor (backend) e em aplicações mobile.

![Um evento de clique executa uma função JavaScript, que atualiza o valor exibido na página.](../View/assets/notes/Specific/javascript.svg)

*Um evento de clique executa uma função JavaScript, que atualiza o valor exibido na página.*

## O que dominar

Variáveis, funções, arrays e objetos formam a base. Depois vêm módulos, tratamento de erros, eventos e assincronismo. O ambiente de execução define as APIs disponíveis: `document` pertence ao navegador, enquanto runtimes de servidor oferecem outras capacidades.

## Exemplo: consultar tarefas

```js
async function carregarTarefas() {
  const resposta = await fetch('/api/tarefas');
  if (!resposta.ok) {
    throw new Error(`Falha HTTP: ${resposta.status}`);
  }
  return resposta.json();
}
```

A função retorna uma Promise. Quem a chama precisa tratar o carregamento, o resultado e possíveis erros. Uma resposta HTTP de erro não faz `fetch` rejeitar automaticamente; por isso o teste de `ok` importa.

## Cuidados

- Use `const` por padrão e `let` quando houver reatribuição.
- Evite bloquear a interface com processamento pesado e síncrono.
- Trate dados externos como entradas a validar.
- Prefira módulos e funções com responsabilidades claras a variáveis globais.

[[Frontend]]

#Leanguage
