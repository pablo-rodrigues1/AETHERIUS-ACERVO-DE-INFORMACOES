---
titulo: Guildas - pacote candidato R64
tipo: entrega
status: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-13
tags: [auditoria, entrega]
relacionados: [../auditoria-r64.md]
---

# Guildas - R64

Paineis, membros/cargos, escolas, Biblioteca, acessos, ponte, baus, Irmandade/Ladroes e tributos.

## Estado desta entrega

Codigo candidato revisado; instalacao privada das alteracoes depende de janela fria. 289/289 testes aprovados; 0 falhas. A aprovacao automatizada nao equivale a homologacao no Skyrim. Visual, colisao, portas, sincronizacao e dois clientes humanos ainda precisam do checklist abaixo. Nao implantado no publico.

## Dependencias e encaixe

Usar bootstrap.check antes de instalar; fornecer authorizeStaff oficial, journal e addons nativos da ABI correta. Nunca copiar private-config nem estado privado.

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

Arquimago/professor/bibliotecario/membro: acesso correto; entradas nos dois sentidos; ponte do Mestre Alquimista; expulsao revoga acesso; inventarios de baus e registros; dois clientes.

Incluir reconexao, troca de instancia, permissao revogada durante menu aberto, repeticao do mesmo pedido e falha/reinicio durante transacao. Inventarios e saldos devem fechar com recibos, sem duplicar nem perder itens.

## Rollback

Fechar clientes afetados e parar somente o servidor do ambiente; restaurar codigo/recursos e configuracao versionados. Preservar os dados novos e aplicar migracao reversa explicita quando houver schema alterado. Nunca restaurar save/inventario antigo para contornar divergencia de journal. Reabrir, conferir hashes e revalidar acesso/recuperacao.

## Publicacao

Acervo: https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES - somente Markdown. ZIP/codigo sao entregues separadamente. Doencas e ACS foram excluidos desta rodada.

## Integridade da entrega local

Arquivo: `10-Guildas-R64.zip`. SHA-256: `935b56ae608b93898a6d0721935659e00d196529e207be998d1fce2b4eddfa4e`. 177 arquivos; CRC e todos os hashes internos conferidos. O ZIP nao foi enviado ao Acervo.
