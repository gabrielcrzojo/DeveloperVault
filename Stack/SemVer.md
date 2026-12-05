**Semantic Versioning (SemVer)** é um padrão para versionar softwares e bibliotecas usando **MAJOR.MINOR.PATCH**. **MAJOR** indica mudanças incompatíveis, **MINOR** adiciona funcionalidades compatíveis e **PATCH** corrige problemas sem quebrar a compatibilidade. O objetivo é comunicar claramente o impacto das alterações e facilitar o gerenciamento de dependências. É amplamente utilizado em **bibliotecas, pacotes, APIs e aplicações**, especialmente no ecossistema JavaScript/TypeScript.

![Cada parte da versão comunica um tipo de mudança no contrato público.](../View/assets/notes/Custom/semver.svg)

*Cada parte da versão comunica um tipo de mudança no contrato público.*

## Exemplo de evolução

| Mudança a partir de 1.4.2 | Próxima versão ilustrativa |
| --- | --- |
| Corrigir um bug mantendo compatibilidade | 1.4.3 |
| Adicionar funcionalidade compatível | 1.5.0 |
| Remover uma função pública usada por clientes | 2.0.0 |

A decisão depende do contrato público, não da quantidade de linhas alteradas. Uma alteração pequena pode quebrar todos os consumidores.

## Pré-lançamentos e desenvolvimento inicial

Versões como `2.0.0-beta.1` indicam pré-lançamento. A série `0.y.z` representa desenvolvimento inicial e não oferece as mesmas expectativas de estabilidade de uma API pública consolidada.

## Cuidados

Documente o que constitui a API pública e acompanhe mudanças com notas de versão. Não altere silenciosamente o conteúdo de uma versão já publicada. Restrições de dependência também precisam ser entendidas pelo consumidor.

> **Para lembrar:** SemVer comunica intenção de compatibilidade; testes e revisão continuam necessários para verificar se a promessa foi cumprida.

## Referências

- [Especificação SemVer 2.0.0](https://semver.org/lang/pt-BR/)

[[Concepts]]
