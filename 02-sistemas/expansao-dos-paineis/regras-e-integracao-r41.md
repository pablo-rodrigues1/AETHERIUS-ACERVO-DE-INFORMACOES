---
titulo: Casas e território R41 - regras atuais e integração
tipo: sistema
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [casas, lordes, iptu, estandartes, privado]
relacionados: [replicacao-publica-r41.md, estandartes-e-tema-r40.md, ../../03-decisoes/ADR-0057-jurisdicao-e-estandartes-r41.md]
---

# Regras atuais da revisão R41

Esta revisão atualiza a R40 segundo as instruções posteriores do solicitante. Código instalado no laboratório privado, sem implantação no público. Responsabilidades dos projetos oficiais continuam com seus desenvolvedores. Não altera o repositório de Residências do Miraak: a autoridade municipal permanece no adaptador de Casas.

## Casas, funções e território

| Regra | Comportamento |
|---|---|
| Integrantes da Casa | Até 20, incluindo líder, Mão, Juramentado e Responsável da Moeda |
| Guarda | Até 60, separada da Casa; somente Juramentado pode ocupar os dois vínculos |
| Mão | Um por Casa, nomeação/revogação exclusiva do líder; gestão conforme as permissões atuais |
| Juramentado | Um, apenas Casa Maior; gerencia guarda, cargos, salários e anúncios; não ganha coleta fiscal |
| Responsável da Moeda | Um por Casa Maior ou Menor; exclusivo em relação a Mão/Juramentado |
| Nome no cabeçalho | Cidade por padrão; Rei/Lorde pode escolher outro nome uma única vez por Casa |
| Renomeação | Cosmética; não muda ID, cadastro canônico, cidade, hold, banco ou cidadania; sucessão não devolve a alteração |
| Lealdade do Lorde | Escolhe qualquer uma das nove holds; uma nova mudança exige 15 dias reais completos |
| Hold sem Rei reconhecido | Pode receber juramento; a cidade aparecerá no território quando houver Casa Maior nessa hold |
| Geografia | Juramento não muda a cidade física nem a jurisdição fiscal |
| Território do Rei | Cidades menores reconhecidas leais à sua hold e a Casa/Lorde de cada uma |
| Atividade local | Somente comércios comprados por jogadores na cidade física da Casa; sem bancadas e sem anúncios ainda não adquiridos |

O nome cosmético não reescreve o nome canônico usado nas integrações. O identificador estável da Casa sempre decide autoridade. A alteração de nome não foi consumida no personagem de teste.

## IPTU de residências e comércios

**Rei/Lorde, Mão e Responsável da Moeda podem gerenciar/recolher apenas na própria cidade física.** Um Rei não pode coletar na cidade de um Lorde aliado. Uma Mão ou um Responsável da Moeda do Lorde não pode coletar na capital ou em outro povoado. Juramentado, guarda e membro comum não recebem essa permissão.

O proprietário paga o IPTU pelo sistema de imóveis. O valor pago fica disponível para coleta; a interação é presencial na porta com E. A coleta entrega septims ao inventário de quem recolheu, por recibo transacional. Depositar no tesouro continua sendo outra operação no banco. O nome ou a cor da Casa e o juramento não ampliam a jurisdição.

O adaptador revalida cidade, hold, vínculo, sessão e autoridade dentro da transação. Revogação durante a operação aborta o crédito. Não aceita cidade, valor ou perfil de coletor fornecidos pelo cliente como autoridade. O sistema fiscal não autoriza entrar no imóvel, abrir estoque ou usar o tesouro.

Casa Menor pode ter Responsável da Moeda, mas continua sem guarda e sem banco institucional. No Reino, o coletor deposita no tesouro por padrão; saque depende da autorização vigente. Taxa bancária continua editável por Rei/Mão/Responsável da Moeda do Reino.

## Bancos e imóveis preservados

- Nove contas pessoais independentes por agência; qualquer jogador pode usar os bancos públicos. A conta de uma cidade não aparece na outra.
- Operações financeiras do tesouro ficam no banco presencial. O painel da Casa conserva configuração e informação administrativa.
- Taxa do reino e taxa de Cyrodiil usam ciclos de 24 horas reais. Cyrodiil debita o tesouro, inclusive negativo; novos créditos diminuem o saldo devedor.
- Salários dos guardas saem do tesouro a cada 30 minutos reais pelo valor configurado por guarda. Manter recibos e a regra existente de saldo disponível.
- Tributos/empréstimos continuam no banco: três propostas, a menor de 15.000 septims, prazo inicial de 14 dias e condições crescentes exibidas antes da confirmação.
- Cidadania por sete dias reais para compra elegível; limite de uma residência e um comércio. Comércio admite cinco funcionários e estoque com permissão individual.
- Banco só pode ser alocado uma vez; troca de Rei não o libera. Baú do Lorde segue a regra própria de sucessão, que permite nova alocação ao trocar o Lorde.

