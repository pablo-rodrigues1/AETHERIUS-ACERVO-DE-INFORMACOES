export type Data = null | boolean | string | number | Data[] | { [key: string]: Data }
export type Snapshot = { schema: 1; version: number; data: Data }
export type Result = { ok: true; version: number } | { ok: false; actual: number }
export declare function openSnapshots(directory: string, options?: {maxBytes?: number}): {
  read(key: string): Snapshot | null
  write(key: string, expected: number, data: Data): Result
}
