---
titulo: Validação de Casas R23 e SkyPaineis R12
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-01
tags: [governos, testes, northstar]
relacionados: [README.md, entrega-casas-r23.md]
---

# Validação de Casas R23 e SkyPaineis R12

## Resumo

Testes executados pelo agente em 01/12/2026 com servidor nativo isolado, inventários nativos e renderizador de produção. Nenhum mundo ou inventário do jogador foi usado nos cenários sintéticos. O painel não foi observado no cliente Skyrim nesta revisão, portanto a entrega continua em teste.

## Camadas verificadas

| Camada | Resultado | Limite |
|---|---|---|
| Workspace Casas | 196/196 aprovados | Inclui três integrações com o projeto Bag irmão |
| Pacote portátil Casas | 193/193 aprovados | Exclui somente os três testes externos de Bag |
| Distribuição consolidada | 467 casos: 462 aprovados, zero falhas, cinco pulados | Pulos opcionais de Tendas; não são aprovações |
| Perfis e abas | 12 classes de perfil, 41 abas visíveis, três resoluções: 123 visualizações | Navegador com servidor nativo real; não Skyrim |
| Financeiro nativo | Aprovado | Inventários, cofres, recibos e relógio de teste isolados |
| Ponte Northstar | Aprovada | SDK upstream real e grafo de serviços; sem aceite visual no jogo |
| Residências | Contrato aprovado | Store 0.5.3 não modificado, SQL simulado; compra real pendente |
| Privado instalado | Oito arquivos atualizados, backup e 972 arquivos protegidos conferidos | Não repara o estado antigo do mundo |
| Inicialização do servidor privado | Casas no host autenticado, Northstar e HTTP inicializados | Há erros preexistentes de ator ausente em outros módulos; saúde global não aprovada |
| Cliente Skyrim | Tentativa de abertura não concluiu a inicialização | Configuração temporária restaurada; painel não observado |
| Público e dois jogadores humanos | Não executado | Pacote preparado, instalação/homologação pendentes |

Distribuição: Party/Trade 98 aprovados; Casas 193; Murais 72; Tendas 97 aprovados e cinco pulados; suíte consolidada dois aprovados. Os números não incluem os ensaios nativos como novos testes unitários.

## Cobertura funcional

| Fluxo | Evidência |
|---|---|
| Rei, Mão, Juramentado, Moeda, membro, cargo comum, guarda | Todas as abas permitidas e negativas de autoridade em ações forjadas |
| Lorde, Mão do Lorde, membro menor | Abas de gestão, povoado, lealdade, registros e baú conforme papel |
| Cidadão e visitante | Cidadania não concede painel ou função |
| Membros/cargos | Criar, atribuir, apagar, convidar, aceitar, remover e sair |
| Nomeações | Nomear, substituir e revogar Mãos, Juramentado e Moeda; autoridade antiga perde acesso imediatamente |
| Saída de funções | Saída voluntária limpa designação, concessões e vínculo de guarda do Juramentado |
| Guarda | Criar/apagar cargo, atribuir, salário exato, convite, remoção e saída; comum somente leitura |
| Taxa local | Rei/Mão/Moeda autorizados; seis outros perfis e payload forjado recusados |
| Cidadãos | Registro/revogação por Rei; demais recusados |
| Tesouro | Depósito/saque nativos; autorização de saque do Moeda passa a valer e é retirada imediatamente |
| Tributos | 15.000 creditados uma vez; 19.500 debitados; vencimento em 14 dias e dívida negativa |
| Cobranças | Limite exato de 24 horas, folha de 30 minutos, repetição e recuperação sem duplicação |
| Débito negativo | Caso nativo chegou a −19.542; depósitos e taxas amortizam; nenhum inventário negativo |
| Banco fixo | Confirmação, persistência e duas sucessões reais sem nova alocação |
| Baú por mandato | Sucessor move a mesma reserva uma vez; saúde/quantidade/variantes intactas, antigo Lorde recusado |
| Nome e falha de gravação | Renomear não libera alocação; falha na sucessão reverte titular/revisão |
| Lealdade | Atualiza os dois territórios, recusa antes de 15 dias e aceita após; geografia preservada |

Não foram feitos 15 dias de espera de parede: os limites temporais foram exercitados com relógio controlado do servidor isolado. A autenticação do jogador e as permissões são processadas pelo runtime nativo; o seletor HTTP de perfis pertence exclusivamente ao harness de teste e não é uma API de produção.

## Artefatos no pacote

- `evidence/r23/panels.json`: perfis, abas, resoluções, fluxos e erros.
- `appointments.json`: sete grupos adicionais de nomeações, revogações, saídas e remoções.
- `finance-native.json`, `points-native.json` e `admin-native.json`: operação nativa, conservação e sucessão.
- `northstar-sdk.json`, `residences-contract.json` e `client-attempt.json`: pontes e limites reais.
- `tests.json`: resumo consolidado; `manifest.json`: SHA-256 por arquivo.

Os ZIPs foram lidos novamente, incluindo CRC, lista de arquivos e hash de cada entrada. Relatórios de revisões anteriores ficam históricos; a aceitação desta entrega está em `evidence/r23`.

## Verificação da publicação documental

Os dez Markdown alterados nesta publicação passaram pela conferência de formatos, cabeçalhos aplicáveis, links locais, índice e ausência de dados privados. A checagem global de cabeçalhos do Acervo já encontra 91 arquivos antigos de Sobrenatural sem frontmatter; esses documentos não foram alterados nesta entrega. Uma falha global desse tipo não é um teste de gameplay nem aprovação da implantação pública.

## Pendências de liberação

1. Resolver a inicialização do cliente privado e validar câmera/cursor, rolagem, foco, H/TAB, fechamento e retorno de controles no Skyrim.
2. Testar dois jogadores humanos, incluindo convites, troca de função durante menu aberto e saques simultâneos.
3. Conciliar o contrato de empréstimos planejado com a candidata, e homologar autorização staff, Residências, sanções/tributos de guildas e coordenadas públicas.
4. Conferir backup, migração e retorno com a equipe pública antes de ativar. Não anunciar como sistema liberado.
