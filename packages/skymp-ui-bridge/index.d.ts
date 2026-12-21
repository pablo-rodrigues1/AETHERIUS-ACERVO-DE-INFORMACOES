// SPDX-License-Identifier: MIT
export declare const EVENT_NAME: 'skymp-lab:snapshot';
export declare const MAX_UNITS: 8192;
export type Rejection = 'type' | 'size' | 'json' | 'shape' | 'version' | 'channel' | 'stale' | 'payload';
export type Result<T> = { ok: true; seq: number; data: T } | { ok: false; reason: Rejection };
export interface Channel<T> {
  encode(seq: number, data: T): string;
  receive(wire: unknown): Result<T>;
}
export declare function createChannel<T>(channel: string, guard: (data: unknown) => data is T): Channel<T>;
export declare function createChannel<T = unknown>(channel: string, guard: (data: unknown) => boolean): Channel<T>;
export declare function browserScript(wire: string): string;
