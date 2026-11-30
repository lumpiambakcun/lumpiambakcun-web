import { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_RESET_MS = 2500;

export function useTransientState<T>(idle: T, resetMs = DEFAULT_RESET_MS) {
  const [value, setValue] = useState(idle);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const flash = useCallback(
    (next: T) => {
      setValue(next);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setValue(idle), resetMs);
    },
    [idle, resetMs],
  );

  return [value, flash] as const;
}
