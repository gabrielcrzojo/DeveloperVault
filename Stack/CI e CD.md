**CI/CD** é um conjunto de práticas DevOps para **automatizar a integração, validação e entrega de software**. **CI (Continuous Integration)** automatiza processos como integração de código, build e testes. **CD (Continuous Delivery/Deployment)** automatiza a preparação e/ou implantação da aplicação em ambientes de entrega. O objetivo é reduzir erros manuais e tornar as entregas mais rápidas, frequentes e confiáveis. Atua na camada de **DevOps e automação de software**.

![Cada etapa transforma ou verifica a alteração antes e depois da publicação.](../View/assets/notes/Concepts/cicd.png)

*Cada etapa transforma ou verifica a alteração antes e depois da publicação.*

## Três termos próximos

| Termo | Significado |
| --- | --- |
| Continuous Integration | Integrar e verificar alterações com frequência |
| Continuous Delivery | Manter uma versão pronta para publicação, com decisão de liberar |
| Continuous Deployment | Publicar automaticamente alterações aprovadas pelo fluxo |

## Exemplo de pipeline

```text
Alteração → instalar dependências → verificar → testar → build → publicar
```

Uma falha em uma etapa obrigatória deve impedir que o mesmo artefato avance sem a correção ou decisão prevista pelo processo.

## Cuidados

Preserve lockfiles, use configurações reproduzíveis e separe credenciais por ambiente. Evite reconstruir um artefato diferente daquele que foi validado quando isso puder introduzir divergências.

> **Distinção:** testes aprovados dão evidência sobre o que foi testado; não garantem ausência de bugs. Após a publicação, confirme saúde, métricas e funcionamento das integrações.

O significado de “CD” deve ser explicitado na documentação do time, porque pode se referir a delivery ou deployment.

[[DevOps]]
