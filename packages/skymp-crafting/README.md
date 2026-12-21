# skymp-crafting

[Português](README.pt-BR.md) · MIT · ESM · Node.js ≥22.14

Compile trusted recipes at startup. For each request, derive all costs and outputs from the server's copy of the catalog. The result is a plan with no side effects. The application decides whether to commit it.

Run `node --test` here. Save this as `try.mjs` next to `index.js` and run `node try.mjs`.

```js
import { compileBook, planCraft } from './index.js'

const book = compileBook([{
  id: 'fold', maxBatch: 4,
  take: [{ item: 'sheet', quantity: 2 }],
  give: [{ item: 'card', quantity: 1 }],
  fee: 3, xp: 5
}])
const plan = planCraft(book, 'fold', 2)
console.log(plan.take[0].quantity, plan.give[0].quantity, plan.fee, plan.xp) // 4 2 6 10
```

## API

`compileBook(recipes)` requires a nonempty array of recipes. The return value exposes frozen `ids` for discovery. The lookup table belongs to the module instance. After loading a catalog from JSON pass it through the compiler again. Hold onto the last valid book if a reload fails.

| Field | Validation |
| --- | --- |
| `id`, `item` | Case-sensitive ASCII keys of 1–64 letters, digits or `_.:-`. Start with a letter or digit. |
| `take`, `give` | Both nonempty. Positive safe integer quantities, one row per item per list. |
| `fee`, `xp` | Required nonnegative safe integers per unit. Zero disables a charge or grant. |
| `maxBatch` | Positive safe integer. Every product at this limit must be safe. |

`planCraft(book, recipeId, count = 1)` returns a frozen `{ take, give, fee, xp }` scaled by count. A count must be a positive safe integer no larger than the recipe limit. A malformed ID or missing book raises `TypeError`. Unknown recipes, duplicates, invalid numbers and oversized batches raise `RangeError`. Planning scans the stacks of one recipe, regardless of batch size.

## Integration

Validate request size, actor permissions, location, workstation access and catalog revision before use. A batch represents one simultaneous exchange. Require all costs before delivering anything, including returned tools. Skip zero-value payments and XP grants. Commit the four effects and a receipt together. The planner cannot detect a profitable cycle across recipes or guarantee that the player has the necessary materials. Test your catalog against your economic assumptions.

Run `node examples/workshop/demo.js` from the repository root for a working composition.
