export interface Limit {
  readonly group: string
  readonly slots: number
}
export interface Identity {
  readonly id: string
  readonly source: string
  readonly group: string
}
export interface Grant extends Identity {
  readonly priority: number
  readonly durationMs: number
}
export interface Effect extends Identity {
  readonly priority: number
  readonly until: number
}
export interface Effects {
  readonly now: number
  readonly limits: readonly Limit[]
  readonly rows: readonly Effect[]
}
export type Filter = {
  [K in keyof Identity]: Pick<Identity, K> & Partial<Omit<Identity, K>>
}[keyof Identity]
export declare function createEffects(limits: readonly Limit[], now?: number): Effects
export declare function applyEffect(state: Effects, grant: Grant): Effects
export declare function advanceTo(state: Effects, timeMs: number): Effects
export declare function dispel(state: Effects, filter: Filter): Effects
export declare function selectEffects(state: Effects): {
  readonly active: readonly Effect[]
  readonly suppressed: readonly Effect[]
}
