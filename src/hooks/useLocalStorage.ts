import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type StorageStatus = 'loaded' | 'seeded' | 'invalid' | 'unavailable';

const probeStorage = (): boolean => {
  try {
    const key = '__fah_storage_probe__';
    window.localStorage.setItem(key, '1');
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
};

/**
 * Persists a value in LocalStorage, surviving malformed JSON, blocked storage and
 * schema drift through an optional normaliser. The normaliser returns null when
 * the stored value cannot be used, in which case demonstration data is restored.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  normalise?: (value: unknown) => T | null,
) {
  const storageAvailable = useMemo(probeStorage, []);
  const initial = useRef<{ value: T; status: StorageStatus } | null>(null);

  if (initial.current === null) {
    if (!storageAvailable) {
      initial.current = { value: initialValue, status: 'unavailable' };
    } else {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) {
          initial.current = { value: initialValue, status: 'seeded' };
        } else {
          const parsed: unknown = JSON.parse(raw);
          const resolved = normalise ? normalise(parsed) : (parsed as T);
          initial.current = resolved
            ? { value: resolved, status: 'loaded' }
            : { value: initialValue, status: 'invalid' };
        }
      } catch {
        initial.current = { value: initialValue, status: 'invalid' };
      }
    }
  }

  const [value, setValue] = useState<T>(initial.current?.value ?? initialValue);
  const [status, setStatus] = useState<StorageStatus>(initial.current?.status ?? 'seeded');

  useEffect(() => {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      setStatus('unavailable');
    }
  }, [key, value, storageAvailable]);

  const resetValue = useCallback(
    (next: T) => {
      setValue(next);
      if (!storageAvailable) return;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
        setStatus('loaded');
      } catch {
        setStatus('unavailable');
      }
    },
    [key, storageAvailable],
  );

  return { value, setValue, status, storageAvailable, resetValue };
}
