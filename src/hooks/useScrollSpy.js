import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently most-visible in the viewport,
 * given a list of section ids. Returns the active id (or '' if none).
 */
export function useScrollSpy(ids, options = {}) {
  const { rootMargin = '-40% 0px -55% 0px', threshold = 0 } = options;
  const [activeId, setActiveId] = useState(ids[0] ?? '');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin, threshold }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, rootMargin, threshold]);

  return activeId;
}
