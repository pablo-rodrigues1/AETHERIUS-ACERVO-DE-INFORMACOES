export interface Role {
  readonly inherits?: readonly string[]
  readonly allow?: readonly string[]
  readonly deny?: readonly string[]
}
export interface Policy {
  can(roles: readonly string[], action: string): boolean
}
export function compilePolicy(rules: Readonly<Record<string, Role>>): Policy
