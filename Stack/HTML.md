![Logo de HTML|24x24](../View/assets/icons/html5.svg) [Documentação MDN](https://developer.mozilla.org/en-US/docs/Web/HTML)

HTML (HyperText Markup Language) é a linguagem de marcação padrão utilizada para estruturar e organizar conteúdos na web. Ela utiliza elementos e tags para definir componentes essenciais de uma página, como títulos, parágrafos, imagens e links. Em conjunto com CSS e JavaScript, forma o pilar fundamental para o desenvolvimento e exibição de sites em qualquer navegador.

![Elementos HTML identificam o cabeçalho, a navegação, o conteúdo principal e o rodapé.](../View/assets/notes/Specific/html.svg)

*Elementos HTML identificam o cabeçalho, a navegação, o conteúdo principal e o rodapé.*

## Estrutura e significado

HTML descreve o papel do conteúdo. Use `header`, `nav`, `main` e `footer` para regiões; títulos para hierarquia; links para navegação e botões para ações. Elementos nativos oferecem comportamentos úteis ao teclado e às tecnologias assistivas.

## Exemplo: formulário acessível

```html
<form>
  <label for="titulo">Título da tarefa</label>
  <input id="titulo" name="titulo" required maxlength="120">
  <button type="submit">Criar tarefa</button>
</form>
```

O `label` identifica o campo, `name` define o nome usado no envio e `required` participa da validação nativa. O servidor ainda deve validar os dados recebidos.

## Cuidados frequentes

- Mantenha uma hierarquia de títulos que faça sentido durante a leitura.
- Dê texto alternativo útil às imagens informativas; imagens decorativas podem usar `alt=""`.
- Evite transformar uma `div` em botão se um `button` resolve a interação.
- Defina o idioma do documento e a configuração de viewport na página completa.

> **Experimento:** percorra a página usando apenas Tab, Shift+Tab e Enter. A ordem e o foco devem permitir entender e operar a interface.

## Referências

- [Rótulos de formulários — W3C WAI](https://www.w3.org/WAI/tutorials/forms/labels/)

[[Frontend]]

#Leanguage
