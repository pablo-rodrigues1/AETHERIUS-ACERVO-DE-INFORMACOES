---
titulo: Propriedades unificado, compra de teste e identidades privadas R36
tipo: sistema
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-05
tags: [propriedades, comercio, privado, northstar]
relacionados: [../../03-decisoes/ADR-0054-paineis-propriedades-e-sedes-r36.md]
depende_de: [../residencias/README.md, ../governos/README.md, ../northstar/README.md]
---

# Propriedades e compra — R36 privada

<!-- R39-2026-12-05 -->
## Complemento R39 — 05/12

[Identidades e portas](../guildas/ritual-bilhetes-e-estandartes-r39.md): símbolos próprios em Rei, Lorde, Banco, Propriedades e Compra; Trancar/Destrancar preserva a operação de acesso público, permissões fiscais e saída livre. Miudezas deixou de pertencer ao personagem por pedido de teste, com proprietário fictício e 100 de IPTU disponível para coleta manual. Essa preparação não altera a regra pública nem a residência que ele conserva. 204 testes de Casas passaram; visual humano/público pendentes.

## Resumo

O menu Propriedades reúne residência e comércio, com uma vaga independente de cada tipo e os controles anteriores. Rei, Lorde, Banco e compra receberam identidade Northstar; a oferta de teste de Addvar foi validada no servidor privado, sem substituir as integrações oficiais.

## Menu e limites

TAB → Propriedades reúne Residência e Comércio. Cada tipo continua limitado a um por perfil, em tabelas e transações independentes: possuir uma residência não consome a vaga comercial. O servidor já exigia maxPerProfile=1 em cada módulo; a UI agora mostra os dois contadores. Seções IPTU, Acesso e Venda reutilizam os controladores existentes. Não descartam confirmação/recibo pendente ao trocar de tipo. As consultas são sequenciais porque os adaptadores compartilham a reserva privada de inventário; isso evita indisponibilidade falsa por BUSY.

Preservados: cinco pessoas/até dois familiares na residência, cinco funcionários com estoque individual no comércio, entrada pública, revisões, recibos, IPTU de 15 dias, revenda e inadimplência existentes. Não editar fonte Mirak/eksmurf. O planejamento oficial COMÉRCIO de koy permanece separado.

## Oferta de teste próxima ao banco

O dev esclareceu que deseja a casa mais próxima ao banco de Solitude por 3.000 septins. A mira não retornou uma porta antes de o cliente fechar. A comparação do ponto bancário atual com as entradas residenciais identificou a Casa de Addvar. Cadastrada como solitude-addvar-test, uma entrada, doze armazenamentos, preço de 3.000 e oferta sem proprietário. Banco não foi movido. Vittoria Vici e Miudezas continuam com o personagem de teste; não retirar sua residência para contornar o limite.

A compra residencial privada antes estava suspensa no transporte. A oferta usa adaptador privado limitado por allowlist, reaproveitando store/service residencial original, carteira nativa com recibos e política de sete dias reais de cidadania na capital. Só offer/purchase passam pelo novo transporte; gestão/IPTU continuam nas rotas anteriores. Não habilitar globalmente compras oficiais nem usar o adaptador privado como integração pública. A regra de uma residência também vale nessa oferta; quem já tem casa precisa vender a anterior.

## Visual

Rei, Lorde, Banco, Propriedades e compra receberam apresentação Northstar/Norden própria: preto/branco, ícones, filetes, Sovngarde, hierarquia e cores secundárias discretas. Mantidas funções e payloads. Banco preserva Tributos/rolagem, contas pessoais separadas, tesouro, permissões e números negativos. Não alterados preços fiscais, juros, taxas, salários ou limites das Casas políticas. Compra conserva preço do servidor, confirmação, retorno, status e proteção de repetição.

## Provas

- 204 testes de Casas aprovados.
- Teste do menu unificado confirmou contadores 1/1, namespace residencial/familiar separado do comercial/estoque, cancelamento sem remoção e ausência de transbordamento horizontal.
- Prévia de Rei, Lorde, Banco, Tributos/rolagem e Lorde compacto aprovada.
- Dois bots e PostgreSQL real: cidadão válido comprou Addvar por exatamente 3.000; repetição não cobrou outra vez; não cidadão foi recusado e reserva devolvida.
- Botões de produção da compra, montados em Chromium e conectados ao servidor nativo/SQL, confirmaram que Voltar não compra e Confirmar compra efetiva a operação. A casa foi devolvida à oferta de teste após o ensaio, sem tocar propriedades/inventário do personagem humano.
- Arquivos instalados iguais às fontes, diário nativo sem transações pendentes, cliente/bundle/ordem de plugins preservados e backups guardados localmente.

A galeria local contém 19 prévias. Cliente real estava fechado durante a aplicação; a conferência visual/jogável no Skyrim e dois humanos permanecem pendentes. Nenhum código, ZIP, inventário ou captura foi publicado no Acervo; somente documentação.
