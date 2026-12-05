**JWT (JSON Web Token)** é um padrão utilizado principalmente para **autenticação e autorização** em aplicações web e APIs. O token transporta declarações, chamadas claims, e pode ser protegido por assinatura ou criptografia. Após o login, o cliente envia o JWT nas requisições para que o servidor valide sua identidade e permissões. Na forma compacta assinada com JWS, é composto por **Header, Payload e Signature**. Atua na camada de **segurança do Backend**, sendo comum em APIs e aplicações distribuídas.

![Claims podem ser protegidas por assinatura ou por criptografia, conforme o formato adotado.](../View/assets/notes/Backend/jwt.png)

*Claims podem ser protegidas por assinatura ou por criptografia, conforme o formato adotado.*

## Como interpretar o token

Um JWT transporta claims, isto é, declarações como sujeito (`sub`), emissor (`iss`), destinatário (`aud`) e expiração (`exp`). A representação comum assinada com JWS tem três partes; um JWT protegido como JWE usa outra estrutura.

| Operação | O que comprova |
| --- | --- |
| Decodificar | Permite ler dados codificados |
| Verificar assinatura | Detecta alterações e verifica a proteção com a chave esperada |
| Validar claims | Confere contexto e validade temporal |
| Autorizar | Decide se a ação solicitada é permitida |

## Fluxo de validação

O servidor aceita apenas algoritmos configurados, verifica a proteção criptográfica e confere as claims exigidas pela aplicação. Em seguida, aplica autorização ao recurso solicitado.

> **Atenção:** Base64url não é criptografia. Um JWT assinado normalmente pode ser lido por quem o possui. Evite dados sensíveis e não confunda assinatura válida com permissão para qualquer ação.

## Referências

- [JWT.io — decodificador de tokens](https://www.jwt.io/)
- [JWT — RFC 7519](https://www.rfc-editor.org/rfc/rfc7519)
- [Boas práticas — RFC 8725](https://www.rfc-editor.org/rfc/rfc8725)

[[JSON]]
