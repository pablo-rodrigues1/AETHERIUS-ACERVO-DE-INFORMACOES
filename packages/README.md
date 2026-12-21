# Reusable server libraries

[Português](README.pt-BR.md) · [Architecture](../20-architecture/README.md) · [Export](../tools/README.md)

The 23 standalone JavaScript libraries use ESM and ship TypeScript declarations. Both the [welcome](../templates/skymp-server-starter/README.md) and [patrol](../templates/skymp-patrol/README.md) templates use CommonJS for the GameMode loader. Choose a [lab](../examples/README.md) to combine modules. Names under `@aetherius-labs` identify local packages. No public registry is needed.

| Directory | Entry point | Use |
|---|---|---|
| [skymp-config](skymp-config/README.md) | `parseConfig` | Parse typed service settings |
| [skymp-event-bus](skymp-event-bus/README.md) | `EventBus` | Deliver events to asynchronous listeners |
| [skymp-state-manager](skymp-state-manager/README.md) | `StateManager` | Detect conflicting in-memory edits |
| [skymp-logger](skymp-logger/README.md) | `createLogger` | Log only allowed fields |
| [skymp-permissions](skymp-permissions/README.md) | `compilePolicy` | Resolve role grants and denials |
| [skymp-inventory](skymp-inventory/README.md) | `exchange` | Check inputs, outputs and capacity |
| [skymp-economy](skymp-economy/README.md) | `transfer` | Transfer integer units between accounts |
| [skymp-crafting](skymp-crafting/README.md) | `planCraft` | Compute the inputs and outputs of one batch |
| [skymp-progression](skymp-progression/README.md) | `grantXp` | Apply XP to cumulative thresholds |
| [skymp-persistence](skymp-persistence/README.md) | `openSnapshots` | Store and reopen versioned JSON snapshots |
| [skymp-test-kit](skymp-test-kit/README.md) | `timeline` | Simulate delay, duplication and loss |
| [skymp-ui-bridge](skymp-ui-bridge/README.md) | `createChannel` | Validate UI messages per session |
| [skymp-attributes](skymp-attributes/README.md) | `evaluateAttribute` | Compose flat bonuses, percentages and caps |
| [skymp-effects](skymp-effects/README.md) | `createEffects` | Resolve priorities, expiry, suppression and removal |
| [skymp-durability](skymp-durability/README.md) | `createTool` | Track wear, repairs and tool ownership |
| [skymp-harvesting](skymp-harvesting/README.md) | `createNode` | Reserve slots, harvest and replenish a resource |
| [skymp-encounters](skymp-encounters/README.md) | `planEncounter` | Allocate an encounter budget by enemy type and biome |
| [skymp-loot](skymp-loot/README.md) | `compileLoot` | Weight outcomes and compute chances and mean quantities |
| [skymp-guilds](skymp-guilds/README.md) | `createGuild` | Manage roles, succession and spending approvals |
| [skymp-tenancy](skymp-tenancy/README.md) | `createTenancy` | Separate entry, storage and ownership rights |
| [skymp-mail](skymp-mail/README.md) | `createPostOffice` | Format, route and collect mail by recipient |
| [skymp-market](skymp-market/README.md) | `openMarket` | Settle partial purchases and redeliver events in SQLite |
| [skymp-mounts](skymp-mounts/README.md) | `createStable` | Coordinate mount sessions, generations and expiry |

## Use a single module

From the clone root enter `packages/skymp-inventory` and run the first two commands. Note the path of the archive. In a separate Node project run `npm install --offline --ignore-scripts /path/to/file.tgz` with the actual archive path. Run the last command below from that consumer project.

```sh
node --test
npm pack --ignore-scripts --pack-destination ..
```

```sh
node --input-type=module -e "import {createInventory} from '@aetherius-labs/skymp-inventory'; console.log(createInventory(5))"
```

Expect capacity 5 and an empty list. For the actual game, review the [loader](../09-server-development/README.md) and bundle your adapter into a self-contained entry point. The domain libraries do not know the SkyMP session.
