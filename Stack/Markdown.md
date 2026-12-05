![Logo de Markdown|24x24](../View/assets/icons/markdown.svg) [Site oficial](https://daringfireball.net/projects/markdown/)

**Markdown** é uma **linguagem de marcação leve** utilizada para estruturar e formatar documentos em texto puro por meio de uma sintaxe simples e legível. Permite criar **títulos, listas, links, imagens, citações, tabelas e blocos de código**, sendo interpretado por parsers que convertem o conteúdo em formatos como HTML. Utiliza arquivos com extensão `.md`, facilmente versionáveis com Git e portáveis entre diferentes ferramentas. Possui especificações e variantes como **CommonMark, GitHub Flavored Markdown (GFM) e Obsidian Flavored Markdown**, que ampliam seus recursos. É amplamente utilizado em **READMEs, documentação de APIs, wikis, bases de conhecimento e geradores de sites estáticos**, como MkDocs e Docusaurus. Integra-se à abordagem **Docs as Code**, facilitando a manutenção, colaboração e automação de documentações técnicas. Atua na **camada de estruturação e representação de conteúdo**, sendo uma tecnologia fundamental para documentação e gestão de conhecimento em Engenharia de Software.

![Um renderizador Markdown transforma marcações de títulos, listas e links em uma apresentação formatada.](../View/assets/notes/Specific/markdown.svg)

*Um renderizador Markdown transforma marcações de títulos, listas e links em uma apresentação formatada.*

## Exemplo de estrutura

````markdown
## Criar uma tarefa

Explique o objetivo antes do comando.

- Informe os pré-requisitos.
- Mostre o resultado esperado.

```sh
python exemplo.py
```

> Dica: mantenha os exemplos pequenos.
````

## Imagens e referências

Imagens usam `![descrição](caminho-da-imagem.png)`. Uma descrição significativa ajuda quem não consegue ver a figura. Prefira caminhos relativos para arquivos que acompanham o documento.

## Cuidados de portabilidade

Tabelas, callouts e diagramas não são tratados da mesma forma por todos os renderizadores. Teste o arquivo no destino em que será lido. Um bloco de código deve indicar a linguagem quando possível, e títulos devem formar uma hierarquia consistente.

> **Nesta vault:** imagens e legendas complementam a explicação. As referências internas existentes continuam definindo as conexões entre notas; exemplos de código não precisam criar novos vínculos no mapa.

[[Documentation]]

#Leanguage
