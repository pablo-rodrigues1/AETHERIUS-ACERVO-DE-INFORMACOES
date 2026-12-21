# Bibliotecas reutilizáveis para servidores

[English](README.md) · [Arquitetura](../20-architecture/README.pt-BR.md) · [Exportação](../tools/README.pt-BR.md)

Os doze módulos são independentes, em JavaScript ESM, com declarações TypeScript. O [projeto inicial](../templates/skymp-server-starter/README.pt-BR.md) é CommonJS por causa do carregador do GameMode. Os nomes no escopo `@aetherius-labs` identificam pacotes locais. Nenhum registro público é necessário.

| Diretório | Entrada | Uso |
|---|---|---|
| [skymp-config](skymp-config/README.pt-BR.md) | `parseConfig` | Configurar serviços com valores validados |
| [skymp-event-bus](skymp-event-bus/README.pt-BR.md) | `EventBus` | Entregar eventos a ouvintes assíncronos |
| [skymp-state-manager](skymp-state-manager/README.pt-BR.md) | `StateManager` | Detectar conflitos de revisão em memória |
| [skymp-logger](skymp-logger/README.pt-BR.md) | `createLogger` | Registrar eventos com campos permitidos |
| [skymp-permissions](skymp-permissions/README.pt-BR.md) | `compilePolicy` | Resolver permissões de cargos e negativas |
| [skymp-inventory](skymp-inventory/README.pt-BR.md) | `exchange` | Conferir consumo, entrega e capacidade |
| [skymp-economy](skymp-economy/README.pt-BR.md) | `transfer` | Transferir unidades inteiras entre contas |
| [skymp-crafting](skymp-crafting/README.pt-BR.md) | `planCraft` | Calcular consumo e resultado por lote |
| [skymp-progression](skymp-progression/README.pt-BR.md) | `grantXp` | Aplicar XP a uma curva cumulativa |
| [skymp-persistence](skymp-persistence/README.pt-BR.md) | `openSnapshots` | Gravar e reler estados locais por versão |
| [skymp-test-kit](skymp-test-kit/README.pt-BR.md) | `timeline` | Simular atrasos, duplicações e perdas |
| [skymp-ui-bridge](skymp-ui-bridge/README.pt-BR.md) | `createChannel` | Validar mensagens de interface por sessão |

## Usar apenas um módulo

Na raiz do clone, entre em `packages/skymp-inventory` e execute os comandos abaixo. Salve a localização do arquivo gerado. Em um projeto Node independente, execute `npm install --offline --ignore-scripts /caminho/do/arquivo.tgz`, apontando para o arquivo real. O último comando abaixo é para a pasta desse projeto consumidor.

```sh
node --test
npm pack --ignore-scripts --pack-destination ..
```

```sh
node --input-type=module -e "import {createInventory} from '@aetherius-labs/skymp-inventory'; console.log(createInventory(5))"
```

A saída mostra capacidade 5 e uma lista vazia. Para integrar com o jogo, confira o [carregador](../09-server-development/README.pt-BR.md) e empacote o adaptador em uma entrada autocontida. As bibliotecas de domínio não conhecem a sessão SkyMP.
