import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const actualRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    ring.style.display = 'block';
    dot.style.display = 'block';

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;

      // detect dark background
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const isDark = !!el?.closest('[data-dark-bg]');
      const color = isDark ? 'rgba(255,255,255,0.9)' : 'rgba(17,17,17,0.7)';
      dot.style.background = color;
      ring.style.borderColor = color;
    };

    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      actualRef.current.x = lerp(actualRef.current.x, posRef.current.x, 0.12);
      actualRef.current.y = lerp(actualRef.current.y, posRef.current.y, 0.12);
      ring.style.transform = `translate(${actualRef.current.x - 9}px, ${actualRef.current.y - 9}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    const grow = () => ring.classList.add('cursor-grow');
    const shrink = () => ring.classList.remove('cursor-grow');
    const attach = () => {
      document.querySelectorAll('a, button, [data-cursor-grow]').forEach((el) => {
        el.addEventListener('mouseenter', grow);
        el.addEventListener('mouseleave', shrink);
      });
    };
    attach();

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('mousemove', onMove);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Ring — smooth lag */}
      <div
        ref={ringRef}
        id="cursor-ring"
        style={{
          position: 'fixed',
          top: 0, left: 0,
          zIndex: 9999,
          pointerEvents: 'none',
          display: 'none',
          width: 18, height: 18,
          border: '1px solid rgba(17,17,17,0.7)',
          borderRadius: '50%',
          willChange: 'transform',
          transition: 'width 220ms ease, height 220ms ease, border-color 200ms ease',
        }}
      />
      {/* Dot — instant */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          zIndex: 9999,
          pointerEvents: 'none',
          display: 'none',
          width: 6, height: 6,
          background: 'rgba(17,17,17,0.7)',
          borderRadius: '50%',
          willChange: 'transform',
          transition: 'background 200ms ease',
        }}
      />
      <style>{`
        #cursor-ring.cursor-grow {
          width: 36px !important;
          height: 36px !important;
          border-color: rgba(17,17,17,0.35) !important;
        }
      `}</style>
    </>
  );
}
