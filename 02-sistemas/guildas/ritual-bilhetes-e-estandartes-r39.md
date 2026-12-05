---
titulo: Sacramento Negro, bilhetes, estandartes e avisos nativos R39
tipo: sistema
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [guildas, irmandade, ritual, northstar, privado]
relacionados: [../../03-decisoes/ADR-0055-sacramento-bilhetes-e-avisos-nativos.md]
depende_de: [../northstar/README.md, ../governos/README.md, ../residencias/README.md]
---

# Sacramento Negro e apresentação R39

## Resumo

O Sacramento Negro integra o catálogo pessoal de Construção e produz um pedido assinado à Irmandade. Líder e Ouvinte recebem chamado privado a cada login enquanto houver contrato pendente e podem recebê-lo ou recusá-lo definitivamente no caixão. Esta revisão também unifica avisos operacionais no HUD e detalha os símbolos Northstar sem substituir as funções dos painéis.

## Regras do ritual

Qualquer jogador pode usar Construção → Rituais → Sacramento Negro, quando a integração estiver habilitada. Não exige filiação, grupo, madeira ou pedra. Posicionar a prévia não consome materiais; cancelar o bilhete também não. Outras alterações de acampamento devem ser concluídas ou descartadas antes de assinar.

| Material | Quantidade | Consumo ao assinar |
|---|---:|---|
| Crânio humano | 1 | Sim |
| Farinha de ossos | 1 | Sim |
| Carne humana | 1 | Sim |
| Coração humano | 1 | Sim |
| Beladona | 1 | Sim |
| Adaga de ferro | 1 | Não |

O papel pede alvo, local e mensagem, aceitando parágrafos. A assinatura usa o nome real do personagem, decidido no servidor. Confirmar e assinar revalida identidade, sessão de construção, distância, materiais e inventário ocupado. Uma operação durável retira exatamente os cinco ingredientes, conserva a adaga e cria um único contrato por ritual; repetição ou recuperação não duplica o pedido. O jogador não pode manter outro pedido próprio pendente.

A composição atual tem nove referências nativas: crânio, cinco luminárias de vela e três ingredientes. As peças não podem ser saqueadas. Não se afirma que reproduz integralmente a efígie de Aventus: esqueleto completo, fumaça e aceite visual final não foram comprovados. Não há missão, assassinato, recompensa, desmaio ou teleporte automático de assassino nesta revisão.

## Chamado e leitura

- Somente líder atual e Ouvinte nomeado recebem áudio e legenda, mesmo estando longe das sedes. Orador, membro comum e jogadores próximos não recebem esse conteúdo.
- Chegou contrato com destinatários offline: o próximo login elegível dispara o chamado. O outro também pode recebê-lo enquanto ninguém tiver recebido o contrato.
- Cada nova conexão volta a avisar se ainda existir pendência. Confirmação de reprodução vale para a conexão atual, não silencia logins futuros.
- A gravação de chegada é um trecho original PT-BR adequado ao contexto; as conversas no caixão alternam gravações existentes. Não se anunciam frases sintetizadas como se fossem dublagem original.
- Ativar o caixão com **E nativo**, em qualquer sede, abre o bilhete no **Book Menu nativo**. Abrir ou folhear não marca o contrato como recebido.
- **Receber contrato · E** confirma o recebimento. **Recusar contrato · R** abre confirmação: confirmar elimina definitivamente o contrato das listas e dos chamados. Voltar conserva a pendência.
- Ambos revalidam cargo, proximidade e situação pendente. Receber ou recusar fecha leitores concorrentes; o segundo destinatário não pode repetir a ação.

Um registro mínimo de recusa permanece no servidor para auditoria e deduplicação. Não existe restauração desse pedido pelo painel nem pelo reenvio do mesmo identificador externo. Esse registro não é um contrato disponível ao jogador.

As Portas Negras conservam diálogo e resposta nativos condicionados à filiação vigente no painel; não foi criada missão de acesso ou tela CEF sobreposta às portas/caixões.

## Avisos e identidade visual

Avisos operacionais dos painéis e menus próprios usam a fila nativa superior direita: por exemplo, Livro criado, taxa salva e membro removido. A ponte trata avisos de Casas/Banco, Guildas, Propriedades/Compras, Social e Mural, além de erros operacionais da Construção. Sistemas que já chamam a notificação nativa conservam esse caminho. Novos emissores devem usar o contrato do [guia de replicação](replicacao-publica-r39.md), não criar outro toast CEF.

Falas/legendas da Mãe Noite continuam no canal separado de voz. Textos explicativos, escolhas, confirmações e progresso necessário à operação não são transformados em avisos.

Onze painéis de guildas/facções têm estandarte responsivo, desenrolado ao abrir ou trocar de facção; atualizações periódicas não repetem a animação nem recriam controles sob o mouse. Dez emblemas detalhados usam o recurso Northstar já instalado; Mão de Prata tem desenho próprio. Rei, Lorde, Banco, Propriedades, Compra e Construção recebem seis identidades próprias. Preto, branco e cinza predominam; cor secundária de facção é discreta. Respeitar a redução de movimento.

## Propriedades e teste fiscal

Os botões **Trancar portas / Destrancar portas** expressam a configuração de acesso público já existente. Fechadas, as portas respeitam proprietário e autorizações atuais; saída permanece livre. Não são uma nova chave universal. Residência e comércio, venda, IPTU, sete dias de cidadania e permissões continuam separados e preservados.

No ensaio privado solicitado, o personagem foi nomeado Responsável da Moeda com acesso ao tesouro; o comércio foi transferido a um proprietário fictício e recebeu pagamento real de IPTU de 100 septins, disponível para coleta presencial. O roteiro preserva inventário humano e não deve gerar novo imposto ao ser repetido. O valor 100 é somente preparação de teste, não regra pública. A coleta continua destinada ao inventário do agente autorizado, não automaticamente ao tesouro.

## Evidências e limites

Suíte completa de Guildas: **210 testes aprovados**. Casas: **204 aprovados**. Construção: **136 aprovados**. Há cobertura dirigida de assinatura, consumo exato, cancelamento, recusa irreversível, privacidade, reconexão e ponte de notificações. Testes de leitor usam adaptador simulado; não equivalem ao clique no Book Menu do Skyrim.

R39, Construção 51 e estilo institucional 38 instalados com backups, cargos e arquivos protegidos preservados. Ensaio no servidor real confirmou nove referências nas posições exatas, uma transação com recibos, assinatura e recusa definitiva. Oito testes dirigidos finais passaram. O cliente conectou, confirmou o renderer R39 e enviou confirmação de fim da fala nativa. Houve recuperação documentada de personagem após colisão com avatar de QA; ver o diário. O controle de janela não conseguiu exibir o jogo à frente, portanto o aceite visual permanece pendente. Prévia de navegador não certifica som ouvido, leitura humana, estabilidade de viagem ou validação pública. Manter pendentes o aceite visual real, os dois clientes humanos e a integração no runtime público até existir evidência específica.

## Reprodução pública

Seguir o [passo a passo técnico](replicacao-publica-r39.md). Esta publicação contém apenas documentação: nenhum código, áudio, SVG extraído, ZIP, backup ou dado privado de jogador foi enviado ao Acervo. A base oficial H1 e os sistemas de Mirak não foram substituídos por uma cópia do servidor privado.
