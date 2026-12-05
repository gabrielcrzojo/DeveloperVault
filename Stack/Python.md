![Logo de Python|24x24](../View/assets/icons/python.svg) [Documentação oficial](https://www.python.org/doc/)

Python é uma linguagem de programação de alto nível, interpretada e com sintaxe extremamente simples e legível, focada em produtividade. Ela é amplamente versátil, sendo a principal escolha para desenvolvimento web, automação de tarefas, análise de dados e Inteligência Artificial. Por contar com uma vasta comunidade e um ecossistema rico em bibliotecas, permite construir soluções complexas com poucas linhas de código.

![Uma compreensão de lista em Python filtra tarefas pendentes e extrai seus títulos.](../View/assets/notes/Specific/python.svg)

*Uma compreensão de lista em Python filtra tarefas pendentes e extrai seus títulos.*

## Exemplo: filtrar tarefas

```python
tarefas = [
    {'titulo': 'Estudar SQL', 'concluida': False},
    {'titulo': 'Revisar HTML', 'concluida': True},
]
pendentes = [t['titulo'] for t in tarefas if not t['concluida']]
print(pendentes)
```

A compreensão de lista combina iteração, filtro e transformação. Para fluxos maiores, prefira funções com nomes que expressem a intenção.

## Ambiente de projeto

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip --version
```

O exemplo de ativação é para shells como Bash. Ambientes virtuais isolam dependências entre projetos; registre as versões de forma reproduzível.

## Pontos de estudo

Entenda mutabilidade, exceções, módulos, iteradores e context managers. Type hints documentam contratos e apoiam verificadores estáticos, mas não impõem todos os tipos durante a execução.

> **Experimento:** transforme o exemplo em uma função e teste listas vazias, tarefas concluídas e entradas sem campos obrigatórios.

[[Backend]]

#Leanguage
