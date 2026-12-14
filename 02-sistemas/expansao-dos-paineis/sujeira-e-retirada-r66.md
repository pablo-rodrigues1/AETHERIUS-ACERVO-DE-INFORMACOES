---
titulo: Correção da textura de sujeira e retirada do mastro R66
tipo: entrega
status: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-14
tags: [casas, estandartes, mapa-de-guerra]
relacionados: [auditoria-r64.md, ../../03-decisoes/ADR-0081-acessos-dominio-tecido-e-construcao-r64.md]
---

# Sujeira e retirada do mastro R66

As opções **Envelhecido** e **Campanha** podiam criar pontos claros no tecido escuro. O cálculo da trama gravava alguns valores negativos em um buffer de bytes, em que reapareciam como números próximos do branco. O gerador agora limita cada canal de cor antes da gravação e evita escurecer as bordas até perder o detalhe. Os níveis continuam distintos. A versão 8 do gerador faz o cliente produzir os arquivos de tecido atualizados a partir dos desenhos já salvos.

A retirada do mastro de chão agora leva **cinco minutos reais**. Pressionar E perto do mastro inicia a retirada. É necessário permanecer no alcance durante o período. Pressionar E novamente cancela a operação. O aviso e o indicador de progresso usam a duração do servidor. A ocupação temporária no mapa continua até a retirada terminar.

O conjunto focado de 32 testes passou. A comparação reproduziu os pontos claros com o gerador anterior e confirmou que a nova versão mantém a silhueta e a progressão de sujeira em tecidos escuros. O servidor foi testado com interações autenticadas aos 299.750 e 300.000 milissegundos. A conferência visual dentro do Skyrim permanece pendente.

Instalação privada concluída em 14/12/2026. Foram conferidos os três arquivos novos, os três backups e os seis arquivos protegidos, todos por SHA-256. Após o reinício, o servidor voltou a aceitar conexões e carregou o gerador v8 e o tempo de 300.000 milissegundos.
