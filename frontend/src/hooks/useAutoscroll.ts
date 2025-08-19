import { useEffect, RefObject } from "react";

export function useAutoscroll(ref: RefObject<HTMLElement>, deps: unknown[] = []): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
