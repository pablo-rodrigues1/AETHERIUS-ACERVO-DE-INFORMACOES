# 16 · Limites de confiança em um servidor de roleplay

[Português](README.pt-BR.md) · [English](README.md)

Este é um projeto defensivo para um modo de jogo independente. Comece com uma ação privilegiada, como renomear uma sala comunitária. Identifique responsável, sala, alteração permitida e registro durável antes de integrar a interface. A interface solicita a mudança. O servidor decide se pode persistir a operação.

## Acompanhe um comando do início ao fim

| Limite | Controle necessário | Resultado esperado na falha |
|---|---|---|
| Transporte → decodificador | Limite bytes antes da análise e defina teto da fila por sessão e global. | Recuse excedentes com motivo estável. |
| Decodificador → comando | Aceite versão conhecida, campos exatos e valores limitados. | Rejeite campos desconhecidos sem persistir a entrada. |
| Sessão → ator | Resolva identidade ativa e geração da conexão no servidor. | Descarte eventos atrasados de sessão expirada. |
| Ator → sala | Exija permissão explícita para aquela sala no mundo atual. Reverifique antes de confirmar se o estado puder mudar. | Negue por padrão, inclusive após revogação de função. |
| Comando → banco | Use parâmetros vinculados, chave com escopo definido pelo servidor e transação. | Devolva o recibo original para repetição legítima. |
| Banco → clientes | Publique projeções confirmadas somente aos autorizados. | Recarregue após atualização perdida. |

## Exercício de autorização local

Cole este JavaScript isolado no console interativo do Node.js. `grants` representa permissões confiáveis por sessão. Um adaptador real também deve validar a mensagem e verificar se a sala existe no mundo correto. O exemplo independe de APIs específicas do SkyMP.

```js
const mayRename = (session, room) =>
  session?.active === true &&
  typeof room === "string" && /^[a-z0-9_-]{1,32}$/.test(room) &&
  session.grants instanceof Set && session.grants.has(`room:${room}:rename`);
const actor = { active: true, grants: new Set(["room:garden:rename"]) };
console.log(mayRename(actor, "garden"), mayRename(actor, "hall"));
actor.grants.clear();
console.log(mayRename(actor, "garden"), mayRename(null, "garden"));
```

Espere `true false` e depois `false false`. Teste essa transição com um menu já aberto. A autorização precisa mudar assim que a função for revogada. Separe IDs de pedido e identidade. O [exemplo SQLite](../examples/storage/README.pt-BR.md) pressupõe que o chamador já conferiu as permissões.

## Operação e resposta

- Execute o serviço com identidade dedicada do sistema operacional e permissão de escrita apenas em dados, registros e temporários. Restrinja o acesso administrativo separadamente do acesso ao jogo. Guarde credenciais em um gerenciador de segredos. Use credenciais separadas e dados sintéticos em homologação.
- Registre horário UTC, identificador opaco de correlação, ação, código de motivo, versão e resultado. Evite conversas, tokens, IDs brutos de sessão e comandos completos. Restrinja o acesso e defina retenção. Conte negativas separadamente das falhas internas. Uma repetição de rede isolada nunca deve punir o jogador.
- Diante de suspeita de exposição, restrinja a capacidade afetada, preserve evidências com acesso controlado, revogue ou troque credenciais atingidas e confirme que o acesso antigo cessou. Revise os registros relacionados e retome gradualmente. Remover um valor do último commit não o revoga.
- Avalie contribuições recebidas com acesso de leitura e sem credenciais de implantação. Revise mudanças em fluxos de automação, scripts e arquivos de dependências travadas. Fixe ações de terceiros pelo identificador completo do commit e atualize após revisão.

[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · [Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) · [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) · [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
