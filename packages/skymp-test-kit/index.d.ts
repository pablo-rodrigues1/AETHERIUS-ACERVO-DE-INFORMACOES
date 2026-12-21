export interface Delivery<T> { at: number; id: number; body: T }
export interface Timeline<T> {
  readonly now: number
  readonly pending: number
  send(body: T, delays?: readonly number[]): number[]
  advance(ms: number): Delivery<T>[]
  cancel(id: number): boolean
}
export declare function timeline<T = unknown>(options?: { start?: number; capacity?: number }): Timeline<T>
