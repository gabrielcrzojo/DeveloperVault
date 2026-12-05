[Documentação oficial](https://pyautogui.readthedocs.io/en/latest/)

PyAutoGUI é uma biblioteca Python para **automação de interfaces gráficas**. Permite controlar programaticamente o mouse e o teclado, escrever textos, pressionar teclas, tirar screenshots e interagir com elementos visuais da tela. É útil para automatizar tarefas repetitivas em aplicações desktop ou sistemas que não possuem uma API disponível. Atua na camada de **Automação/RPA**, simulando a interação de um usuário com a interface.

![Uma automação com PyAutoGUI observa a interface, executa uma interação e confere o resultado.](../View/assets/notes/Specific/pyautogui.svg)

*Uma automação com PyAutoGUI observa a interface, executa uma interação e confere o resultado.*

## Exemplo de inspeção

```python
import pyautogui

pyautogui.FAILSAFE = True
pyautogui.PAUSE = 0.5
print(pyautogui.size())
print(pyautogui.position())
```

O exemplo consulta o tamanho da tela e a posição do cursor, sem clicar nem digitar. Execute em uma sessão gráfica compatível com as permissões necessárias.

## Cuidados antes de automatizar ações

- Confirme qual janela está em foco.
- Prefira localizar elementos de forma verificável a assumir coordenadas fixas.
- Considere escala de tela, resolução e múltiplos monitores.
- Teste primeiro com um fluxo curto e dados descartáveis.

> **Interrupção:** mantenha o mecanismo de fail-safe disponível e conheça seu comportamento no ambiente. A automação pode digitar no lugar errado se outra janela ganhar foco.

Algumas plataformas gráficas restringem captura de tela ou controle de entrada. Essas capacidades precisam ser verificadas no dispositivo, não presumidas a partir do código.

[[Automation]]

#Library
