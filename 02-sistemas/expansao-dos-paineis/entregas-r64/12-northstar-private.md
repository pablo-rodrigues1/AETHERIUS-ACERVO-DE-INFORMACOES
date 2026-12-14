---
titulo: Interface-Northstar-Adaptadores - pacote candidato R64
tipo: entrega
status: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-13
tags: [auditoria, entrega]
relacionados: [../auditoria-r64.md]
---

# Interface-Northstar-Adaptadores - R64

Contrato de integracao dos paineis com a interface Northstar existente.

## Estado desta entrega

Codigo candidato revisado; instalacao privada das alteracoes depende de janela fria. Compilacao dos adaptadores e validacao dos renderers; sem suite funcional completa do host publico. A aprovacao automatizada nao equivale a homologacao no Skyrim. Visual, colisao, portas, sincronizacao e dois clientes humanos ainda precisam do checklist abaixo. Nao implantado no publico.

## Dependencias e encaixe

Usar o host oficial AetheriusUI_Core no publico. Este pacote contem referencias de adaptacao do laboratorio; nao instalar seu host privado no publico.

O diretorio server/systems contem o modulo, e nao um servidor completo. Conservar o gamemode, bootstrap, configuracoes privadas e dados ja existentes no publico. Nao executar automaticamente referencias de laboratorio. O host deve obter identidade da sessao autenticada; nao confiar em IDs, cargo, dinheiro, posicao ou permissao enviados pelo navegador.

## Instalacao pelo desenvolvedor

1. Criar backup versionado do modulo anterior e de seus dados; registrar hashes e versao de Node/SkyMP.
2. Comparar o modulo com a versao publica e integrar os adaptadores oficiais de UI, identidade, journal e banco. Conservar as demais mudancas do servidor.
3. Fornecer configuracao do ambiente por arquivo seguro fora do pacote. Nenhum save, credencial, jogador, loadOrder privado ou mod comercial foi incluido.
4. Resolver os descritores localId:plugin usando os plugins reais do publico. Conferir ESL/ESP, destinos XTEL, celulas, referencias, pares de portas e recursos nativos. Nunca copiar indices crus do privado.
5. Se houver mudanca do cliente, fecha-lo antes de trocar arquivos; aplicar servidor por reinicio completo em janela combinada. Nao recarregar propriedades nativas antigas em sessao.
6. Registrar cada makeProperty/makeEventSource/hook uma vez, respeitar a cadeia anterior de eventos e chaves de ctx.state com prefixo. Testar limite de 100 KiB dos callbacks; usar update para chamadas nativas.
7. Distribuir codigo/recursos proprios por manifesto versionado e hashes, conservar em ambos os clientes a mesma versao de plugins; instalar dependencias externas por canais/licencas proprios.
8. Rodar verificacoes automatizadas no checkout fonte: os testes de origem estao em tests, com dependencias/fixtures relativas ao workspace original; adaptar seus imports para este layout antes de executa-los. As contagens em VALIDACAO.json foram obtidas no workspace fonte, nao neste ZIP isolado.
9. Concluir o checklist com dois humanos e so entao liberar para a comunidade.

## Aceite em jogo

Abrir todos os paineis pelas teclas/menus vigentes; clique, seletores, digitar, Esc, foco e movimento apos fechar; duas pessoas.

Incluir reconexao, troca de instancia, permissao revogada durante menu aberto, repeticao do mesmo pedido e falha/reinicio durante transacao. Inventarios e saldos devem fechar com recibos, sem duplicar nem perder itens.

## Rollback

Fechar clientes afetados e parar somente o servidor do ambiente; restaurar codigo/recursos e configuracao versionados. Preservar os dados novos e aplicar migracao reversa explicita quando houver schema alterado. Nunca restaurar save/inventario antigo para contornar divergencia de journal. Reabrir, conferir hashes e revalidar acesso/recuperacao.

## Publicacao

Acervo: https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES - somente Markdown. ZIP/codigo sao entregues separadamente. Doencas e ACS foram excluidos desta rodada.

## Integridade da entrega local

Arquivo: `12-Interface-Northstar-Adaptadores-R64.zip`. SHA-256: `9f9280d8cf61e87ac0f319be26f13492eb81b0de60ff36b73275122713d23d2d`. 5 arquivos; CRC e todos os hashes internos conferidos. O ZIP nao foi enviado ao Acervo.
