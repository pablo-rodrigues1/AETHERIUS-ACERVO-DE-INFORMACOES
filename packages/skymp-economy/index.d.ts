// SPDX-License-Identifier: MIT
export interface Account {
  readonly id: string
  readonly balance: number
}
export interface Ledger {
  readonly accounts: readonly Account[]
}
export interface Transfer {
  readonly from: string
  readonly to: string
  readonly amount: number
}
export function createLedger(accounts: readonly Account[]): Ledger
export function balanceOf(ledger: Ledger, id: string): number
export function transfer(ledger: Ledger, payment: Transfer): Ledger
