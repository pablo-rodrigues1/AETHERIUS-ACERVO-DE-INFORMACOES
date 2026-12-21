# 18 · Publicação e recuperação do servidor

[Português](README.pt-BR.md) · [English](README.md)

Trate binário do servidor, modo de jogo, cliente compatível, ordem de mods, esquema de configuração e migração como uma única versão testada. Este procedimento serve para um ambiente genérico administrado pelo operador. Consulte o [guia de instalação](../08-getting-started/README.pt-BR.md) para os artefatos compatíveis do projeto original. Execute os exercícios Node.js separadamente de qualquer runtime embutido.

## Monte o registro de versão

Use o mesmo artefato imutável na homologação e em produção. Mantenha um manifesto versionado ao lado. As entradas abaixo descrevem apenas o exercício local. Substitua cada valor de exemplo antes da aprovação e registre a identificação real da compilação e o resumo de cada arquivo.

```json
{
  "release": "storage-drill-1",
  "entry": "examples/storage/demo.js",
  "inputs": ["examples/storage/ledger.js"],
  "schema": { "from": [0, 1], "to": 1 },
  "smoke": "node examples/storage/demo.js"
}
```

Na raiz do projeto em Linux, compare cada resumo com um registro de compilação confiável.

```sh
sha256sum examples/storage/demo.js examples/storage/ledger.js
```

No Windows use PowerShell. Maiúsculas e minúsculas não mudam o valor hexadecimal. A correspondência do resumo sozinha não comprova quem produziu a versão.

```powershell
Get-FileHash -Algorithm SHA256 -Path examples/storage/demo.js,examples/storage/ledger.js
```

## Roteiro de implantação

1. Na integração contínua, use Node.js compatível, execute as verificações do repositório e empacote apenas arquivos revisados. Mantenha credenciais de publicação fora dos testes de pull requests. Registre sistema, runtime, ordem de mods, versões dos binários e dependências travadas.
2. Prepare os executáveis em novo diretório versionado. Mantenha dados, segredos, logs e backups separados. Defina diretório de trabalho, caminho absoluto de entrada e conta de serviço no supervisor do host. Confira maiúsculas nos nomes de arquivo no Linux e use aspas em caminhos com espaços no Windows. Verifique permissões com a identidade real do serviço.
3. Inicie uma instância isolada com identidades sintéticas e diretório de dados separado. Confira processo ativo, dependências prontas, compatibilidade do esquema, primeira conexão e persistência após reinício. Um processo pode estar em execução antes de estar pronto para comandos.
4. Na janela anunciada, suspenda novas operações, conclua as pendentes e faça uma cópia de recuperação verificada. Pare o gravador antigo antes de habilitar o novo. Execute a migração uma vez. Inicie a versão candidata com entrada restrita e repita as verificações.
5. Reabra gradualmente. Compare recusas, latência, idade da fila, espaço em disco e reconexões com a [linha de base](../17-performance/README.pt-BR.md). Diante de inconsistência ou cliente incompatível, restrinja a entrada e registre a última revisão confirmada.

Em serviços compatíveis com contêineres, use volume nomeado para dados mutáveis, verificações explícitas de saúde e dependências de prontidão. Guarde cópias fora do volume e do host de implantação. Parar o contêiner não comprova que os dados são restauráveis. Valide os binários nativos no sistema e arquitetura de destino antes de escolher a imagem.

## Ensaio de recuperação e decisão de reversão

```sh
node examples/storage/demo.js
node --test examples/storage/storage.test.js
```

O ensaio restaura total 7 enquanto o original avançou para 5. A mudança de duas unidades demonstra a exposição entre backup e interrupção. Defina o intervalo máximo aceitável de perda (RPO) e a meta de tempo para recuperar o serviço (RTO). Registre idade da cópia no momento da interrupção, tempo até verificar leituras e escritas e operações ausentes. Confira as duas metas após um ensaio cronometrado.

Quando o executável anterior ainda aceitar o novo esquema, reverta o código e preserve o estado compatível mais recente. Caso contrário, preserve os arquivos atuais, restaure uma cópia verificada em diretório novo, concilie gravações posteriores e só então aponte o serviço parado para aquele diretório. Nunca rode os dois gravadores sobre a mesma cópia de recuperação. Confira [integridade do banco](../13-database/README.pt-BR.md), permissões e uma reconexão antes de reabrir.

[Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash) · [Docker volumes](https://docs.docker.com/engine/storage/volumes/) · [Compose readiness](https://docs.docker.com/compose/how-tos/startup-order/) · [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use) · [SQLite snapshots](https://sqlite.org/lang_vacuum.html)
