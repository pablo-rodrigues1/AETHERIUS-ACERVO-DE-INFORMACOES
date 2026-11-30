---
titulo: Validação e limites de Guildas
tipo: processo
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [README.md]
---

# Validação e limites de Guildas

## Resumo

H1 tem 164 testes locais aprovados em 30/11, zero falhas/pulos; o pacote teve 161 testes portáteis aprovados em 36 arquivos e 121 hashes conferidos após extração. Não houve execução do Skyrim ou implantação pública. [Estado e precedência](entrega-dev-2026-11-30/01-estado-e-precedencia.md).

## Evidência histórica e atual

- R32 de 24/11: quatro bots, 296 ativações em 37 referências nativas; duas entradas ocultas tratadas no cliente; seis baús novos entre Companions/Irmandade, seis movimentos coletivos confirmados, Mãe Noite exclusiva. Testes de 12 receitas são históricos de protótipo agora retirado.
- Carga conjunta em cópia isolada de 24/11: oito sistemas, reconexão, entradas da Irmandade, baú físico depositar/reabrir/retirar; 961 arquivos originais conferidos preservados. Nenhum cliente humano. O nome do relatório r31-full-startup-sandbox.json não deve ocultar seu conteúdo R32.
- 30/11: fontes e configuração privados consultados; versão instalada 1.3.0, candidato 1.4.0. Materiais da receita consultados no addon em processo isolado, sem mundo dos jogadores. Fonte privada não atualizada nesta entrega.
- Regras puras novas: dívida/taxa/cooldown, claim/tempo/raio/instância, variante/quantidade na lavagem, grupo/custos de construção e gate síncrono de profissão/filiação. **Não testam DB público, menu L, esfera, teleporte ou mão nativa.**

## Pendência de liberação

Integração de ID público, Staff, Classes, Northstar, journal, morte, profissão, guarda, crime, Tendas e VFX; destinos/cofre dos Ladrões levantados; build do editor; concorrência/recovery no banco real; inspeção visual e dois humanos. [Matriz completa](entrega-dev-2026-11-30/08-testes-e-aceite.md). O dev faz os testes no Skyrim; não declarar todos os sistemas em produção com base em preflight ou bots.
