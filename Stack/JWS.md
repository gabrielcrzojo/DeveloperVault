**JWS (JSON Web Signature)** é um padrão de assinatura criptográfica definido pela RFC 7515, pertencente ao ecossistema JOSE, utilizado para garantir a integridade e verificar a autenticidade de informações. Utiliza algoritmos simétricos, como HMAC, ou assimétricos, como RSA e ECDSA, para gerar e verificar assinaturas digitais ou MACs. Na serialização compacta, possui três componentes: Header, Payload e Signature, normalmente codificados em Base64URL. É amplamente utilizado na assinatura de tokens JWT, autenticação, autorização e comunicação entre APIs e serviços. Diferentemente do JWE, que criptografa os dados para garantir confidencialidade, o JWS protege o conteúdo contra modificações não detectadas, sem ocultar suas informações.

![JWS permite verificar integridade e autenticidade do conteúdo assinado, sem necessariamente ocultar o payload.](../View/assets/notes/Specific/jws.svg)

*JWS permite verificar integridade e autenticidade do conteúdo assinado, sem necessariamente ocultar o payload.*

## Estrutura compacta

```text
cabeçalho_protegido.payload.assinatura
```

Na serialização compacta usual, os componentes são codificados em Base64url e separados por pontos. JWS pode proteger conteúdos que não são JWT; JWT é um caso de uso com claims em JSON.

## Dois tipos de proteção

| Tipo | Como funciona |
| --- | --- |
| MAC, como HMAC | Emissor e verificador compartilham um segredo |
| Assinatura assimétrica | A chave privada assina e a pública verifica |

Com um segredo compartilhado, qualquer parte que o conhece pode gerar uma proteção válida. Na abordagem assimétrica, distribuir a chave pública não concede capacidade de assinar.

> **Cuidado:** o verificador deve restringir algoritmos e chaves esperados. Não aceite as escolhas do cabeçalho como política de segurança e não use dados antes de verificar o token.

Assinar não esconde o payload. Se houver necessidade de confidencialidade, ela precisa ser atendida por um mecanismo apropriado.

## Referências

- [JWS — RFC 7515](https://www.rfc-editor.org/rfc/rfc7515)

[[JWT]]
