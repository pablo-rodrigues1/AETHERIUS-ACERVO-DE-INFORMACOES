# Salão comunitário dos cartógrafos

[English](README.md) · [Guia de integração](../../12-gameplay-engineering/commons.pt-BR.md) · [Código](hall.js)

Uma associação de cartógrafos compartilha um depósito. Uma associada usa uma chave temporária. Dois dirigentes confirmam um repasse. Quando um novo líder assume a guarda do salão, a chave deixa de funcionar mesmo antes do vencimento. Execute na raiz do repositório com Node.js 22.14+.

```sh
node examples/commons/demo.js
node --test examples/commons/hall.test.js
```

```json
{"leader":"rui","owner":"rui","remaining":76,"storage":[true,false],"restoredRevision":7}
```

## Acompanhe o resultado

| Revisão do salão | Evento | Resultado |
|---|---|---|
| 0–3 | Elin registra Rui e Vera e nomeia Rui administrador. | Dois dirigentes e uma associada. |
| 4 | Elin libera o depósito para Vera. | Vera pode usar o depósito até o instante 500, salvo mudança de titular. |
| 5–6 | Rui propõe 14 unidades para Vera. Elin aprova. | Restam 76 unidades e há um repasse registrado. |
| 7 | Elin transfere a liderança para Rui no instante 8. | Rui assume a guarda do salão. Todas as chaves são revogadas imediatamente. |

A [demonstração](demo.js) confere a igualdade após reconstruir as operações aceitas com uma gravação e leitura em JSON. Os [testes de integração](hall.test.js) usam o [simulador de mensagens](../../packages/skymp-test-kit/README.pt-BR.md) para repetir uma aprovação atrasada. Se remover a transição final, Vera ainda deve poder usar o depósito no instante 9. Se trocar quem confirma o repasse por Rui, a operação deve falhar.

O laboratório funciona localmente, com um salão por objeto de estado. Identidade, tempo e comandos são fictícios. Não há porta nativa, banco ou adaptador de rede. Use o estado atual em cada decisão de acesso. Uma autorização anterior de entrada não basta para retirar um item.
