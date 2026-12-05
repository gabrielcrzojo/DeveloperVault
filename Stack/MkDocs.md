[Site oficial](https://www.mkdocs.org/)

**MkDocs** é um gerador de sites estáticos (SSG) de código aberto, desenvolvido em Python, especializado na criação de documentação técnica a partir de arquivos Markdown. Utiliza um arquivo de configuração YAML (`mkdocs.yml`) para definir temas, navegação, plugins e estrutura do site. Converte arquivos Markdown em páginas HTML, CSS e JavaScript, permitindo publicar documentações sem a necessidade de um backend. Oferece servidor de desenvolvimento com Live Reload, suporte a plugins, personalização visual e integração com pipelines CI/CD. É amplamente utilizado para documentar projetos de software, bibliotecas, frameworks e APIs, podendo ser combinado com o tema Material for MkDocs e hospedado em plataformas como GitHub Pages, Netlify e Vercel.

![MkDocs lê Markdown e configuração; Material é um tema opcional nessa composição.](../View/assets/notes/Documentation/mkdocs.png)

*MkDocs lê Markdown e configuração; Material é um tema opcional nessa composição.*

## Estrutura mínima

```text
mkdocs.yml
docs/
  index.md
  guia.md
```

O arquivo de configuração define metadados, navegação, tema e plugins. O conteúdo principal fica no diretório de documentação.

```yaml
site_name: Guia do projeto
nav:
  - Início: index.md
  - Guia: guia.md
```

## Ciclo de trabalho

Com MkDocs instalado no ambiente do projeto, `mkdocs serve` abre a prévia local e `mkdocs build` gera os arquivos do site. Verifique a saída antes de publicar.

## Cuidados

Mantenha plugins e tema compatíveis com as versões instaladas. Links e imagens precisam resolver no site gerado, inclusive quando hospedado em uma subpasta. Recursos de extensões Markdown dependem da configuração escolhida.

> **Distinção:** MkDocs é o gerador. Tema, hospedagem e pipeline de publicação são partes diferentes da solução.

## Referências

- [Primeiros passos com MkDocs](https://www.mkdocs.org/getting-started/)

[[SSG]]
