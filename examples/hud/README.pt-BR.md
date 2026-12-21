# Ridgeline • exercício local de HUD

[English](README.md) · [API da ponte](../../packages/skymp-ui-bridge/README.pt-BR.md) · [Guia para Skyrim Platform](../../14-ui-development/README.pt-BR.md)

Na raiz do repositório, com Node.js 22.14+, execute os comandos abaixo.

```sh
node --test examples/hud/hud.test.js
node examples/hud/serve.mjs
```

Abra `http://127.0.0.1:7865/examples/hud/` em um navegador atual. Mantenha a barra final. Pare com Ctrl+C. O servidor local disponibiliza apenas os três arquivos do exercício e o módulo da ponte. Todos os recursos são locais. Abrir o HTML diretamente pode bloquear a importação de módulos.

1. Comece no Acampamento com sequência 1.
2. Selecione **Repetir** e **Dado inválido**. Duas atualizações são descartadas. A localização e a sequência permanecem iguais.
3. Use **Próxima parada** quatro vezes. A sequência chega a 5 e o botão é desabilitado.
4. Troque de idioma e reinicie. O cursor retorna a 1 e o contador de descartes zera.

A rota é fictícia e original. O arquivo `app.js` dispara CustomEvents locais. O teste usa uma simulação mínima do DOM para exercitar controles e entrega. Layout, captura de teclado e comunicação com o jogo precisam de testes próprios.
