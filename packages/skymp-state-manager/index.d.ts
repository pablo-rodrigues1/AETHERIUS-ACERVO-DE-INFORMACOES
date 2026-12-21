export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
export interface Snapshot<T> {
  readonly revision: number
  value: T
}
export class ConflictError extends Error {
  constructor(expected: number, actual: number)
  readonly expected: number
  readonly actual: number
}
export class StateManager<T = Json> {
  readonly size: number
  read(key: string): Snapshot<T> | undefined
  write(key: string, expected: number, value: T): number
  remove(key: string, expected: number): boolean
}
