[Documentação MDN](https://developer.mozilla.org/en-US/docs/Web/API/Blob)

Um **blob** (*Binary Large Object*) representa uma sequência de bytes, como o conteúdo de uma imagem, de um áudio ou de um PDF. No navegador, a interface `Blob` permite ler, fatiar e transferir bytes imutáveis. A persistência pode acontecer em um banco de dados ou em um serviço de armazenamento de objetos, como Vercel Blob, Supabase Storage ou Amazon S3.

![A aplicação pode guardar os bytes do PDF no banco ou armazenar o arquivo como objeto e registrar sua chave no banco.](../View/assets/notes/Specific/blob.svg)

*A aplicação pode guardar os bytes do PDF no banco ou armazenar o arquivo como objeto e registrar sua chave no banco.*

## Como os bytes são representados

| Contexto | Representação | Uso |
| --- | --- | --- |
| JavaScript | `Blob` ou `File`, que inclui nome e data de modificação | Ler uma resposta, processar um arquivo selecionado ou enviá-lo em um formulário |
| Banco relacional | `BLOB` em bancos como MySQL, ou `bytea` no PostgreSQL | Gravar os bytes junto com os outros dados na mesma transação |
| Armazenamento de objetos | Objeto identificado por uma chave, com metadados | Guardar arquivos separadamente e acessá-los pela API do serviço |

## Exemplo de upload de um PDF

```js
async function enviarPdf(arquivo) {
  const dados = new FormData()
  dados.append('documento', arquivo, arquivo.name)

  const resposta = await fetch('/api/documentos', {
    method: 'POST',
    body: dados,
  })

  if (!resposta.ok) {
    throw new Error(`Falha no envio: HTTP ${resposta.status}`)
  }
}
```

A função recebe um `File` selecionado pelo usuário e envia seus bytes à rota `/api/documentos`. O navegador define o cabeçalho `Content-Type` de `multipart/form-data` com o delimitador correto. A rota precisa existir e implementar a validação e a gravação. Ao usar armazenamento de objetos, ela pode guardar os bytes em `documentos/42.pdf` e registrar essa chave junto com os dados do documento no banco.

## Cuidados

- Valide autorização, tamanho e formato no servidor. O tipo MIME informado pelo cliente é apenas um indício do conteúdo.
- Evite carregar arquivos grandes inteiros na memória. Use streaming quando a rota e o serviço de destino oferecerem suporte.
- Banco e armazenamento de objetos têm ciclos de gravação independentes. Se o upload terminar e a gravação dos metadados falhar, trate a nova tentativa ou a remoção do objeto órfão.

## Referências

- [Dados binários no PostgreSQL](https://www.postgresql.org/docs/current/datatype-binary.html)
- [Armazenamento de objetos na Vercel](https://vercel.com/docs/vercel-blob)

[[DataBase]]
