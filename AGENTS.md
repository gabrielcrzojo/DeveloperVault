# Padrão de construção das notas

Estas instruções orientam a criação e a manutenção de notas do DeveloperVault. Este arquivo fica na raiz, fora de `Stack/`, para não virar uma nota ou um nó do mapa.

## Estrutura e preservação do mapa

- As notas de estudo ficam em `Stack/`, em arquivos Markdown. O nome do arquivo identifica a nota e fornece o título exibido no site.
- Ao complementar uma nota, mantenha seu nome, caminho, categoria e conexões existentes. Não mova, renomeie ou reorganize notas sem solicitação explícita.
- Não altere o algoritmo de layout, posições ou configurações do mapa para uma mudança de conteúdo.
- Ao criar uma nota, use um nome claro e acrescente somente conexões relevantes com notas existentes. A inclusão de novos nós pode afetar o layout calculado; não ajuste as notas antigas para compensar.
- Documentação do projeto e instruções para agentes ficam fora de `Stack/`.
- Edite os arquivos de origem. `View/dist/` é gerado pelo build e não deve receber alterações manuais permanentes.

## Organização do conteúdo

Escreva em português brasileiro, com explicações claras, tecnicamente corretas e úteis para consulta. Use esta sequência, adaptando as seções ao assunto:

1. **Link principal e logo**, quando houver uma tecnologia ou documentação de referência.
2. **Introdução:** o que é, qual problema resolve e em que contexto é utilizado.
3. **Imagem explicativa**, seguida de uma legenda em itálico.
4. **Conceitos ou funcionamento:** responsabilidades, componentes ou etapas importantes.
5. **Exemplo prático:** código, cenário, tabela ou fluxo específico do tema.
6. **Cuidados e limitações:** erros frequentes, condições e distinções necessárias.
7. **Referências complementares**, quando úteis.
8. **Conexões internas e categoria**, ao final da nota.

O conteúdo deve ser completo sem repetir definições ou acrescentar texto apenas para aumentar a nota. Conceitos abstratos podem usar cenários e tabelas em vez de código. Notas de área podem organizar responsabilidades e caminhos de estudo.

- Use `##` nas seções e `###` em subseções quando necessário. Não repita o título do arquivo em um `# Título` no corpo: o leitor web já o apresenta.
- Explique o que o exemplo demonstra e, quando pertinente, seu resultado esperado e suas limitações.
- Identifique a linguagem dos blocos de código, como `js`, `jsx`, `python`, `sql`, `sh`, `html` ou `css`.
- Use tabelas para comparações e relações; listas para itens paralelos ou etapas.
- Callouts em blockquote podem esclarecer precisão técnica ou um cuidado concreto, com moderação.
- Não inclua perguntas de revisão, questionários, roteiros de revisão ou seções de autoavaliação. Prefira explicar diretamente a informação relevante.
- Não invente recursos, URLs, resultados ou garantias. Confira informações específicas de versão e comportamento na documentação oficial quando necessário.

## Links externos

Use links Markdown nomeados: `[Rótulo](https://destino)`. Evite URLs soltas, rótulos genéricos como “clique aqui” e links duplicados na mesma nota.

O link principal não deve repetir o nome da tecnologia que já aparece no título. Utilize:

- `[Documentação oficial](URL)` para a documentação mantida pelo projeto.
- `[Site oficial](URL)` para a página principal do projeto.
- `[Documentação MDN](URL)` para as referências de HTML, CSS e JavaScript na MDN.

Nas referências complementares, use rótulos curtos que descrevam o conteúdo específico, como “Renderização e commit” ou “Guia de migração”. Identifique uma fonte externa quando isso ajudar a entender o destino. Preserve termos técnicos necessários para distinguir referências.

Agrupe referências complementares em `## Referências`, com uma lista de links. Não repita ali o link principal sem necessidade. Links externos não substituem as conexões internas entre notas.

## Logos pequenas

Quando a tecnologia tiver uma logo reconhecida, coloque-a na primeira linha, ao lado do link principal:

```md
![Logo de React|24x24](../View/assets/icons/react.svg) [Site oficial](https://react.dev/)
```

- Use **24 × 24 px**, com a sintaxe de dimensões do Obsidian no texto alternativo: `|24x24`. O leitor web também interpreta essa sintaxe.
- Armazene logos localmente em `View/assets/icons/`, preferencialmente em SVG, reutilizando arquivos existentes.
- Mantenha a proporção e as cores da marca. O padrão atual usa uma base clara de 32 × 32 com a arte centralizada, legível em temas claros e escuros, exibida a 24 × 24 na nota.
- Use texto alternativo como `Logo de Python`. Não aumente a logo para substituir o diagrama explicativo.
- Ao adicionar uma logo de terceiros, registre origem e licença nos arquivos de atribuição existentes, incluindo `sources.json` e `NOTICE.txt`, conforme aplicável. Preserve os avisos de licença.
- Se não houver uma logo adequada, use somente o link. Não invente uma marca para conceitos abstratos.

## Imagens e diagramas

A imagem deve exemplificar o assunto da própria nota. Seu título, destaques, setas, termos e exemplo precisam corresponder ao que a nota explica.

