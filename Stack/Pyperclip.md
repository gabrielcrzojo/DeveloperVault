[Documentação oficial](https://pyperclip.readthedocs.io/en/latest/)

**Pyperclip** é uma biblioteca Python usada para acessar e manipular a **área de transferência (clipboard)** do sistema.  
Permite copiar textos para o clipboard usando `pyperclip.copy()` e obter textos usando `pyperclip.paste()`.  
É útil em scripts de automação que precisam transferir informações entre o Python e outros programas.  
Pode ser combinado com **PyAutoGUI** para criar automações que copiam, colam e interagem com interfaces gráficas.  
Seu objetivo principal é facilitar o controle de texto no clipboard sem precisar lidar diretamente com as APIs específicas de cada sistema operacional.

![Pyperclip copia texto para o clipboard e lê seu conteúdo; paste() não realiza uma colagem na interface.](../View/assets/notes/Specific/pyperclip.svg)

*Pyperclip copia texto para o clipboard e lê seu conteúdo; paste() não realiza uma colagem na interface.*

## Exemplo mínimo

```python
import pyperclip

pyperclip.copy('Texto de demonstração')
texto = pyperclip.paste()
print(texto)
```

O exemplo substitui o conteúdo atual da área de transferência. Use um texto de teste e considere preservar o conteúdo anterior quando isso fizer parte da experiência desejada.

## Quando ajuda

Copiar um texto para depois colar pode ser mais conveniente que simular cada tecla, especialmente para caracteres que dependem do layout do teclado. A colagem em outra aplicação continua exigindo foco correto e uma forma de disparar o comando.

## Limites

A biblioteca trata texto, não uma interface universal para imagens e todos os formatos do clipboard. O funcionamento depende dos mecanismos disponíveis no sistema operacional e na sessão gráfica.

> **Cuidado:** o clipboard é um recurso compartilhado. Outro aplicativo ou o próprio usuário pode alterá-lo durante a execução; evite utilizá-lo como armazenamento durável.

[[Automation]]

#Library
