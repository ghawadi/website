import { useEffect, useLayoutEffect } from 'react';

/**
 * `useLayoutEffect` warns during SSR. On the server this falls back to `useEffect`
 * (which never runs); in the browser it stays synchronous before paint, which keeps
 * hydration-only updates (intro, theme icon) flash-free.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;
