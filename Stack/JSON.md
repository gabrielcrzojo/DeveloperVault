![Logo de JSON|24x24](../View/assets/icons/json.svg) [Site oficial](https://www.json.org/json-en.html)

**JSON (JavaScript Object Notation)** é um formato de texto utilizado para **representar e trocar dados estruturados**. Organiza informações através de objetos, listas e pares de chave e valor. É independente de linguagem e amplamente utilizado na comunicação entre **frontend e backend**, especialmente em APIs. Também pode ser usado em arquivos de configuração e armazenamento de dados simples. Atua como um **formato de comunicação e representação de dados** dentro de aplicações.

![JSON.parse transforma texto JSON válido em um valor JavaScript, que ainda precisa de validação do domínio.](../View/assets/notes/Specific/json.svg)

*JSON.parse transforma texto JSON válido em um valor JavaScript, que ainda precisa de validação do domínio.*

## Estrutura básica

JSON representa objetos, arrays, strings, números, booleanos e `null`. Chaves de objetos e strings usam aspas duplas. O formato padrão não admite comentários, funções nem vírgula depois do último item.

```json
{
  "id": 42,
  "titulo": "Revisar API",
  "concluida": false,
  "etiquetas": ["estudo", "backend"],
  "prazo": null
}
```

## Parse e validação são etapas diferentes

Um texto pode ser JSON válido e ainda não representar uma tarefa válida. Fazer parse confirma a sintaxe; validar o esquema verifica campos, tipos e restrições esperados pela aplicação.

Datas geralmente são representadas por strings com formato acordado. Números muito grandes exigem cuidado ao trocar dados entre linguagens com limites de precisão diferentes.

> **Experimento:** altere `"concluida": false` para `"concluida": "false"`. Os dois documentos têm sintaxe válida, mas o segundo usa uma string em vez de um booleano.

## Referências

- [JSON.parse — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)

[[API]]
