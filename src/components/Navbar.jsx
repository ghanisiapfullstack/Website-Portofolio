import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/profile.js';

const NAV_LINKS = [
  { id: 'about',    label: 'About' },
  { id: 'skills',   label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact',  label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [open, setOpen]           = useState(false);
  const [activeId, setActiveId]   = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const observers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveId(id); },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      return obs;
    }).filter(Boolean);
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const go = (id) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? 'rgba(250,250,250,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--color-divider)' : '1px solid transparent',
          transition: 'background 400ms ease, border-color 400ms ease',
        }}
      >
        <div
          className="container-page"
          style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
        >
          {/* Left — availability */}
          <div
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              height: 34, padding: '0 14px',
              background: 'rgba(244,63,94,0.08)',
              border: '1px solid rgba(244,63,94,0.25)',
              borderRadius: 999, flexShrink: 0,
            }}
          >
            <span
              className="availability-dot"
              style={{ width: 7, height: 7, borderRadius: '50%', background: '#F43F5E', flexShrink: 0 }}
              aria-hidden="true"
            />
            <span style={{ fontSize: 12, fontWeight: 500, color: '#E11D48', fontFamily: 'var(--font-body)', whiteSpace: 'nowrap' }}>
              Available for New Project
            </span>
          </div>

          {/* Center — nav links */}
          <nav
            className="hidden md:flex items-center"
            style={{ gap: 4, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(link => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  style={{
                    position: 'relative', height: 36, padding: '0 16px',
                    background: 'none', border: 'none',
                    fontFamily: 'var(--font-body)', fontSize: 14,
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--color-primary)' : 'var(--color-secondary)',
                    transition: 'color 200ms ease',
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute', inset: 0,
                        background: 'var(--color-primary)',
                        borderRadius: 999, zIndex: -1,
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                    />
                  )}
                  {isActive && (
                    <style>{`button[aria-current="page"] { color: white !important; }`}</style>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right — CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <a
              href={`mailto:${profile.email}`}
              className="hidden md:inline-flex items-center"
              style={{
                gap: 8, height: 40, padding: '0 20px',
                background: 'var(--color-primary)', color: 'var(--color-white)',
                borderRadius: 999, fontFamily: 'var(--font-body)',
                fontWeight: 600, fontSize: 14, textDecoration: 'none',
                transition: 'transform 220ms ease, box-shadow 220ms ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(17,17,17,0.18)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
            >
              Let&apos;s Talk ↗
            </a>
            <button
              className="md:hidden"
              onClick={() => setOpen(v => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              style={{ background: 'none', border: 'none', padding: 8, display: 'flex', flexDirection: 'column', gap: 5 }}
            >
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: 'block', width: 22, height: 1.5,
                  background: 'var(--color-primary)', borderRadius: 999,
                  transition: 'transform 280ms ease, opacity 280ms ease',
                  transform: open && i === 0 ? 'rotate(45deg) translate(4.5px, 4.5px)'
                    : open && i === 2 ? 'rotate(-45deg) translate(4.5px, -4.5px)' : 'none',
                  opacity: open && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', top: 64, left: 0, right: 0, zIndex: 40,
              background: 'rgba(250,250,250,0.97)',
              backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--color-divider)',
              padding: 'clamp(24px, 5vw, 40px)',
            }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  style={{
                    textAlign: 'left', fontSize: 22, fontWeight: 700,
                    color: 'var(--color-primary)', fontFamily: 'var(--font-heading)',
                    background: 'none', border: 'none', padding: 0,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  height: 52, padding: '0 24px',
                  background: 'var(--color-primary)', color: 'var(--color-white)',
                  borderRadius: 999, fontFamily: 'var(--font-body)',
                  fontWeight: 600, fontSize: 15,
                  textDecoration: 'none', width: 'fit-content', marginTop: 8,
                }}
              >
                Let&apos;s Talk ↗
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
