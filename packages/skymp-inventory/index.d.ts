// SPDX-License-Identifier: MIT
export interface Stack {
  readonly item: string
  readonly quantity: number
}
export interface Inventory {
  readonly capacity: number
  readonly items: readonly Stack[]
}
export interface Exchange {
  readonly take?: readonly Stack[]
  readonly give?: readonly Stack[]
}
export function createInventory(capacity: number, items?: readonly Stack[]): Inventory
export function countItem(inventory: Inventory, item: string): number
export function exchange(inventory: Inventory, change: Exchange): Inventory
