![Logo de CSS|24x24](../View/assets/icons/css3.svg) [Documentação MDN](https://developer.mozilla.org/en-US/docs/Web/CSS)

CSS (Cascading Style Sheets) é uma linguagem de estilo usada para definir a apresentação visual e o layout de documentos HTML. Ela controla elementos como cores, fontes, espaçamentos e responsividade para diferentes tamanhos de tela. Em conjunto com o HTML, transforma a estrutura bruta da página em uma interface atraente e agradável para o usuário.

![Um seletor CSS associa declarações de estilo aos elementos da página.](../View/assets/notes/Specific/css.svg)

*Um seletor CSS associa declarações de estilo aos elementos da página.*

## Conceitos essenciais

| Conceito | Papel |
| --- | --- |
| Cascata | Decide quais declarações prevalecem |
| Especificidade | Compara a força de seletores dentro da cascata |
| Box model | Conteúdo, padding, borda e margem |
| Flexbox | Distribuição em uma dimensão |
| Grid | Organização em linhas e colunas |

## Exemplo: cartões responsivos

```css
* { box-sizing: border-box; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}

.card {
  padding: 1.5rem;
  border: 1px solid #64748b;
  border-radius: 0.75rem;
}
```

O grid adapta o número de colunas ao espaço disponível. A largura mínima limitada a `100%` ajuda a evitar que o cartão ultrapasse telas estreitas.

## Cuidados

Crie uma escala consistente de espaçamento e tipografia. Teste textos longos, zoom e estados de foco. Antes de adicionar `!important`, investigue a origem da regra que venceu; acumular exceções torna a manutenção difícil.

[[Frontend]]

#Leanguage
