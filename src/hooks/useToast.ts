import { useCallback, useEffect, useRef, useState } from 'react';
import type { ToastItem, ToastType } from '../types';

const MAX_VISIBLE_TOASTS = 5;

const DEFAULT_DURATIONS: Record<ToastType, number> = {
  info: 3600,
  success: 3600,
  celebration: 4800,
  error: 5200,
};

export type ShowToastInput = Omit<ToastItem, 'id'> & { id?: string };

export interface UseToastResult {
  toasts: ToastItem[];
  celebrationCount: number;
  showToast: (input: ShowToastInput) => string;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
}

export function useToast(): UseToastResult {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [celebrationCount, setCelebrationCount] = useState<number>(0);
  const timersRef = useRef<Map<string, number>>(new Map());
  const counterRef = useRef<number>(0);

  const clearTimer = useCallback((id: string) => {
    const timerId = timersRef.current.get(id);
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      timersRef.current.delete(id);
    }
  }, []);

  const dismissToast = useCallback(
    (id: string) => {
      clearTimer(id);
      setToasts((prev) => prev.filter((item) => item.id !== id));
    },
    [clearTimer],
  );

  const clearToasts = useCallback(() => {
    for (const timerId of timersRef.current.values()) {
      window.clearTimeout(timerId);
    }
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const showToast = useCallback(
    (input: ShowToastInput): string => {
      counterRef.current += 1;
      const id = input.id ?? `toast-${Date.now()}-${counterRef.current}`;
      const duration = input.duration ?? DEFAULT_DURATIONS[input.type];
      const nextToast: ToastItem = {
        ...input,
        id,
        duration,
      };

      clearTimer(id);

      setToasts((prev) => {
        const filtered = prev.filter((item) => item.id !== id);
        const combined = [...filtered, nextToast];
        if (combined.length > MAX_VISIBLE_TOASTS) {
          const evicted = combined.slice(0, combined.length - MAX_VISIBLE_TOASTS);
          for (const item of evicted) {
            clearTimer(item.id);
          }
          return combined.slice(combined.length - MAX_VISIBLE_TOASTS);
        }
        return combined;
      });

      if (input.type === 'celebration') {
        setCelebrationCount((count) => count + 1);
      }

      if (duration > 0 && typeof window !== 'undefined') {
        const timerId = window.setTimeout(() => {
          timersRef.current.delete(id);
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, duration);
        timersRef.current.set(id, timerId);
      }

      return id;
    },
    [clearTimer],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timerId of timers.values()) {
        window.clearTimeout(timerId);
      }
      timers.clear();
    };
  }, []);

  return {
    toasts,
    celebrationCount,
    showToast,
    dismissToast,
    clearToasts,
  };
}
