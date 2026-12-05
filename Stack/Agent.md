**AI Agent (Agente de IA)** é um sistema capaz de receber um objetivo, analisar o contexto, tomar decisões e executar ações para alcançá-lo.  
Normalmente utiliza um **LLM** como mecanismo de raciocínio e pode combinar memória, planejamento e ferramentas externas.  
As ferramentas podem incluir APIs, bancos de dados, execução de código, pesquisa na web e sistemas de arquivos.  
Um agente pode dividir uma tarefa em várias etapas, executar ações, analisar os resultados e decidir o próximo passo.  
Também pode utilizar **RAG** para buscar informações externas antes de tomar decisões ou gerar respostas.  
Diferente de um chatbot simples, um agente possui capacidade de **interagir com o ambiente e executar tarefas**, não apenas gerar texto.

![O agente alterna decisões, chamadas de ferramentas e observação dos resultados.](../View/assets/notes/AI/agente.png)

*O agente alterna decisões, chamadas de ferramentas e observação dos resultados.*

## Componentes do ciclo

Um agente precisa de objetivo, estado, ferramentas disponíveis e critérios de parada. O modelo pode propor ações; a aplicação executa apenas as chamadas permitidas e devolve os resultados para a próxima etapa.

## Exemplo: organizar tarefas

O agente lê uma solicitação, consulta tarefas existentes, propõe categorias e prepara alterações. Antes de executá-las, a aplicação verifica o formato dos argumentos e a autorização para modificar os registros.

| Controle | Por que existe |
| --- | --- |
| Limite de etapas | Evitar ciclos sem progresso |
| Timeout e orçamento | Conter duração e consumo |
| Registro de ações | Permitir auditoria e diagnóstico |
| Confirmação em ações relevantes | Alinhar efeitos externos à intenção do usuário |

> **Ponto importante:** respostas de ferramentas e documentos podem conter texto malicioso ou incorreto. Trate esse conteúdo como evidência a avaliar, sem conceder novas permissões ao agente.

Avalie sucesso da tarefa e efeitos colaterais, não apenas a qualidade da resposta final.

[[LLM]]
