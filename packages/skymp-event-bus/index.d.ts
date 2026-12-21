export interface SubscriptionOptions {
  once?: boolean
  signal?: AbortSignal
}
export class EventBus<Events extends object = Record<string, unknown>> {
  on<K extends keyof Events & string>(
    name: K, handler: (payload: Events[K]) => unknown, options?: SubscriptionOptions
  ): () => boolean
  count(name: keyof Events & string): number
  emit<K extends keyof Events & string>(name: K, payload: Events[K]): Promise<number>
}
