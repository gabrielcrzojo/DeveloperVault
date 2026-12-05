![Logo de TypeScript|24x24](../View/assets/icons/typescript.svg) [Documentação oficial](https://www.typescriptlang.org/docs/)

TypeScript é uma linguagem baseada em **JavaScript** que adiciona tipagem estática e recursos avançados para tornar o desenvolvimento mais seguro e previsível. Seus tipos permitem identificar muitos erros durante o desenvolvimento, antes da execução da aplicação. O código TypeScript é posteriormente convertido para JavaScript, mantendo compatibilidade com navegadores e runtimes como Node.js e Bun. É utilizado em **Frontend, Backend e aplicações Full-stack**, principalmente em projetos que exigem maior organização e manutenção.

![A verificação estática acontece antes da execução; o runtime recebe JavaScript.](../View/assets/notes/Frontend/typescript.png)

*A verificação estática acontece antes da execução; o runtime recebe JavaScript.*

## Exemplo: representar uma tarefa

```ts
type Tarefa = {
  id: number;
  titulo: string;
  concluida: boolean;
};

function rotulo(tarefa: Tarefa): string {
  return tarefa.concluida ? 'Concluída' : 'Pendente';
}
```

O editor pode apontar propriedades ausentes e usos incompatíveis. A inferência reduz a necessidade de escrever tipos em todos os lugares.

## Limites da tipagem

| Recurso | O que faz |
| --- | --- |
| `type` e `interface` | Descrevem formas e contratos no código |
| Union types | Representam alternativas válidas |
| `unknown` | Exige verificar um valor antes de usá-lo |
| Validação em runtime | Verifica dados recebidos durante a execução |

> **Ponto importante:** `as Tarefa` é uma afirmação ao compilador; não converte nem valida um JSON. Dados vindos de uma API precisam de validação em execução quando sua estrutura não é confiável.

Execute a checagem de tipos no fluxo de verificação do projeto. Transpilar TypeScript para JavaScript, por si só, pode não incluir essa checagem.

## Referências

- [Tipos cotidianos no TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

#Leanguage

[[JavaScript]]
