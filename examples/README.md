# Choose a system for your server

[Português](README.pt-BR.md) · [23 libraries](../packages/README.md) · [Export the kit](../tools/README.md) · [First server](../08-getting-started/README.md)

Start with a situation you want to test. Each walkthrough includes code, an observable outcome and an explanation of what the server needs to control. Characters, rules and numbers are fictional teaching material. Use the repository or export root with SQLite-enabled Node.js 22.14+.

```sh
npm run labs -- --list
npm run labs -- patrol quarry harbor
npm run labs
```

The first command lists options. The second runs three scenarios in the specified order. The last runs all 12 labs and 2 GameMode templates in separate local processes. The interface uses a simulated document. To see it in a browser, follow the [HUD guide](hud/README.md).

| Key | Open example | What to observe | Design |
| --- | --- | --- | --- |
| `patrol` | [Estuary patrol](../templates/skymp-patrol/README.md) | The tower counts only after the mill. A second character stays at the start. | [Guide](../09-server-development/patrol.md) |
| `quarry` | [Quarry and tools](quarry/README.md) | Three people share two slots. A retry preserves the tool and payment. | [Guide](../12-gameplay-engineering/quarry.md) |
| `harbor` | [Consignment market](harbor/README.md) | The board restarts after recording a sale. The buyer keeps 18 credits. | [Guide](../13-database/market.md) |
| `apothecary` | [Alchemy and attributes](apothecary/README.md) | A lens takes precedence, expires and yields to the previous one. | [Guide](../12-gameplay-engineering/effects.md) |
| `ruins` | [Dungeons and loot](ruins/README.md) | Compare three chest rolls with the expected distribution per room. | [Guide](../12-gameplay-engineering/ruins.md) |
| `commons` | [Guilds and housing](commons/README.md) | A change of leadership invalidates a temporary storage key. | [Guide](../12-gameplay-engineering/commons.md) |
| `post-office` | [Letters and couriers](post-office/README.md) | Two deposit attempts deliver one letter with two paragraphs. | [Guide](../12-gameplay-engineering/mail.md) |
| `caravan` | [Mounts across regions](caravan/README.md) | A late reply cannot revive an old mount. | [Guide](../11-networking/leases.md) |
| `welcome` | [Private notice](../templates/skymp-server-starter/README.md) | An identical notice produces no second write. | [Guide](../08-getting-started/README.md) |
| `workshop` | [Workshop](workshop/README.md) | Two kites are produced with one charge. | [Guide](../20-architecture/README.md) |
| `expedition` | [Expedition](expedition/README.md) | An expired session cannot act in combat. Each participant claims once. | [Guide](../12-gameplay-engineering/systems.md) |
| `operations` | [Admission control](operations/README.md) | A permission determines whether the gate can open. | [Guide](../20-architecture/operations.md) |
| `storage` | [Recovery](storage/README.md) | Recover the snapshot and repeat a committed request. | [Guide](../13-database/README.md) |
| `hud` | [Local HUD](hud/README.md) | The UI test rejects two messages and resets the session. | [Guide](../14-ui-development/README.md) |

## Four learning paths

1. **From materials to payment.** Run `npm run labs -- quarry workshop harbor`. Draw the inventory before harvesting, after reserving and after selling. Identify who can remove one unit at each step. The exercises have separate stores. When integrating, choose a single authority for quantities and commit the receipt with the transfer.
2. **From preparation to reward.** Run `npm run labs -- apothecary expedition ruins`. Track effect time, a returning group member and a chest claim. Then run `node examples/ruins/simulate.js 24000 73`. Changing only the seed changes observations while preserving the theoretical distribution.
3. **A town with roles.** Run `npm run labs -- commons post-office patrol`. Compare access to a home, reading a letter and advancing a patrol. A courier role permits delivery. Keep content access scoped to authorized participants even when the courier also serves as an officer.
4. **The world after an outage.** Run `npm run labs -- caravan storage harbor`. Distinguish mount generation, record revision and request key. Tabulate late events and identify which to discard or acknowledge without repeating the effect.

## Turn an example into a project

Copy the kit with [export-kit](../tools/README.md), select a single interaction and run `npm run verify` before changing code. Read the [combined TypeScript contracts](../tests/world.ts) to see the data each module expects. Write a test for your world's rule. Keep session identity, player messages and server records separate. Record your SkyMP revision and check the experience with [two test clients](../19-testing/README.md) before enabling it in a persistent world.
