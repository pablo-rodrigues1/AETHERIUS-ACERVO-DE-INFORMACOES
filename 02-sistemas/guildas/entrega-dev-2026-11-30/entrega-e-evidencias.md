---
titulo: Entrega H1 e evidências finais
tipo: historico
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, entrega, testes, skymp]
relacionados: [00-leia-primeiro.md, ../validacao-skymp.md]
---

# Entrega H1 e evidências finais

## Resumo

Demanda consolidada publicada no acervo; ZIP separado preparado para entrega ao dev, com fontes, configuração, guia HTML/Markdown e testes. Não houve implantação pública, início de Skyrim/servidor principal ou atualização da instalação privada.

## Pacote

- Nome: SkyGuilds-Aetherius-2026.11.30-H1.zip.
- Versão candidata: 1.4.0; instalado privado consultado: 1.3.0/R32.
- Tamanho: 462858 bytes. Arquivos: 122, incluindo SHA256.json.
- SHA-256 do ZIP: `bcffd5895276b0eb52a11e332fed798682af77131745feca1f4d0b60eb4a4cb6`.
- O ZIP é fornecido separadamente por Melekyy ao dev; não foi publicado no acervo, que aceita somente Markdown. O projeto de código ainda não possui URL remota configurada.
- Não contém mundo/estado/contas/inventários, credenciais, IPs, node_modules ou mods/addons/binários. Inclui fonte C++ do editor com licença nlohmann e explicação da dependência de toolchain.

## Verificação final

- Workspace: **164 aprovados**, zero falhas/pulos.
- Pasta de distribuição: **161 aprovados em 36 arquivos**, zero falhas/pulos. Dois arquivos específicos do privado não distribuídos: catálogo instalado de tradução e integração com DeathSystem externo; os três casos correspondentes não estão sendo contados como prova portátil.
- Extração real do ZIP: **121 hashes de conteúdo conferidos**, além do próprio manifesto; documento HTML com 12 capítulos, links âncora válidos e revisão desktop/mobile.
- Documentação de Guildas alterada: 27 Markdown e 226 links locais conferidos antes desta entrada; sem dados privados.
- Consulta de materiais no addon real, processo isolado e sem mundo dos jogadores. Não testa a obtenção/economia de cada ingrediente.
- R32 nativa/carga de 24/11 é evidência histórica com bots; não é repetida nem ampliada para H1/cliente público.

A conferência final também corrigiu o exemplo completo dos Alquimistas: seus dois compartimentos físicos agora estão explicitamente ligados à lista de autorização, como na instalação privada. O teste verifica referência e flags do coletivo e do líder; a suíte local e a distribuição foram repetidas e passaram. Isso corrige o candidato, sem instalar no privado.

## Pendências explícitas

Interfaces reais de ID/Staff/Classes/Profissões/Northstar/Crime/Guarda/Tendas, persistência transacional dos recursos novos, build do livro, nove destinos/VFX, cofre/bancada dos Ladrões, UI L, testes de dois humanos e rollout público. Regras puras de referência não registram eventos nem movimentam inventário. Receita de ritual com farinha de ossos, datas de primeiro tributo e demais defaults estão declarados como propostas.

## Publicação e CI

A main recebeu os commits de início e consolidação; a confirmação final será pelo hash remoto do envio desta entrada. O CI global [da consolidação](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/actions/runs/46408038691) falhou por frontmatter ausente em documentos preexistentes de Sobrenatural. Os arquivos de Guildas foram conferidos separadamente; não alterar documentos de outro sistema para esconder o problema. Publicação confirmada não significa CI global aprovado.
