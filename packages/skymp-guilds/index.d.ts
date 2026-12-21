declare const validated: unique symbol
export type Role = 'leader' | 'steward' | 'member'

export interface Member {
  readonly actor: string
  readonly role: Role
}

export interface Proposal {
  readonly proposal: number
  readonly author: string
  readonly target: string
  readonly amount: number
}

export interface Award extends Proposal {
  readonly approver: string
}

export interface Guild {
  readonly [validated]: true
  readonly guild: string
  readonly leader: string
  readonly revision: number
  readonly fund: number
  readonly members: readonly Member[]
  readonly pending: Proposal | null
  readonly awards: readonly Award[]
}

export type GuildCommand =
  | { readonly kind: 'admit' | 'dismiss' | 'handover'; readonly target: string }
  | { readonly kind: 'appoint'; readonly target: string; readonly role: Exclude<Role, 'leader'> }
  | { readonly kind: 'propose'; readonly target: string; readonly amount: number }
  | { readonly kind: 'authorize' | 'cancel'; readonly proposal: number }

export function createGuild(guild: string, founder: string, fund?: number): Guild
export function roleOf(state: Guild, actor: string): Role | null
export function updateGuild(state: Guild, actor: string, expected: number, command: GuildCommand): Guild
