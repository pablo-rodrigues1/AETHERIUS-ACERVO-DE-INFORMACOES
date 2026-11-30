---
titulo: Plano de continuidade e critérios de conclusão
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Plano de continuidade e critérios de conclusão

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Sequência recomendada e dependências

| Ordem | Demanda concreta | Entregável e bloqueio de aceite |
|---|---|---|
| P0 | Fixar versões públicas, responsáveis e adapters de identidade/Staff/journal | Matriz de APIs reais e instalação de gestão sem quebrar Y/H/Grupo |
| P0 | Aplicar delta H1 da Forja e resolver IDs públicos | Sem aba/craft paralelo; Ferreiro+Companions no catálogo/início/commit; convite não exige profile |
| P0 | Revalidar Magos, Alquimistas, Companions e Irmandade existentes | Testar cada cargo, portas, ponte, coletivos/líder e logs em cópia e dois humanos |
| P0 | Build/editor de livros e bridge Northstar | Rascunho nativo, Enter/páginas, persistência, assinatura, nome e controles sem crash |
| P1 | Novo menu L e migração Tendas/Grupo | UI nativa/bridge, terreno e transação reais, sem perder acampamentos |
| P1 | Cadastro Thieves e locais físicos | Riften, entradas em ambos os sentidos, cofre/porta/ponto central e bancada de gazuas levantados |
| P1 | Marca de roubado no roubo + transporte + cofre | Mão nativa, provenance/extra data, depósito fechado e lavagem serializável |
| P1 | Portais Irmandade | Portal em cada sede, 9 destinos confirmados, retorno, esfera/centro/streaming |
| P1 | Sacramento | Receita/governança, construção, avisos, CAS, raio/10 s, teleport/outbox/recovery |
| P1 | Tesouro/tributos | 27 contas, taxa versionada, cooldown/debt, journal, role de guarda e logs |
| P2 | Homologação conjunta e rollout | Migração/rollback ensaiados, QA de duas pessoas e versão oficial documentada |

Não testar somente a tela do líder. A base tem verificações por cargo, mas APIs públicas de Classes/Crime/Inventário/Profissões ainda precisam de conexão e ensaio na revisão exata. Publicar uma checklist marcada sem recibo/observação não resolve a demanda.

## Conciliações e decisões abertas que não bloqueiam a leitura

1. **Osso do ritual:** default proposto usa farinha de ossos; decidir se haverá um MISC de osso humano físico. Até essa receita ser aceita/resolvida no catálogo de produção, o ritual fica desligado. Quantidade uma de cada ingrediente e ferramenta não consumida são defaults declarados, não números da imagem.
2. **Pontos de destino/asset VFX:** falta levantamento das 9 chegadas, dois portais internos e esfera exata. Configurar como UNRESOLVED/desativado, não zeros. As sedes já identificadas não provam os novos pontos.
3. **Acampamento:** preservar o conjunto de materiais/receitas atual até auditar o público; trocar UI não autoriza inventar receitas ou remover grupo/líder. Ausência do vídeo não impede implementar os controles descritos no pedido escrito.
4. **Valor/início de tributo:** líder define a quantia; default de primeiro vencimento T+7d e quitação total acumulada estão neste pacote. A taxa não vem pré-ativada com 5.000: esse número é exemplo do usuário.
5. **Fonte de pagamento:** inventário do guarda. Banco/tesouro do reino exigiria nova autorização financeira, não está ativado.
6. **Guarda elegível:** adapter deve distinguir guarda nomeado de Rei/Mão retornados pelo helper antigo. Não usar roupa nem retorno truthy como prova.
7. **Recompensa dos Ladrões 10/5/2, qualidade, carroça/greve/salários:** call preservada no acervo; fora do comportamento-alvo desta entrega para evitar moeda gratuita e dívida duplicada. Definir critérios antes de implementar.
8. **Stendarr e Dawnguard:** painéis simples registrados na call, ainda sem catálogo de sedes/baús levantado. Criar demanda separada reaproveitando padrão, sem presumir que estão prontos no ZIP.
9. **Contratos da Irmandade:** ritual traz um jogador; alvo, preço, morte, contrato aceito, punição ou recompensa ainda não definidos. Mãe Noite permanece texto ambiental. Não derivar uma vítima automaticamente da imagem.
10. **URL do código:** projeto local não tem remoto configurado. Manter `repositorio: null` no acervo até existir URL real; não inventar um repositório nem publicar fontes/assets sem instrução específica.

## Checklist do pacote que o próximo dev deve produzir

- Build reproduzível do cliente oficial e seus adapters, com revisão/ABI/checksum e instalação sem caminhos pessoais.
- Migrações versionadas, teste de recovery de journal e outbox e script de backup/restore em cópia.
- Configuração de todos os pontos/referências/receitas validada contra os registros vencedores da instalação pública.
- Testes negativos por cargo e pacote forjado, concorrência com duas sessões/processos e perda de acesso no meio da operação.
- Teste visual de esfera, blackout, ponte, livro nativo/controles e mão de roubado por dois humanos; desempenho e stream-in.
- Guia simples de Staff: nomeações por ID, funções exclusivas, cofres, tributo e recuperação auditada.
- Diário, ADRs, status e evidência de implantação atualizados no acervo, sem dados identificáveis de jogadores.

## O que foi preservado nesta entrega

Sem iniciar o Skyrim/servidor principal, mudar papel do personagem, limpar inventário/baús, reconstruir o mundo privado ou instalar mods. O protótipo da Forja foi salvo localmente em `archive/r32-skyforge-retired`; não acompanha o pacote de runtime nem recebe import ativo. Conjuração permanece em seu projeto independente. A entrega pública candidata não herda os membros fictícios do teste privado.
