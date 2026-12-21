// SPDX-License-Identifier: MIT
export interface Tool {
  readonly serial: string
  readonly owner: string
  readonly maximum: number
  readonly condition: number
  readonly revision: number
}
export function createTool(serial: string, owner: string, maximum: number): Tool
export function wear(tool: Tool, owner: string, revision: number, units: number): Tool
export function repair(tool: Tool, owner: string, revision: number, units: number): Tool
export function repairCost(tool: Tool, units: number, rate: number): number
export function transferTool(tool: Tool, owner: string, revision: number, recipient: string): Tool
