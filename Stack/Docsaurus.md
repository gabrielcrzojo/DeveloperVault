![Logo de Docusaurus|24x24](../View/assets/icons/docusaurus.svg) [Documentação oficial](https://docusaurus.io/docs)

**Docusaurus** é um framework de código aberto desenvolvido pela Meta, baseado em React e Node.js, utilizado para criar e publicar sites de documentação técnica. Funciona como um gerador de sites estáticos (SSG), convertendo arquivos Markdown/MDX e componentes React em páginas HTML, CSS e JavaScript. Oferece suporte a versionamento de documentação, internacionalização (i18n), temas personalizáveis, plugins, busca e integração com CI/CD. O uso de MDX permite incorporar componentes React interativos diretamente na documentação. É amplamente utilizado para documentar projetos de software, bibliotecas, frameworks, APIs e portais de desenvolvedores, podendo ser hospedado em plataformas como GitHub Pages, Netlify e Vercel.

![Docusaurus combina conteúdo e componentes React na geração do site de documentação.](../View/assets/notes/Documentation/docusaurus.png)

*Docusaurus combina conteúdo e componentes React na geração do site de documentação.*

## Markdown e MDX

Markdown organiza o texto; MDX permite incorporar componentes ao conteúdo. Essa flexibilidade ajuda em exemplos interativos, mas também cria dependência do ambiente e dos componentes utilizados.

## Exemplo de organização

```text
Projeto de documentação
├── guias de instalação e uso
├── referência de API
├── explicações de arquitetura
└── versões publicadas
```

Versionar a documentação é útil quando usuários mantêm versões diferentes do software. Cada versão precisa indicar a qual comportamento se refere.

## Cuidados

Valide links, caminhos de imagens e URLs ao hospedar em uma subpasta. Evite componentes interativos que escondam informações essenciais ou prejudiquem acessibilidade. Um build concluído não comprova que todos os exemplos estejam corretos.

> **Nomenclatura:** a tecnologia se chama **Docusaurus**. O arquivo desta nota mantém seu nome original para preservar os caminhos e as conexões da vault.

## Referências

- [Site oficial](https://docusaurus.io/)

[[SSG]]

#Framework
