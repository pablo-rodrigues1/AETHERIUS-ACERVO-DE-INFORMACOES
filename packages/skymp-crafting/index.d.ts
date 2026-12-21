// SPDX-License-Identifier: MIT
declare const compiled: unique symbol
export interface Book {
  readonly [compiled]: true
  readonly ids: readonly string[]
}
export interface Stack {
  readonly item: string
  readonly quantity: number
}
export interface Plan {
  readonly take: readonly Stack[]
  readonly give: readonly Stack[]
  readonly fee: number
  readonly xp: number
}
export interface Recipe extends Plan {
  readonly id: string
  readonly maxBatch: number
}
export function compileBook(recipes: readonly Recipe[]): Book
export function planCraft(book: Book, recipeId: string, count?: number): Plan
