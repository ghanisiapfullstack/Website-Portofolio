import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectGallery({ title, cover, images, onClose }) {
  const allImages = cover ? [cover, ...images] : images;
  const [current, setCurrent] = useState(0);
  const overlayRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrent(c => (c + 1) % allImages.length);
      if (e.key === 'ArrowLeft') setCurrent(c => (c - 1 + allImages.length) % allImages.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [allImages.length, onClose]);

  // Close on backdrop click
  const onBackdropClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onBackdropClick}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          background: 'rgba(10,10,10,0.88)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(16px, 4vw, 48px)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} gallery`}
      >
        {/* Header */}
        <div style={{
          width: '100%',
          maxWidth: 960,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>
              Gallery
            </p>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>
              {title} <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>— {current + 1} / {allImages.length}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close gallery"
            style={{
              width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 999,
              color: '#fff',
              fontSize: 18,
              fontFamily: 'var(--font-body)',
              transition: 'background 200ms ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
          >
            ✕
          </button>
        </div>

        {/* Main image */}
        <div style={{
          width: '100%',
          maxWidth: 960,
          aspectRatio: '16/9',
          borderRadius: 12,
          overflow: 'hidden',
          background: '#1a1a1a',
          marginBottom: 16,
          position: 'relative',
        }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={allImages[current]}
              alt={`${title} screenshot ${current + 1}`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </AnimatePresence>

          {/* Prev / Next */}
          {allImages.length > 1 && (
            <>
              <button
                onClick={() => setCurrent(c => (c - 1 + allImages.length) % allImages.length)}
                aria-label="Previous screenshot"
                style={{
                  position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
                  width: 40, height: 40,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(10,10,10,0.6)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 999, color: '#fff', fontSize: 18,
                  fontFamily: 'var(--font-body)',
                  transition: 'background 200ms ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(10,10,10,0.9)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,10,10,0.6)'; }}
              >
                ←
              </button>
              <button
                onClick={() => setCurrent(c => (c + 1) % allImages.length)}
                aria-label="Next screenshot"
                style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  width: 40, height: 40,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(10,10,10,0.6)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 999, color: '#fff', fontSize: 18,
                  fontFamily: 'var(--font-body)',
                  transition: 'background 200ms ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(10,10,10,0.9)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,10,10,0.6)'; }}
              >
                →
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip */}
        {allImages.length > 1 && (
          <div style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            width: '100%',
            maxWidth: 960,
            paddingBottom: 4,
          }}>
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to screenshot ${i + 1}`}
                style={{
                  flexShrink: 0,
                  width: 72, height: 48,
                  borderRadius: 6,
                  overflow: 'hidden',
                  border: i === current
                    ? '2px solid rgba(255,255,255,0.9)'
                    : '2px solid rgba(255,255,255,0.15)',
                  background: '#1a1a1a',
                  padding: 0,
                  transition: 'border-color 200ms ease, opacity 200ms ease',
                  opacity: i === current ? 1 : 0.5,
                }}
                onMouseEnter={e => { if (i !== current) e.currentTarget.style.opacity = '0.8'; }}
                onMouseLeave={e => { if (i !== current) e.currentTarget.style.opacity = '0.5'; }}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${i + 1}`}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
