**JWE (JSON Web Encryption)** é um padrão de criptografia definido pela RFC 7516, pertencente ao ecossistema JOSE, utilizado para garantir a confidencialidade de informações transmitidas entre sistemas. Permite criptografar conteúdos JSON e outros tipos de payload, utilizando algoritmos de criptografia e gerenciamento de chaves. Um JWE compacto possui cinco componentes: Protected Header, Encrypted Key, Initialization Vector, Ciphertext e Authentication Tag. Pode ser utilizado para proteger tokens JWT, dados sensíveis e informações compartilhadas entre APIs e serviços. Diferentemente do JWS, que protege a integridade e autenticidade dos dados, o JWE tem como principal finalidade impedir o acesso não autorizado ao conteúdo.

![JWE protege a confidencialidade do conteúdo; o destinatário precisa da chave adequada para decifrá-lo.](../View/assets/notes/Specific/jwe.svg)

*JWE protege a confidencialidade do conteúdo; o destinatário precisa da chave adequada para decifrá-lo.*

## Estrutura compacta

```text
cabeçalho.chave_criptografada.iv.texto_cifrado.tag
```

A serialização compacta possui cinco partes. O cabeçalho descreve parâmetros como o algoritmo de gerenciamento da chave (`alg`) e o algoritmo de criptografia do conteúdo (`enc`).

## Quando faz sentido

JWE é útil quando o destinatário precisa receber um conteúdo protegido contra leitura por intermediários. A gestão das chaves, sua rotação e a política de algoritmos fazem parte do desenho da solução.

## Distinções importantes

- Criptografia autenticada protege confidencialidade e integridade do conteúdo.
- Isso não equivale automaticamente a identificar um emissor confiável; a conclusão depende de quem pode produzir o token.
- Um token pode combinar assinatura e criptografia em uma estrutura aninhada.

> **Cuidado:** JWE não substitui HTTPS nem regras de autorização. Evite implementar primitivas criptográficas manualmente; use bibliotecas compatíveis com os formatos e algoritmos exigidos.

## Referências

- [JWE — RFC 7516](https://www.rfc-editor.org/rfc/rfc7516)

[[JWT]]
