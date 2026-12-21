// SPDX-License-Identifier: MIT
export interface Stack {
  readonly item: string
  readonly quantity: number
}
export interface Outcome {
  readonly id: string
  readonly weight: number
  readonly give: readonly Stack[]
}
declare const compiled: unique symbol
export interface LootTable {
  readonly [compiled]: true
  readonly tickets: number
  readonly entries: readonly Outcome[]
}
export interface Yield {
  readonly item: string
  readonly chance: number
  readonly mean: number
}
export function compileLoot(rows: readonly Outcome[]): LootTable
export function describeLoot(table: LootTable): readonly Yield[]
export function drawLoot(table: LootTable, pick: (upperExclusive: number) => number): Outcome
