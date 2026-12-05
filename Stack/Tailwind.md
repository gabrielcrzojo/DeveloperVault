![Logo de Tailwind CSS|24x24](../View/assets/icons/tailwindcss.svg) [Site oficial](https://tailwindcss.com/)

Tailwind CSS é um framework CSS baseado em _utility classes_, permitindo construir interfaces diretamente no HTML/JSX através da combinação de classes pequenas e reutilizáveis. Facilita a criação de layouts, tipografia, cores, espaçamentos, responsividade, estados e temas. Seu objetivo é acelerar o desenvolvimento e manter a estilização consistente, gerando apenas o CSS necessário para as classes utilizadas. É utilizado na camada de **Frontend**, junto de tecnologias como React e JavaScript.

![Classes presentes no código são usadas para produzir os estilos da interface.](../View/assets/notes/Frontend/tailwind.png)

*Classes presentes no código são usadas para produzir os estilos da interface.*

## Como pensar em utilitários

Cada classe representa uma decisão pequena: espaçamento, cor, tamanho, layout ou estado. A composição cria o componente, enquanto a escala do tema mantém consistência entre telas.

## Exemplo: botão com estados

```html
<button class="rounded-lg bg-blue-700 px-4 py-2 text-white
               hover:bg-blue-800 focus-visible:outline
               focus-visible:outline-2 focus-visible:outline-offset-2">
  Salvar tarefa
</button>
```

O texto comunica a ação e os estados visuais ajudam no uso com mouse e teclado. O contraste deve ser conferido no contexto real da página.

## Organização

Quando um padrão se repete, extraia um componente da aplicação. Isso permite reutilizar comportamento, semântica e estilo juntos, em vez de copiar sequências de classes indefinidamente.

> **Armadilha comum:** construir nomes de classe a partir de fragmentos pode impedir sua detecção pelo build. Prefira mapas com nomes completos, como `sucesso: 'bg-green-700'`, conforme as regras da versão adotada.

O framework não substitui conhecimento de CSS: cascata, layout, responsividade e acessibilidade continuam necessários.

## Referências

- [Detecção de classes no Tailwind](https://tailwindcss.com/docs/detecting-classes-in-source-files)

[[CSS]]

#Framework
