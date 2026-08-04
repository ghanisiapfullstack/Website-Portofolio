import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects.js';
import { t } from '../utils/animation.js';
import { useWindowSize } from '../hooks/useWindowSize.js';

export default function Projects() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const [openId, setOpenId] = useState(projects[0]?.id ?? null);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  const sectionRef = useRef(null);

  const onMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({ x: e.clientX, y: e.clientY, visible: true });
  }, []);

  const onMouseLeave = useCallback(() => {
    setCursor(c => ({ ...c, visible: false }));
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        background: 'var(--color-white)',
        padding: 'clamp(80px, 10vw, 160px) 0',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'auto',
      }}
    >
      {/* Custom cursor ring — putih, ngikutin mouse */}
      <motion.div
        aria-hidden
        animate={{
          x: cursor.x,
          y: cursor.y,
          opacity: cursor.visible ? 1 : 0,
          scale: cursor.visible ? 1 : 0.4,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 40, mass: 0.3 }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 36, height: 36,
          borderRadius: '50%',
          border: '2px solid rgba(255,255,255,0.85)',
          background: 'rgba(255,255,255,0.12)',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Ghost text */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="bg-text"
          style={{ fontSize: 'clamp(100px, 18vw, 280px)', paddingLeft: 'clamp(16px, 4vw, 60px)' }}
        >
          /PROJECTS
        </span>
      </div>

      <div className="container-page">
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: 56 }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={t.label}
            className="section-label"
            style={{ marginBottom: 16 }}
          >
            PROJECTS
          </motion.p>
          <motion.h2
            id="projects-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.08 }}
            className="section-heading"
            style={{ maxWidth: 720, marginBottom: 18 }}
          >
            Things I&apos;ve Built.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.16 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 16,
              lineHeight: 1.7,
              color: 'var(--color-secondary)',
              maxWidth: 580,
            }}
          >
            A mix of backend systems, applied machine learning, and design work.
            Each one a small lesson in shipping.
          </motion.p>
        </div>

        {/* Accordion list */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {projects.map((project, i) => (
            <AccordionItem
              key={project.id}
              project={project}
              index={i}
              isOpen={openId === project.id}
              onToggle={() => setOpenId(openId === project.id ? null : project.id)}
            />
          ))}
          {/* Bottom divider */}
          <div style={{ height: 1, background: 'var(--color-divider)' }} />
        </div>
      </div>
    </section>
  );
}

function Slideshow({ images, title, isMobile }) {
  const [current, setCurrent] = useState(0);

  const prev = (e) => {
    e.stopPropagation();
    setCurrent(i => (i - 1 + images.length) % images.length);
  };
  const next = (e) => {
    e.stopPropagation();
    setCurrent(i => (i + 1) % images.length);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: 16,
        overflow: 'hidden',
        /* Glass card */
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.28)',
        aspectRatio: isMobile ? '4/3' : '16/10',
      }}
    >
      {/* Images */}
      <AnimatePresence initial={false} mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt={`${title} screenshot ${current + 1}`}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          draggable={false}
        />
      </AnimatePresence>

      {/* Glass overlay at bottom — counter + arrows */}
      {images.length > 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '24px 16px 14px',
            background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Dot indicators */}
          <div style={{ display: 'flex', gap: 6 }}>
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: i === current ? 18 : 6,
                  height: 6,
                  borderRadius: 999,
                  background: i === current ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                  border: 'none',
                  padding: 0,
                  transition: 'width 250ms ease, background 250ms ease',
                }}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={prev}
              aria-label="Previous image"
              style={{
                width: 32, height: 32,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: '#FFFFFF',
                fontSize: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 200ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.28)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            >
              ←
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              style={{
                width: 32, height: 32,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: '#FFFFFF',
                fontSize: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 200ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.28)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AccordionItem({ project, index, isOpen, onToggle }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { isMobile } = useWindowSize();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={t.stagger(index, 0)}
    >
      {/* Divider top */}
      <div style={{ height: 1, background: 'var(--color-divider)' }} />

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            key="open"
            initial={{ opacity: 0, scaleY: 0.96, originY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.96 }}
            transition={t.fast}
            style={{
              background: 'var(--color-primary)',
              borderRadius: isMobile ? 16 : 20,
              padding: isMobile ? '20px 16px' : 'clamp(24px, 4vw, 36px)',
              margin: '10px 0',
            }}
          >
            {/* Top row — meta + close */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
              <p style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-body)',
              }}>
                {project.number} · {project.tagline}
              </p>
              <button
                onClick={onToggle}
                aria-label="Close project"
                style={{
                  width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                  border: '1px solid rgba(255,255,255,0.25)',
                  background: 'transparent', color: '#FFFFFF',
                  fontSize: 20, lineHeight: 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 200ms ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                ×
              </button>
            </div>

            {/* Two-column layout: info left, slideshow right — stacks on mobile */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: (!isMobile && project.images?.length > 0) ? '1fr clamp(200px, 40%, 460px)' : '1fr',
              gap: isMobile ? 20 : 'clamp(20px, 4vw, 40px)',
              alignItems: 'start',
            }}>
              {/* Left — content */}
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: isMobile ? 'clamp(20px, 6vw, 28px)' : 'clamp(22px, 3.5vw, 38px)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  marginBottom: 14,
                }}>
                  {project.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.65)',
                  marginBottom: 24,
                }}>
                  {project.description}
                </p>

                {/* Tech pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
                  {project.tech.map(t => (
                    <span key={t} style={{
                      height: 28, padding: '0 12px',
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: 999,
                      fontSize: 12, fontWeight: 500,
                      color: 'rgba(255,255,255,0.75)',
                      fontFamily: 'var(--font-body)',
                      display: 'inline-flex', alignItems: 'center',
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Repo link */}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    height: 44, padding: '0 20px',
                    background: '#FFFFFF',
                    borderRadius: 999,
                    fontSize: 13, fontWeight: 600,
                    color: 'var(--color-primary)',
                    fontFamily: 'var(--font-body)',
                    textDecoration: 'none',
                    transition: 'opacity 200ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  {project.linkLabel ?? 'View Source'} ↗
                </a>
              </div>

              {/* Right — glass slideshow */}
              {project.images?.length > 0 && (
                <Slideshow images={project.images} title={project.title} isMobile={isMobile} />
              )}
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="closed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ ...t.fast, duration: 0.2 }}
            onClick={onToggle}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'clamp(18px, 3vw, 28px) 0',
              background: 'none',
              border: 'none',
              textAlign: 'left',
              gap: 16,
            }}
            aria-label={`Expand project: ${project.title}`}
          >
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(20px, 3.5vw, 36px)',
              fontWeight: 800,
              color: 'var(--color-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}>
              {project.title.toUpperCase()}
            </span>
            <span style={{
              fontSize: 'clamp(18px, 2vw, 24px)',
              color: 'var(--color-muted)',
              flexShrink: 0,
            }}>
              ↗
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
