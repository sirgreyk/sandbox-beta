import type { AnyFn, Milliseconds } from "../types";

export function debounce<F extends AnyFn>(fn: F, wait: Milliseconds) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const debounced = (...args: Parameters<F>): void => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };

  debounced.cancel = () => {
    if (timer) clearTimeout(timer);
    timer = undefined;
  };

  return debounced;
}