- Não reutilize uma imagem apenas por pertencer à mesma área. JavaScript deve ilustrar JavaScript; CSS deve explicar CSS; Pydantic deve mostrar validação de dados. Um diagrama de outra tecnologia pode aparecer como comparação explícita, quando essa comparação for o assunto da seção.
- Confira o conteúdo real da imagem, não apenas o nome do arquivo ou a legenda. Não tente corrigir uma imagem desconexa somente mudando o texto alternativo.
- Prefira um diagrama específico quando uma visão genérica esconder o conceito principal ou destacar outra tecnologia.
- Reutilize imagens existentes apenas se continuarem corretas e diretamente pertinentes. Preserve as que já explicam bem o tema.
- Guarde diagramas novos específicos em `View/assets/notes/Specific/`, com nomes descritivos em minúsculas e hífens. Os demais diretórios de imagens existentes podem continuar sendo usados para recursos pertinentes.
- Prefira SVG para diagramas de conceitos, fluxos e código: o texto deve permanecer nítido ao ampliar. Use PNG para imagens rasterizadas quando fizer sentido.
- Os SVGs devem ser autocontidos, sem scripts, recursos remotos ou conteúdo ativo. Inclua `viewBox`, `<title>` e `<desc>` descritivos.
- O padrão dos diagramas específicos usa fundo escuro `#101827`, cartões `#1e293b`, texto claro e destaque ciano `#22d3ee` sobre `#164e63`. Use fontes sem serifa e monoespaçadas para código, com fallback local.
- O formato atual mais comum é 1000 × 590, com título, uma explicação curta, blocos conceituais e um exemplo. Adapte a composição ao assunto; não force todo conceito a caber em três etapas.
- Use setas somente para indicar relações ou direção reais. Categorias e responsabilidades independentes podem ser apresentadas sem setas.
- Destaque o elemento relevante ao tema. Evite apresentar uma sequência simplificada como uma arquitetura completa ou uma ordem obrigatória de execução.
- Verifique contraste, tamanho dos textos, quebras de linha e limites dos cartões. Nenhum texto pode ficar cortado ou sobreposto.
- A imagem informativa deve ter texto alternativo que explique o que demonstra e uma legenda em itálico com a mesma descrição:

```md
![Um evento de clique executa uma função JavaScript, que atualiza o valor exibido na página.](../View/assets/notes/Specific/javascript.svg)

*Um evento de clique executa uma função JavaScript, que atualiza o valor exibido na página.*
```

Os caminhos acima são relativos às notas diretamente em `Stack/`. Caso exista uma nota em subdiretório, ajuste o caminho relativo e confira a renderização no Obsidian e no site. Não use caminhos absolutos do dispositivo dentro das notas.

## Conexões e categorias

Use wikilinks do Obsidian para relacionar notas existentes, preferencialmente no final do conteúdo:

```md
[[Frontend]]

#Leanguage
```

Esses links criam conexões no mapa. Confirme que o destino existe e use seu nome exato. Evite acrescentar conexões só porque uma tecnologia foi citada em um exemplo.

As categorias reconhecidas pelo leitor são:

| Tag | Uso |
| --- | --- |
| `#Main` | Ponto de partida |
| `#Class` | Áreas de estudo |
| `#Leanguage` | Linguagens |
| `#Library` | Bibliotecas |
| `#Framework` | Frameworks |
| `#Note` | Outras notas; também é a categoria padrão quando não há tag reconhecida |

Preserve a grafia existente de `#Leanguage`, pois ela faz parte da configuração atual. Não corrija tags ou reclassifique notas durante uma edição de conteúdo. Para uma nota nova, escolha somente a categoria adequada; não crie categorias sem uma mudança solicitada no sistema.

## Modelo de nota

O modelo abaixo é um guia de composição. Substitua os placeholders por conteúdo e arquivos reais e omita partes que não se aplicam.

````md
![Logo de Tecnologia|24x24](../View/assets/icons/tecnologia.svg) [Documentação oficial](https://destino-oficial)

Introdução explicando o que é a tecnologia, sua finalidade e o contexto de uso.

![Descrição do comportamento que o diagrama demonstra.](../View/assets/notes/Specific/tecnologia.svg)

*Descrição do comportamento que o diagrama demonstra.*

## Como funciona

Explicação dos conceitos e responsabilidades principais.

## Exemplo: uma tarefa concreta

```js
// Exemplo pequeno e coerente com a tecnologia.
```

Explicação do resultado e das condições do exemplo.

## Cuidados

Limitações e erros frequentes relevantes para o uso.

## Referências

- [Assunto da referência complementar](https://destino-complementar)

[[Nota relacionada existente]]

#CategoriaAdequada
````

## Verificação antes de concluir

- Releia a nota e confira a relação entre introdução, imagem, legenda e exemplo.
- Confirme os destinos dos links acrescentados, a existência dos arquivos de imagem e das notas relacionadas e a atribuição de novas logos.
- Execute `npm run build --prefix View` para validar a geração. Investigue avisos de referências internas ausentes.
- Se houver mudanças no renderizador ou no comportamento do site, execute também `npm test --prefix View`.
- Confira imagens e formatação na prévia local, especialmente diagramas novos. Para iniciar a prévia, use `npm run preview --prefix View`; ela atende em `http://127.0.0.1:4173`. Após editar as fontes, refaça o build e recarregue a página. `npm run dev --prefix View` oferece reconstrução automática.
- Ao alterar apenas conteúdo existente, confirme que nomes, caminhos, categorias e conexões do mapa foram preservados.
