---
titulo: Diário da Estação de Trabalho dos Artesãos
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-06
tags: [diario]
relacionados: [README.md]
---

# Diário da Estação de Trabalho dos Artesãos

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-06 — Curtidor

- Implementação local no V3. A bancada usa o slot de cena compartilhado, a faixa 1200–1299 e o replay autoritativo. O envelope PRF1 inclui a física compartilhada apenas para drivers que a usam. A forja lê o carvão reservado pelo servidor. O catálogo tem 647 entradas habilitadas com materiais mapeadas; 12 escudos continuam sem insumos definidos.
- Validação offline: Release da DLL única sem warnings, 17 replays do Artífice com hash idêntico, seis gabaritos e nove replays do Curtidor em MSVC e WASM, 28 testes Node e cinco capturas D3D11 com bounds aprovados. Faltam revisão cruzada, pacote e aceite em jogo. README local em ESTACAO_DE_TRABALHO_ARTESAOS/curtidor/README.md.


- Início da bancada 3D do Curtidor na mesma DLL e no mesmo replay v3 do Artífice. O catálogo TESTE usa a profissão `tanner`. Os fluxos cobrem curtume, corte e costura, forja de peças e montagem. A seleção nativa continua regida pelo catálogo e o servidor decide pela reprodução das ações.

## 2026-12-06 — Alfaiate

- Início da bancada 3D do Alfaiate sobre o sim e a DLL v3 do Artífice. A frente cobre fiação e tecelagem, tingimento, corte e costura e acabamento. A infraestrutura de convivência tem implementação compartilhada com Cozinheiro e Curtidor.

## 2026-11-30 (pablo-rodrigues1 / Claude Opus 5.5 orquestrador, Gemini 4 Neon)
- **Feito:**
  - Início do sistema. Orquestração: Opus 5.5 Low; Gemini 4 Neon executa e revisa; Opus 5.5 Low assume entregas insuficientes; Haiku 5.5 High faz consultas houseCARL para os Gemini.
  - Estudo dos mods Hearthbrew (`d38dd02`) e Hearthcooking (`dc106fa`) e do sistema de profissões oficial; revisão cruzada aprovou os estudos sem achados.
  - Bancada do Artífice definida (layout, objetos, regras sem hand holding, fluxos por tipo de item, Animarium com 5 válvulas). Ver [bancada-artifice.md](bancada-artifice.md).
  - Catálogo do Artífice v2: **Novato fechado**, **Aprendiz quase fechado**. Ver [catalogo-artifice.md](catalogo-artifice.md).
  - Nirn Necessities - SMP Accessories (Nexus 112481, com permissão do autor) e Faster HDT-SMP entram na entrega.
  - Mantos e golas do Armor and Weapons Pack saem do Artífice para o **Alfaiate**.
- **Próximo:** fechar o Aprendiz (máscaras do Nirn, âmbar); catálogos Adepto, Especialista e Mestre; design detalhado e contrato cliente↔servidor.
- **Bloqueios:** nenhum.
- **Decisões:** [ADR-0044](../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md), [ADR-0045](../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md).
