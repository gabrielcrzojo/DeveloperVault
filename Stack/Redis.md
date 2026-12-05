![Logo de Redis|24x24](../View/assets/icons/redis.svg) [Documentação oficial](https://redis.io/docs/latest/)

**Redis (Remote Dictionary Server)** é um sistema de armazenamento de dados NoSQL baseado principalmente em memória RAM, que utiliza o modelo chave-valor para oferecer acesso rápido às informações. Suporta diferentes estruturas de dados, como strings, listas, hashes, conjuntos e streams, além de recursos como expiração automática de chaves (TTL) e persistência opcional em disco. É amplamente utilizado para cache, gerenciamento de sessões, rate limiting, contadores e mensageria. Seu principal objetivo é proporcionar operações de baixa latência, reduzindo consultas repetidas e melhorando o desempenho de aplicações.

![No padrão cache-aside, a aplicação consulta o cache e recorre ao banco quando necessário.](../View/assets/notes/Tools/redis.png)

*No padrão cache-aside, a aplicação consulta o cache e recorre ao banco quando necessário.*

## Fluxo de cache-aside

1. Consultar uma chave, como `tarefa:42`.
2. Em um cache hit, aproveitar o valor armazenado.
3. Em um cache miss, buscar na fonte principal.
4. Armazenar o resultado com uma política de expiração.
5. Invalidar ou atualizar o cache quando o dado mudar.

## Exemplo de comandos

```text
SET tarefa:42 '{"titulo":"Estudar"}' EX 60
GET tarefa:42
TTL tarefa:42
```

O valor do exemplo expira após 60 segundos. O prazo adequado depende de quanto tempo a aplicação tolera servir informação desatualizada.

## Cuidados

TTL não resolve sozinho consistência nem concorrência. Muitos misses simultâneos podem sobrecarregar a origem; planeje esse cenário e o comportamento quando o Redis estiver indisponível.

> **Distinção:** um cache deve poder ser reconstruído. Se Redis for usado como armazenamento principal, persistência, recuperação e durabilidade exigem decisões explícitas.

## Referências

- [Redis na Upstash — primeiros passos](https://upstash.com/docs/redis/overall/getstarted)

[[Upstash]]
