export type Level = 'debug' | 'info' | 'warn' | 'error'
export interface LoggerOptions {
  fields?: readonly string[]
  minLevel?: Level
  now?: () => number
  sink?: (line: string) => unknown
}
export interface Logger {
  log(level: Level, event: string, details?: object): Promise<boolean>
}
export function createLogger(options?: LoggerOptions): Logger
