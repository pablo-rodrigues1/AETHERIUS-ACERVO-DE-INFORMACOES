---
titulo: Cofre monetário e tributos semanais acumulativos
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Cofre monetário e tributos semanais acumulativos

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Guildas e autoridades

Somente **Magos, Alquimistas e Companions** têm este recurso. Cofre no painel, separado do baú físico do líder, do coletivo, do cofre dos Ladrões e dos bancos. Não criar tributo para Irmandade/Ladrões por herança de componente.

| Ação | Quem pode |
|---|---|
| Definir valor semanal da guilda | Líder atual daquela guilda |
| Consultar saldo/razão financeiro e dívida das nove Holds | Líder atual |
| Depositar/retirar voluntariamente no cofre pelo painel | Líder atual, com inventário/journal válidos |
| Pagar tributo na entrada | Guarda atual de uma Hold, identificado pelo sistema real de Reis/Guarda |
| Escolher outra Hold ao pagar | Ninguém; Hold deriva da função atual do guarda |
| Guardas/professores/membros comuns sacarem ou alterarem taxa | Nunca |

“Setagem da guarda” é nomeação real no painel de Reis, não roupa de guarda, facção vanilla, keyword vinda do cliente ou posição na cidade. `guardAuthority()` encontrado no privado também retorna Rei/Mão/comandante; **não autorizar qualquer resultado indiscriminadamente**. O adapter deve conferir se a identidade está na guarda autorizada do domínio público, definir os ranks de guarda elegíveis e retornar a Hold canônica. Um Rei sem set de guarda não ganha a ação por ser Rei. Essa decisão evita ampliar o pedido para todas as autoridades políticas.

## Valor e calendário

Requisito do usuário: guilda fixa valor para **cada uma das nove Holds**, igual para todas, exato, sem pagamento menor/maior; cobrança a cada sete dias, acumulativa. Ex.: Magos=5.000 significa 5.000 por Hold por ciclo, não dividir 5.000 entre as nove.

Defaults técnicos adotados, sujeitos a revisão documentada:

- Tempo real do servidor, UTC, **7 × 24 h**; não dias do Skyrim, tempo online, data do PC do jogador ou reset por reboot.
- Ativação explícita da política com `epoch`; primeira fatura vence **sete dias depois**, evitando gerar dívida retroativa desde a criação antiga do personagem/servidor.
- Períodos globais por guilda. Todas as Holds acumulam uma fatura no mesmo vencimento; cada par `(guilda, Hold)` tem seu próprio histórico de pagamento.
- Valor inteiro positivo em septins, limitado por saldo inteiro seguro; política sem valor/sem ativação não cobra. Alterar para zero/desativar por decisão futura não apaga faturas já emitidas.
- Mudança da taxa entra no **próximo período ainda não iniciado**. Faturas históricas mantêm o valor da versão com que nasceram; nunca reprecificar atraso.
- Uma liquidação por **sete dias reais por par Hold/guilda**, compartilhada entre todos os guardas daquela Hold. Trocar de jogador não burla o prazo.
- A liquidação quita **todo o saldo vencido exato**, somando faturas. Não aceitar adiantamento, parcela parcial, gorjeta ou valor digitado. Antes de confirmar, a UI mostra períodos, valores e total.

Este último ponto é a interpretação adotada para conciliar valor fixo com dívida acumulativa. Exemplo: duas semanas de 5.000 em aberto exigem exatamente **10.000**; não é pagamento livre de “mais que 5.000”, e sim duas faturas exatas de 5.000. Se o design final quiser uma fatura por clique, deverá rever o limite semanal para não tornar a dívida impagável; não implementar as duas regras contraditórias silenciosamente.

### Exemplos verificáveis

Ativação T, Magos 5.000:

| Momento | Whiterun | Winterhold |
|---|---|---|
| T + 6 dias | Nada vencido | Nada vencido |
| T + 7 dias | Deve 5.000; guarda paga 5.000 | Deve 5.000, continua aberta |
| T + 14 dias | Nova fatura 5.000 | Duas faturas, total exato 10.000 |
| Dois guardas de Whiterun confirmam no mesmo instante | Apenas um debita/credita | Não afeta a outra Hold |
| Taxa altera durante segundo período | Só período futuro assume nova taxa | Dívida antiga continua com valores antigos |

Um pagamento tardio pode cair próximo de novo vencimento. Ex.: pagou dia 13, nova fatura vence dia 14, próxima liquidação só dia 20; a tela mostra “Próximo pagamento permitido em …” e a dívida continua acumulando. O prazo nunca pertence ao guarda individual.

## Interação na porta

