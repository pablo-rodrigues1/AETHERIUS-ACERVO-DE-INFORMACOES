export interface Bounds {
  readonly base: number
  readonly min: number
  readonly max: number
}
export interface Modifier {
  readonly id: string
  readonly flat?: number
  readonly bps?: number
}
export interface AttributeReport extends Bounds {
  readonly terms: readonly Required<Modifier>[]
  readonly flat: number
  readonly bps: number
  readonly adjusted: number
  readonly raw: number
  readonly cappedBy: 'min' | 'max' | null
  readonly value: number
}
export declare function evaluateAttribute(bounds: Bounds, modifiers?: readonly Modifier[]): AttributeReport
