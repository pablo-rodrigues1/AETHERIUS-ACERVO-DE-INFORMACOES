// SPDX-License-Identifier: MIT
export interface NodeRules {
  readonly capacity: number
  readonly slots: number
  readonly quota: number
  readonly cycleMs: number
  readonly workMs: number
  readonly graceMs: number
  readonly cooldownMs: number
}
export interface Ticket {
  readonly id: number
  readonly actor: string
  readonly readyAt: number
  readonly expiresAt: number
}
declare const issued: unique symbol
export interface HarvestNode {
  readonly [issued]: true
  readonly rules: NodeRules
  readonly now: number
  readonly resetAt: number
  readonly stock: number
  readonly sequence: number
  readonly tickets: readonly Ticket[]
  readonly usage: readonly Readonly<{ actor: string, count: number }>[]
  readonly rest: readonly Readonly<{ actor: string, until: number }>[]
}
export function createNode(options: NodeRules, start?: number): HarvestNode
export function advanceNode(node: HarvestNode, now: number): HarvestNode
export function reserve(node: HarvestNode, actor: string, now: number): Readonly<{node: HarvestNode, ticket: Ticket}>
export function cancel(node: HarvestNode, actor: string, ticketId: number, now: number): HarvestNode
export function harvest(node: HarvestNode, actor: string, ticketId: number, now: number): HarvestNode
