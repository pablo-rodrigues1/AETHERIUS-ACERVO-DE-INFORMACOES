// SPDX-License-Identifier: MIT
const validId = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,63}$/
const catalogs = new WeakMap()

function key(value) {
  if (typeof value !== 'string' || !validId.test(value)) throw new TypeError('INVALID_ID')
  return value
}

function integer(value, minimum = 1) {
  if (!Number.isSafeInteger(value) || value < minimum) throw new RangeError('INVALID_INTEGER')
  return value
}

function product(amount, count) {
  const result = amount * count
  if (!Number.isSafeInteger(result)) throw new RangeError('BATCH_OVERFLOW')
  return result
}

function ingredients(rows, count) {
  if (!Array.isArray(rows) || rows.length === 0) throw new TypeError('EMPTY_INGREDIENTS')
  const seen = new Set()
  const scaled = []
  for (const { item, quantity } of rows) {
    if (seen.has(key(item))) throw new RangeError('DUPLICATE_ITEM')
    seen.add(item)
    scaled.push(Object.freeze({ item, quantity: product(integer(quantity), count) }))
  }
  return Object.freeze(scaled)
}

export function compileBook(recipes) {
  if (!Array.isArray(recipes) || !recipes.length) throw new TypeError('EMPTY_BOOK')
  const byId = new Map()
  for (const { id, take, give, fee, xp, maxBatch } of recipes) {
    if (byId.has(key(id))) throw new RangeError('DUPLICATE_RECIPE')
    const limit = integer(maxBatch)
    const recipe = {
      take: ingredients(take, 1),
      give: ingredients(give, 1),
      fee: integer(fee, 0),
      xp: integer(xp, 0),
      maxBatch: limit
    }
    // Refuse any catalog whose advertised maximum batch is unsafe.
    for (const stack of [...recipe.take, ...recipe.give]) product(stack.quantity, limit)
    product(recipe.fee, limit)
    product(recipe.xp, limit)
    byId.set(id, recipe)
  }
  const book = Object.freeze({ ids: Object.freeze([...byId.keys()]) })
  catalogs.set(book, byId)
  return book
}

export function planCraft(book, recipeId, count = 1) {
  const catalog = catalogs.get(book)
  if (!catalog) throw new TypeError('UNCOMPILED_BOOK')
  const recipe = catalog.get(key(recipeId))
  if (!recipe) throw new RangeError('UNKNOWN_RECIPE')
  if (integer(count) > recipe.maxBatch) throw new RangeError('BATCH_LIMIT')
  return Object.freeze({
    take: ingredients(recipe.take, count),
    give: ingredients(recipe.give, count),
    fee: product(recipe.fee, count),
    xp: product(recipe.xp, count)
  })
}
