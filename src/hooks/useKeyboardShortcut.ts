import { useEffect, useRef } from 'react';

export interface KeyboardShortcutOptions {
  key: string;
  ctrlOrMeta?: boolean;
  shift?: boolean;
  alt?: boolean;
  enabled?: boolean;
  allowInInputs?: boolean;
  preventDefault?: boolean;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  const tagName = target.tagName;
  return (
    tagName === 'INPUT' ||
    tagName === 'TEXTAREA' ||
    tagName === 'SELECT' ||
    target.isContentEditable
  );
}

export function useKeyboardShortcut(
  options: KeyboardShortcutOptions,
  handler: (event: KeyboardEvent) => void,
): void {
  const {
    key,
    ctrlOrMeta = false,
    shift = false,
    alt = false,
    enabled = true,
    allowInInputs = false,
    preventDefault = true,
  } = options;

  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    const normalizedKey = key.toLowerCase();

    const onKeyDown = (event: KeyboardEvent) => {
      if (!allowInInputs && isEditableTarget(event.target)) {
        return;
      }

      if (event.key.toLowerCase() !== normalizedKey) {
        return;
      }

      const hasCtrlOrMeta = event.ctrlKey || event.metaKey;
      if (ctrlOrMeta !== hasCtrlOrMeta) {
        return;
      }

      if (shift !== event.shiftKey) {
        return;
      }

      if (alt !== event.altKey) {
        return;
      }

      if (preventDefault) {
        event.preventDefault();
      }

      handlerRef.current(event);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [key, ctrlOrMeta, shift, alt, enabled, allowInInputs, preventDefault]);
}
