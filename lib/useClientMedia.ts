'use client';
// components/lib-hook or inline in useClientMedia.ts — let's add useIsDesktop900 hook!
import { useSyncExternalStore } from 'react';

function createMediaHook(query: string, serverFallback: boolean) {
  return function useMedia() {
    return useSyncExternalStore(
      (callback) => {
        if (typeof window === 'undefined') return () => {};
        const mq = window.matchMedia(query);
        mq.addEventListener('change', callback);
        return () => mq.removeEventListener('change', callback);
      },
      () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : serverFallback),
      () => serverFallback
    );
  };
}

export const usePrefersReducedMotion = createMediaHook('(prefers-reduced-motion: reduce)', false);
export const useIsDesktop = createMediaHook('(min-width: 768px)', true);
export const useIsDesktop900 = createMediaHook('(min-width: 900px)', true);
export const useHasFinePointer = createMediaHook('(pointer: fine)', false);
