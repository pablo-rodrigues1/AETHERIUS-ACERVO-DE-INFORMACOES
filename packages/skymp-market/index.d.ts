export interface Stack { sku: string; qty: number }
export interface Member { actor: string; credits: number; capacity: number; goods: readonly Stack[] }
export type Command =
  | { kind: 'list'; request: string; sku: string; qty: number; unit: number }
  | { kind: 'buy'; request: string; listing: string; revision: number; qty: number }
  | { kind: 'cancel'; request: string; listing: string; revision: number }
export interface Result {
  listing: string
  revision: number
  remaining: number
  state: 'open' | 'sold' | 'cancelled'
  total: number
}
export interface Market {
  read(actor: string): Omit<Member,'goods'> & { goods: (Stack & { reserved: number })[] }
  listings(): { id: string; sku: string; unit: number; remaining: number; revision: number }[]
  execute(actor: string, command: Command): Result & { replay: boolean }
  pending(limit?: number): (Result & { id: number })[]
  acknowledge(id: number): boolean
  close(): void
}
export declare function openMarket(file: string, seed?: readonly Member[]): Market
