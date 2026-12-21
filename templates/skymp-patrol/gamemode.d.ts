export interface Route {
  id:string
  cell:string
  radius:number
  points:readonly (readonly [number,number,number])[]
}
export interface Progress { route:string; step:number; total:number }
export type Outcome = 'rejected'|'inactive'|'conflict'|'complete'|'bad-location'|'outside'|'finished'|'advanced'|'unavailable'
export interface Host {
  makeProperty(key:string, options:{
    isVisibleByOwner:boolean; isVisibleByNeighbors:boolean
    updateOwner:string; updateNeighbor:string
  }):void
  makeEventSource(key:string, source:string):void
  get(actor:number, key:string):unknown
  set(actor:number, key:string, value:Progress):void
  _labPatrol?:(actor:number, ...payload:unknown[])=>boolean
}
export function install(mp:Host, route?:Route):(actor:number,...payload:unknown[])=>Outcome
