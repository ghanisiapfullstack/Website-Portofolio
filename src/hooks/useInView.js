import { useEffect, useRef, useState } from 'react';

/**
 * Returns whether a referenced element has entered the viewport.
 * Useful for triggering enter animations once an element scrolls into view.
 */
export function useInView(options = {}) {
  const { rootMargin = '0px 0px -10% 0px', threshold = 0.15, once = true } =
    options;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once]);

  return [ref, inView];
}
