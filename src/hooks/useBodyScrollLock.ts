import { useEffect } from 'react';

let activeScrollLocks = 0;
let savedOverflow = '';

export function useBodyScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked || typeof document === 'undefined') {
      return;
    }

    if (activeScrollLocks === 0) {
      const current = document.body.style.overflow;
      savedOverflow = current === 'hidden' ? '' : current;
      document.body.style.overflow = 'hidden';
    }
    activeScrollLocks += 1;

    return () => {
      activeScrollLocks = Math.max(0, activeScrollLocks - 1);
      if (activeScrollLocks === 0) {
        document.body.style.overflow = savedOverflow;
      }
    };
  }, [isLocked]);
}