O cadastro e os valores fiscais são dos sistemas responsáveis; não copiar as ofertas ou o vencimento de dez minutos do laboratório para produção. Não cobrar nem coletar novamente o IPTU já preparado para teste manual.

## Estandartes e apresentação

Painéis: base preta translúcida, branco/cinza, cantos arredondados, bordas discretas e ornamentos nórdicos distintos por identidade. O estandarte do cabeçalho de Rei/Lorde mostra somente tecido e adornos, sem o desenho do poste. O mastro físico continua sendo um recurso diferente.

Editor: Rei/Lorde e Mão salvam; demais integrantes apenas usam. Nove padrões de capital, Menores inicialmente pretas, 73 símbolos das referências enviadas, 20 cores para tecido e brasão, além da escolha personalizada. Formatos, padrões, bordas, materiais de mastro e ponteiras têm mais de 20 opções cada. Os símbolos autorais retirados não reaparecem como escolhas.

Guildas/facções: 12 painéis, incluindo Thalmor. Logos de Lobisomens, Bruxas, Mãos de Prata e Stendarr seguem as últimas imagens fornecidas. A adição de Thalmor não criou automaticamente uma sede física, baús ou controle de portas da Embaixada.

## Regras do equipamento e da zona local

| Recurso | Regra de servidor implementada |
|---|---|
| Estandarte nas costas | Um por integrante elegível; expira após 30 minutos reais, inclusive desconectado; pode equipar novamente |
| Mastro no chão | Um registro por Casa, sem vencimento automático; persiste após 30 minutos |
| Remoção do mastro | Aliado ou inimigo próximo segura E continuamente por dez segundos; soltar, afastar-se ou mudar de mundo cancela |
| Zona local | Círculo ao redor do mastro, raio inicial configurável de 4.096 unidades do jogo, equivalente à largura de uma célula exterior |
| Cor e identificação | Cor principal do tecido e nome visível da Casa; nenhuma anexação automática da hold |
| Sobreposição | No ponto coberto por mais de um mastro, prevalece o mais recente; remover revela o anterior ainda existente |
| Rede | Revisão/hash do estado, envio somente quando muda e para novas conexões; não transmite quadros da simulação do tecido |

O raio é um parâmetro inicial desta implementação, não um tamanho previamente confirmado pelo solicitante. O círculo usa distância exata para consulta e 64 segmentos para desenho. O provedor gráfico deve calibrar a projeção no mapa real, sem ampliar o círculo para pintar a hold inteira.

## Limite atual da entrega

**A parte 3D ainda não foi concluída.** Servidor, validações de equipamento/remoção e geometria/replicação da zona foram implementados e testados. Faltam NIF/XML/texturas dinâmicas, provedor gráfico/física FSMP para chão e costas e desenho/hover calibrado na camada Guerra do mapa nativo. As capacidades continuam falsas e os botões físicos desabilitados. Não há captura real de um mastro funcional nesta revisão; as imagens correspondentes são conceitos identificados.

Northstar consultado contém nove regiões de hold no mapa tático; não foi encontrado um catálogo pronto de pequenas subdivisões. A zona local é um novo contrato separado. Não usar o desenho de Guerra que colore holds inteiras como se resolvesse a solicitação.

## Evidências desta rodada

- Casas: 230 testes aprovados. Guildas: 213. Construção: 136. Total: 579.
- Casos adicionais: nove juramentos, limite exato de 15 dias, renomeação única, sucessão, rollback, comércio comprado por cidade, coleta municipal e revogação durante transação.
- Estandartes: expiração offline de costas, permanência do chão, dez segundos contínuos, cancelamento, mundo/distância/token, círculo/cor/sobreposição e sincronização sem reenvios idênticos.
- Instância privada: aplicação suportada, inventário/cargos/saldos preservados; cliente real confirmou painel, 83 escolhas de brasão, ornamentos, cantos arredondados e movimento bloqueado/restaurado ao abrir/fechar.
- Isso não equivale a homologação pública, aceite visual humano ou observação entre dois clientes reais. Testes físicos usam provedores simulados.
