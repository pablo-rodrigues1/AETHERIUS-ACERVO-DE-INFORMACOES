---
titulo: Validação dos Governos e serviços SkyMP R67
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-14
tags: [governos, bancos, murais, estandartes]
relacionados: [README.md, integracao-skymp-r67.md]
---

# Validação R67

O addon SkyMP resolveu referências de 9 capitais e 34 cidades menores e exercitou o cadastro, autorização, sucessão e atualização do estado das trancas em dois destinatários simulados. Foram encontrados 81 de 84 grupos de entrada do catálogo. Os outros três são a segunda, terceira e quarta entradas da Casa Longa de Falkreath e dependem de `COTN - Falkreath.esp`. A entrada padrão de Falkreath foi encontrada. Raven Rock, Skaal Village e Tel Mithryn figuram no catálogo de Solstheim e ficam fora das nove Holds.

| Hold | Local | Governo | Entradas resolvidas |
| --- | --- | --- | ---: |
| haafingar | Solitude | Rei | 4/4 |
| hjaalmarch | Morthal | Rei | 1/1 |
| pale | Dawnstar | Rei | 1/1 |
| winterhold | Winterhold | Rei | 2/2 |
| reach | Markarth | Rei | 6/6 |
| whiterun | Whiterun | Rei | 6/6 |
| eastmarch | Windhelm | Rei | 7/7 |
| falkreath | Falkreath | Rei | 1/4 |
| rift | Riften | Rei | 8/8 |
| whiterun | Riverwood | Lorde | 1/1 |
| whiterun | Rorikstead | Lorde | 1/1 |
| whiterun | Iggath | Lorde | 1/1 |
| whiterun | Greymoor Village | Lorde | 1/1 |
| whiterun | Granitehall | Lorde | 2/2 |
| haafingar | Dragon Bridge | Lorde | 1/1 |
| rift | Shor’s Stone | Lorde | 1/1 |
| rift | Ivarstead | Lorde | 1/1 |
| rift | Vernim Wood | Lorde | 2/2 |
| rift | Reich Corigate | Lorde | 4/4 |
| reach | Karthwasten | Lorde | 2/2 |
| reach | Amber Guard | Lorde | 2/2 |
| hjaalmarch | Stonehills | Lorde | 1/1 |
| falkreath | Sunthgat | Lorde | 1/1 |
| falkreath | Neugrad Watch | Lorde | 2/2 |
| falkreath | Granite Hill | Lorde | 1/1 |
| falkreath | Falkhurst | Lorde | 1/1 |
| falkreath | Oakwood | Lorde | 1/1 |
| falkreath | Northkeep | Lorde | 1/1 |
| pale | Dunpar Wall | Lorde | 3/3 |
| eastmarch | Laintar Dale | Lorde | 1/1 |
| rift | Burzag Yomgur | Lorde | 1/1 |
| reach | Dushnikh Yal | Lorde | 2/2 |
| rift | Largashbur | Lorde | 1/1 |
| reach | Mor Khazgur | Lorde | 1/1 |
| eastmarch | Narzulbur | Lorde | 1/1 |
| eastmarch | Amol Village | Lorde | 1/1 |
| eastmarch | Darkwater Crossing | Lorde | 1/1 |
| falkreath | Helgen | Lorde | 1/1 |
| eastmarch | Kynesgrove | Lorde | 1/1 |
| reach | Lainalten | Lorde | 1/1 |
| whiterun | New Weynon | Lorde | 1/1 |
| reach | Old Hroldan | Lorde | 1/1 |
| reach | Soljund's Sinkhole | Lorde | 1/1 |

- 316 testes de Casas e 72 de Murais aprovados no workspace. 54 testes adicionais executados na distribuição portátil.
- Os cenários nativos verificaram os nove bancos, recibos de inventário, isolamento das contas, tokens, baú de Lorde e suas permissões. A troca de Rei permitiu uma realocação, revogou a sessão anterior e manteve a mesma reserva e conta.
- Os nove murais abriram no laboratório nativo. Foram verificadas taxa de 5 Septins, arrecadação local, publicação e retirada, expiração e isolamento.
- O editor no Chromium preservou uma edição enviada durante snapshot fragmentado e voltou a habilitar Salvar após recusa ou erro de comunicação.
- O adaptador do pacote foi inicializado no ScampServer isolado com nove agências, nove murais, quatro rotas Northstar e índice de armadura fixo pelo launcher.
- A revisão está instalada no privado com os nove arquivos e seus backups conferidos, dez arquivos protegidos verificados, portas TCP/UDP ativas e módulos Casas/Bancos e Murais carregados.
- Homologação da apresentação, travessia e sincronização com dois jogadores reais no fork público permanece pendente.

## Artefato

`Aetherius-Governos-Bancos-Murais-Estandartes-R67.zip` contém código e recursos dos sistemas, configuração de exemplo, guia, matriz detalhada e manifesto verificado por SHA-256 e CRC. O ZIP é entregue fora do Acervo.

- Arquivos no ZIP: 328.
- Tamanho: 40159806 bytes.
- SHA-256: `8f8ebcdbd77a19ffe67d4b9e6488f830e5ba18709af38c7642c0ccabc08d0aed`.

[Guia de integração, homologação e reversão](integracao-skymp-r67.md).
