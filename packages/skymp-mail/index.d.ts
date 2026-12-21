// SPDX-License-Identifier: MIT
export interface Profile {
  readonly id: string
  readonly name: string
  readonly station: string
  readonly courier?: boolean
}
export type Body = readonly (readonly { readonly text: string; readonly bold?: boolean }[])[]
export type NormalizedBody = { text: string; bold: boolean }[][]
export type Status = 'queued' | 'carried' | 'waiting' | 'received' | 'returned' | 'recovered'
export type Command =
  | { kind: 'send'; request: string; to: string; signed: boolean; body: Body }
  | { kind: 'take' | 'release' | 'deliver' | 'return' | 'collect'
      request: string; id: string; version: number }
export interface Receipt { id: string; version: number; status: Status }
export interface PostOffice {
  dispatch(actorId: string, command: Command): Receipt
  routes(actorId: string): (Receipt & { station: string })[]
  mailbox(actorId: string): (Receipt & { box: 'in' | 'out' })[]
  read(actorId: string, id: string): Receipt & { signature: string | null; body: NormalizedBody }
}
export declare function normalizeBody(body: Body): NormalizedBody
export declare function createPostOffice(directory: readonly Profile[]): PostOffice