Guardar pontos de depósito na entrada física de cada sede, externos e acessíveis à guarda sem dar acesso interno. Magos: Colégio; Companions: Jorrvaskr; Alquimistas: Ghostshelf. Confirmar ponto exato por REFR/transform/instância no público e não presumir que qualquer porta próxima sirva. Somente pontos habilitados publicam o blip minimalista **“Pagar tributos”**.

Guarda se aproxima -> servidor resolve Hold e guilda -> mostra nome, total exato, períodos e saldo pessoal suficiente -> confirma -> revalida. Uma tranca da sede não impede o pagamento externo; pagar não destranca nem torna guarda membro. Um guarda pode quitar Magos e Companions no mesmo dia, pois são dívidas distintas. Um guarda de Winterhold não pode escolher pagar por Whiterun.

O dinheiro é debitado do **inventário do guarda que confirma**, conforme pedido de depositar septins na porta. Não sacar banco/tesouro do reino automaticamente. Caso a economia deseje dinheiro institucional, alinhar com Melekyy e usar uma autorização financeira explícita; o nome do reino no registro não significa que se debitou o banco real.

## Commit e persistência

Persistir política/versionamento por guilda; faturas únicas `(guildId, holdId, periodIndex)`; pagamento com requestId/recibo, payerCharacterId/ID/nome congelados, Hold e capital no momento, período(s), soma, política(s), antes/depois; saldo e ledger do cofre; outbox de registro/evento. Índices únicos no banco para faturas e chave idempotente do pagamento.

Transação serializável ou lock por `(guild,hold)` e cofre/inventário:

1. Validar sessão, guarda atual, Hold, entrada, distância, vida e ausência de locks de inventário.
2. Apurar faturas pelo tempo de servidor e versões de taxa; bloquear linhas de dívida/cofre/inventário.
3. Comparar revisão exibida, cotação e requestId; se mudou, devolver nova cotação e exigir confirmação do valor correto.
4. Verificar cooldown e saldo pessoal; somar com inteiros seguros, nunca float de moeda.
5. Em operação durável única, debitar septins, creditar cofre, marcar faturas, gravar lastPaidAt, recibo, ledger e outbox.
6. Após commit publicar o registro e saldo do líder. Em timeout o mesmo requestId devolve resultado anterior, sem recobrar.

Se a economia do host usa inventário nativo com recibo, integrar ledger financeiro à mesma recuperação do journal; atualizar JSON de Guildas e depois inventário separadamente não é atomicidade. Processos múltiplos precisam lock no armazenamento compartilhado, não apenas Set em memória. Falha/overflow/saldo insuficiente não altera saldo nem período. Reinício não zera cooldown ou dívida.

### Alteração de liderança e movimentação privada

Tesouro pertence à guilda, não ao personagem. Líder sucessor herda acesso ao mesmo saldo. Somente líder atual pode depósito/saque voluntário. No saque, revalidar liderança **dentro da transação** e não reutilizar autorização da abertura do painel. UI pode mostrar quantidade, mas servidor valida inteiro positivo <= saldo e evita saques simultâneos excederem saldo. Registrar os movimentos voluntários separadamente do tributo; depósito do líder não quita dívida de reino por acaso.

## Registros

Linha principal exata, por capital: **“Whiterun pagou seus tributos”**, **“Winterhold pagou seus tributos”**, etc. Outras capitais: Solitude, Windhelm, Riften, Markarth, Dawnstar, Falkreath, Morthal. Usar capital e Hold normalizadas, não texto fornecido pelo pagador.

Detalhes: guilda, capital/Hold, nome e ID do guarda, valor total, faturas/valores, horário, saldo anterior/novo e identificador da transação. Separar tentativas recusadas em diagnóstico, não “pagou” sem crédito confirmado. Evitar repetir a linha após reconexão ou reentrega de outbox usando ID do pagamento. Só líder consulta razão financeira da guilda.

## Relação com sanções, bancos e carroça

Os tributos deste capítulo são o canal atual da demanda. Não mexem em taxa bancária, murais, IPTU de casas ou coletores de Lorde. Não existem dois saldos/duas dívidas chamados Sanções e Tributos para o mesmo período. Greve, salários automáticos e carroça/assalto mencionados na call são backlog não ativado. Se integrados depois, devem referenciar exatamente as mesmas faturas.

## Aceite específico

Nove Holds x três guildas (27 contas independentes); 5.000 exatos, 4.999/5.001 negados; 2/3 períodos acumulados; mudança de taxa sem retroatividade; dois guardas mesmo reino; guarda expulso durante confirmação; líder trocado durante saque; morte/reconexão; crash em cada fase do journal; dia de verão/fuso/relógio local não mudam prazo; nenhuma permissão de saque para guarda. O saldo após cada teste deve fechar com o ledger e os inventários.
