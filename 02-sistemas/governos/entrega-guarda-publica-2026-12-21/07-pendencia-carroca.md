---
titulo: Guarda — pendência do modelo e da física da carroça
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, carroca, modelo, fisica, skymp]
relacionados: [README.md, 03-sincronizacao-entre-jogadores.md, 04-transporte-de-tributos.md]
---


# Pendência: modelo e física da carroça

## Resumo

O modelo e a física da carroça são a única parte de desenvolvimento em aberto da Guarda. Este guia diz o que existe hoje, o que falta e o contrato que mantém o pagamento de tributos funcionando. Parte da [entrega de 21/12/2026](README.md).

## O que existe hoje

| Parte | Solução provisória |
|---|---|
| Carroça parada | Peça estática do Skyrim, `104f6f:Skyrim.esm`, criada pelo servidor |
| Carroça andando | Peças locais posicionadas pelo jogo, sem física |
| Cavalo | Visual, `68d03:Skyrim.esm`, com IA desligada |
| Baú | Visual, `9424c:Skyrim.esm` |
| Condutor | Animação `IdleCartTravelDriverEnterInstant` |
| Altura no terreno | Sonda invisível com suavização |

Isso basta para testar saque, escolta, entrega e volta.

## O que falta

- [ ] Modelo final da carroça, com licença e autoria registradas.
- [ ] Rodas que giram.
- [ ] Colisão com terreno, objetos e jogadores.
- [ ] Engate do cavalo e comportamento em ladeira e curva.
- [ ] Posição do banco e do baú medida no modelo novo.
- [ ] Gravação da posição durante a condução, para uma queda do servidor não voltar a carroça no caminho.
- [ ] Confirmação com dois jogadores.

## Contrato a manter

O servidor guarda a carroça em `mission.cart`.

| Campo | Significado | O pagamento usa? |
|---|---|---|
| `cell` | Mundo ou célula | Sim |
| `pos` | Ponto do **cavalo**, não do corpo | Sim |
| `yaw` | Direção em graus | Sim |
| `driver` | `profileId` de quem conduz, ou `null` | Sim |
| `speed` | Velocidade em unidades por segundo | Não |
| `body` | Posição e direção do corpo | Não; recoloca a carroça parada |
| `ref` | Referência dinâmica criada no servidor | Não |

O condutor envia `move` pelo evento `_aetheriusGuardaCart`:

```js
[cavaloX, cavaloY, cavaloZ, yaw, velocidade, corpoX, corpoY, corpoZ, yawCorpo]
```

Ao descer, envia `leave` com `[corpoX, corpoY, corpoZ, yawCorpo]`.

### Pontos no referencial do cavalo

| Ponto | Deslocamento `[x, y]` | Uso |
|---|---|---|
| Banco | `[0, -150]` | Sentar |
| Meio | `[0, -260]` | Distância da escolta |
| Traseira | `[0, -386]` | Baú |
| Corpo | `[0, -300]` | Origem do modelo provisório |
| Eixo traseiro | `[0, -410]` | Zona para pôr e tirar o baú |

O eixo `y` positivo aponta para a frente. Se o modelo tiver outras medidas, ajuste os valores em `src/transport.cjs` e em `config/cart-tune.json` **juntos**.

## Onde trocar

| Arquivo | O que mudar |
|---|---|
| `src/transport.cjs` | `CART_BASE`, `HITCH`, `SEAT`, `MID`, `BACK` e `REAR_AXLE` |
| `src/transport-client.js` | `FORMS`, animações e movimento |
| `config/cart-tune.json` | Banco, baú, engate, velocidade e curva |

O bloco `models` de `transport.json` é informativo. O código usa as constantes acima.

| Chave de `cart-tune.json` | Valor | Uso |
|---|---|---|
| `trailer` | `cart` | Modelo usado ao conduzir |
| `hitch` | 300 | Distância do cavalo ao corpo |
| `seat` e `chest` | `[0,106,0]` e `[0,-95,72]` | Posição do condutor e do baú |
| `walk` e `trot` | 120 e 260 | Velocidades |
| `turn` | 55 | Graus por segundo |

## Regras para a física nova

1. O servidor continua dono do estado. Uma física local só envia posição, dentro dos limites já existentes.
2. Só um jogo simula por vez: o do condutor. Os outros interpolam.
3. Nenhuma colisão pode soltar o baú, pagar ou encerrar missão sem o servidor decidir.
4. Crie a referência com `PlaceAtMe` do Papyrus e aceite só identificador a partir de `0xff000000`. Em teste anterior, `mp.place` devolveu um identificador inválido e derrubou o servidor.
5. Desligue a referência do servidor enquanto alguém conduz e ligue de novo ao parar, para não aparecerem duas carroças.
6. Um plugin novo entra no servidor e em todos os clientes, na mesma ordem.

## Aceite da carroça

- [ ] Condutor e observador veem a mesma posição, sem duplicata, em plano, ladeira e ponte.
- [ ] Reconectar e trocar de área não duplica nem some com a carroça.
- [ ] O baú aparece no lugar certo e só sai pela traseira.
- [ ] Reinício parado e em movimento recupera a carroça.
- [ ] As linhas 17 a 22 e 28 do [roteiro](06-testes-e-diagnostico.md) passam de novo.

## Material de apoio

O recorte `Carroca-Aetherius-Handoff-2026-12-19.zip`, entregue à parte pelo Melekyy, tem os trechos do protótipo, a pesquisa, as calibrações e o roteiro de validação. Este guia vale onde houver diferença.
