![Logo de React|24x24](../View/assets/icons/react.svg) [Site oficial](https://react.dev/)

React é uma biblioteca JavaScript de código aberto focada na construção de interfaces de usuário reativas e componentizadas para a web. Desenvolvida pelo Meta, ela calcula a interface a partir dos dados e aplica ao DOM as alterações necessárias. Sua arquitetura baseada em componentes reutilizáveis facilita a criação de aplicações web dinâmicas, escaláveis e de alta performance.

![Eventos podem atualizar o estado; o React calcula a interface e confirma alterações no DOM.](../View/assets/notes/Frontend/react.png)

*Eventos podem atualizar o estado; o React calcula a interface e confirma alterações no DOM.*

## Componentes, props e estado

**Componentes** descrevem partes da interface. **Props** transportam dados recebidos e **estado** guarda informações que mudam ao longo da interação. A renderização calcula o que deve aparecer; o commit aplica as mudanças necessárias ao DOM.

## Exemplo: contador

```jsx
import { useState } from 'react';

export default function Contador() {
  const [total, setTotal] = useState(0);
  return (
    <button onClick={() => setTotal(atual => atual + 1)}>
      Cliques: {total}
    </button>
  );
}
```

A atualização funcional utiliza o estado anterior para calcular o próximo valor.

## Cuidados

- Trate props e estado como imutáveis.
- Use chaves estáveis ao renderizar listas.
- Mantenha a renderização livre de efeitos colaterais.
- Use efeitos para sincronizar sistemas externos, não para calcular algo que pode ser derivado durante a renderização.

> **Precisão:** renderizar um componente não significa necessariamente alterar o DOM. Performance depende também do desenho dos componentes e do trabalho executado por eles.

## Referências

- [Renderização e commit na documentação do React](https://react.dev/learn/render-and-commit)

[[TypeScript]]

#Library
