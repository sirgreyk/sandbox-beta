import type { RetryOptions } from "../types";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function retry<T>(
  task: () => Promise<T>,
  { attempts, delay, backoff = 2, onRetry }: RetryOptions,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await task();
    } catch (err) {
      lastError = err;
      if (attempt === attempts) break;
      onRetry?.(err, attempt);
      await sleep(delay * backoff ** (attempt - 1));
    }
  }
  throw lastError;
}
