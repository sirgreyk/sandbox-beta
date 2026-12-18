export type Milliseconds = number;

export interface RetryOptions {
  attempts: number;
  delay: Milliseconds;
  /** Multiply delay by this factor after every failure. */
  backoff?: number;
  onRetry?: (error: unknown, attempt: number) => void;
}

export type AnyFn<A extends unknown[] = any[], R = unknown> = (...args: A) => R;
