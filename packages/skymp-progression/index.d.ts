// SPDX-License-Identifier: MIT
declare const validated: unique symbol
export type Track = readonly number[] & { readonly [validated]: true }
export interface Grant {
  readonly xp: number
  readonly previousLevel: number
  readonly level: number
  readonly untilNext: number | null
}
export function createTrack(thresholds: readonly number[]): Track
export function levelAt(track: Track, xp: number): number
export function grantXp(track: Track, xp: number, points: number): Grant
