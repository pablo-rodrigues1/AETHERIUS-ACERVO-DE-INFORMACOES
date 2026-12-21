export interface StableConfig { slot: string; owner: string; leaseMs?: number }
export type Stable = Readonly<Required<StableConfig> & {
  session: number
  generation: number
  now: number
} & (
  | { region: string | null; status: 'stabled'; until: null }
  | { region: string; status: 'pending' | 'active'; until: number }
)>
export interface LeaseKey { slot: string; region: string; generation: number }
export type Effect = Readonly<LeaseKey & { type: 'spawn' | 'remove' }>
export type Acknowledgement = LeaseKey & {
  type: 'ack'
  outcome: 'ready' | 'rejected' | 'unavailable'
}
export type StableEvent =
  | { type: 'tick' | 'retry' }
  | { type: 'connect'; actor: string; region: string }
  | { type: 'disconnect'; session: number }
  | { type: 'summon' | 'store'; session: number; generation: number }
  | { type: 'travel'; session: number; generation: number; region: string }
  | { type: 'renew'; session: number; generation: number; until: number }
  | Acknowledgement
export type Result =
  | 'reserved' | 'expired' | 'idle' | 'resent' | 'denied' | 'connected' | 'unknown'
  | 'retired' | 'settled' | 'waiting' | 'rejected' | 'confirmed' | 'stale-session'
  | 'disconnected' | 'stale-generation' | 'occupied' | 'unchanged' | 'moved'
  | 'stored' | 'stale-deadline' | 'renewed'
export interface Outcome {
  readonly state: Stable
  readonly result: Result
  readonly effects: readonly Effect[]
}
export declare function createStable(config: StableConfig): Stable
export declare function transition(state: Stable, now: number, event: StableEvent): Outcome
