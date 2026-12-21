// SPDX-License-Identifier: MIT
export interface Kind {
  readonly id: string
  readonly cost: number
  readonly limit: number
  readonly biomes: readonly string[]
}
export interface Room {
  readonly biome: string
  readonly budget: number
  readonly slots: number
}
export interface Allocation {
  readonly id: string
  readonly cost: number
  readonly quantity: number
}
export interface Plan {
  readonly biome: string
  readonly spent: number
  readonly left: number
  readonly count: number
  readonly members: readonly Allocation[]
}
export function planEncounter(catalog: readonly Kind[], room: Room): Plan
