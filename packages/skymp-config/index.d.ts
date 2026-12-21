export type Rule =
  | { type: 'integer', min?: number, max?: number, default?: number }
  | { type: 'boolean', default?: boolean }
  | { type: 'string', default?: string }
  | { type: 'enum', values: readonly string[], default?: string }
type Value<R> = R extends { type: 'integer' } ? number :
  R extends { type: 'boolean' } ? boolean :
  R extends { type: 'enum', values: readonly (infer V)[] } ? V : string
export type Parsed<S extends Record<string, Rule>> = {
  readonly [K in keyof S]: Value<S[K]>
}
export function parseConfig<const S extends Record<string, Rule>>(
  schema: S, source: Readonly<Record<string, string | undefined>>, prefix?: string
): Parsed<S>
