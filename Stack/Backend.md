Esta nota tem como objetivo reunir e organizar conhecimentos sobre o desenvolvimento da camada de servidor das aplicações. Seu intuito é orientar o estudo de regras de negócio, APIs, autenticação, integração entre serviços e acesso a dados, além de registrar práticas que contribuam para a construção e manutenção de sistemas seguros, organizados e confiáveis.

![O servidor recebe a requisição, aplica regras e coordena o acesso aos dados.](../View/assets/notes/Backend/api-rest.png)

*O servidor recebe a requisição, aplica regras e coordena o acesso aos dados.*

## Caminho de uma requisição

1. A rota identifica a operação solicitada.
2. A aplicação valida os dados e identifica o usuário, quando necessário.
3. A autorização verifica se ele pode realizar aquela ação sobre aquele recurso.
4. O serviço aplica as regras de negócio e persiste as alterações.
5. A resposta informa o resultado com um status HTTP coerente.

## Exemplo: concluir uma tarefa

Em `PATCH /tarefas/42`, não basta receber `concluida: true`. O backend precisa verificar se a tarefa existe, se pertence ao usuário e se a transição é permitida. Uma falha de banco não deve produzir uma confirmação falsa.

| Responsabilidade | Exemplo |
| --- | --- |
| Transporte | Interpretar JSON e responder HTTP |
| Negócio | Impedir a conclusão de uma tarefa arquivada |
| Persistência | Atualizar o registro em uma transação |
| Operação | Registrar duração, falhas e identificador da requisição |

> **Organização:** separar essas responsabilidades facilita testar regras sem depender de um servidor HTTP real. Evite colocar toda a lógica em uma única função de rota.

[[Stack]]

#Class
