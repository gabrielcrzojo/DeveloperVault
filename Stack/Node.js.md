![Logo de Node.js|24x24](../View/assets/icons/nodejs.svg) [Documentação oficial](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

O **Node.js** é um ambiente de execução JavaScript assíncrono e de código aberto que permite rodar código no lado do servidor (backend). Construído sobre o motor V8 do Google Chrome, ele utiliza uma arquitetura baseada em eventos e E/S não bloqueante (_non-blocking I/O_), o que o torna leve, de alta performance e ideal para aplicações em tempo real, APIs e microsserviços com muitas conexões simultâneas.

![O runtime executa JavaScript e oferece acesso a recursos do ambiente.](../View/assets/notes/Custom/runtime.svg)

*O runtime executa JavaScript e oferece acesso a recursos do ambiente.*

## Runtime e ambiente

Node.js executa JavaScript fora do navegador e fornece APIs para arquivos, rede e processos. O event loop coordena callbacks e operações assíncronas, enquanto certas tarefas são realizadas por mecanismos do sistema ou por um pool de threads.

## Exemplo: ler um arquivo

Em um módulo ES, como `ler.mjs`:

```js
import { readFile } from 'node:fs/promises';

const texto = await readFile('dados.json', 'utf8');
const dados = JSON.parse(texto);
console.log(dados);
```

Execute com `node ler.mjs`. A leitura aguarda I/O; o parse continua sendo processamento síncrono e pode pesar para arquivos grandes.

> **Cuidado:** `async` não torna cálculos intensivos automaticamente paralelos. Processamento pesado no event loop pode atrasar outras requisições; workers ou processos separados podem ser necessários.

## Referências

- [Event loop e trabalho bloqueante no Node.js](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

[[JavaScript]]
