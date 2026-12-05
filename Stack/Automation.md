**Automation (Automação)** é o uso de software, scripts ou ferramentas para executar tarefas automaticamente, reduzindo a necessidade de intervenção manual.  
É utilizada principalmente para eliminar tarefas repetitivas, reduzir erros e tornar processos mais rápidos e consistentes.  
Pode automatizar desde tarefas simples, como manipulação de arquivos, até processos complexos, como testes, builds e deploys.

![Scripts podem coordenar interface e clipboard quando o fluxo depende de aplicações desktop.](../View/assets/notes/Python/automation.png)

*Scripts podem coordenar interface e clipboard quando o fluxo depende de aplicações desktop.*

## Desenhar uma automação confiável

Defina entrada, resultado esperado e condições de falha. Separe o processamento dos dados da interação com sistemas externos. Se existir uma API adequada, ela costuma oferecer um contrato mais estável que coordenadas na tela.

## Exemplo: organizar relatórios

O script identifica arquivos, valida seus nomes, transforma os dados e salva um resultado. Em seguida, registra o que foi processado. Uma segunda execução deve reconhecer itens já concluídos e evitar duplicações.

| Necessidade | Estratégia |
| --- | --- |
| Repetição segura | Idempotência e identificação de itens |
| Diagnóstico | Logs por etapa |
| Falhas temporárias | Tentativas limitadas e intervalos |
| Operações relevantes | Prévia ou confirmação conforme o fluxo |

> **Cuidado:** um atraso fixo não comprova que uma tela carregou. Quando possível, espere por uma condição observável e estabeleça um timeout com mensagem útil.

[[Python]]

#Class
