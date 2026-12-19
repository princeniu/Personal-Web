import { useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { useInViewport } from '~/hooks';
import { useHydrated } from '~/hooks/useHydrated';

const viewport = { rootMargin: '0px 0px -8% 0px', threshold: 0.05 };

// Leave the server-rendered page readable. Only stage an entrance once
// JavaScript and intersection observation are both available.
export function useReveal() {
  const ref = useRef();
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const animate = hydrated && !reduced && typeof IntersectionObserver !== 'undefined';
  const seen = useInViewport(ref, true, viewport, animate);
  return { ref, animate, visible: !animate || seen };
}
