declare const validated: unique symbol

export type Access = 'visit' | 'store'

export interface Key {
  readonly holder: string
  /** Exclusive deadline, in server milliseconds. */
  readonly until: number
  readonly store: boolean
}

export interface Tenancy {
  readonly [validated]: true
  readonly house: string
  readonly owner: string
  readonly revision: number
  readonly changedAt: number
  readonly keys: readonly Key[]
}

export type TenancyCommand =
  | ({ readonly kind: 'grant' } & Key)
  | { readonly kind: 'transfer' | 'revoke'; readonly holder: string }

export function createTenancy(house: string, owner: string): Tenancy
export function canUse(state: Tenancy, actor: string, action: Access, now: number): boolean
export function updateTenancy(state: Tenancy, actor: string, expected: number, now: number, command: TenancyCommand): Tenancy
