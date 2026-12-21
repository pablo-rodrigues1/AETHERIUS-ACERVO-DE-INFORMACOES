export type Outcome = 'rejected' | 'inactive' | 'unchanged' | 'conflict' | 'written' | 'unavailable';
export type OnWelcome = (actorId: number, ...payload: unknown[]) => Outcome;

export interface Host {
  get(id: number, key: string): unknown;
  set(id: number, key: string, value: string): void;
  makeProperty(key: string, options: {
    isVisibleByOwner: boolean;
    isVisibleByNeighbors: boolean;
    updateOwner: string;
    updateNeighbor: string;
  }): void;
  makeEventSource(name: string, source: string): void;
  _labWelcome?: (actorId: number, ...payload: unknown[]) => boolean;
}

export function install(host: Host, options?: { revision?: number; message?: string }): OnWelcome;
