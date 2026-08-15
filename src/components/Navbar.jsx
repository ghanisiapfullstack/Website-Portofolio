import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/profile.js';

const NAV_LINKS = [
  { id: 'about',    label: 'About' },
  { id: 'skills',   label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact',  label: 'Contact' },
];

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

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

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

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
          {/* Left — availability badge */}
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

          {/* Right — social icons + CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>

            {/* GitHub icon */}
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="hidden md:inline-flex"
              style={{
                width: 36, height: 36,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 999,
                color: 'var(--color-secondary)',
                transition: 'color 200ms ease, background 200ms ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.background = 'var(--color-divider)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-secondary)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <GitHubIcon />
            </a>

            {/* LinkedIn icon */}
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="hidden md:inline-flex"
              style={{
                width: 36, height: 36,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 999,
                color: 'var(--color-secondary)',
                transition: 'color 200ms ease, background 200ms ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.background = 'var(--color-divider)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-secondary)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <LinkedInIcon />
            </a>

            {/* Let's Talk CTA */}
            <a
              href={`mailto:${profile.email}`}
              className="hidden md:inline-flex items-center"
              style={{
                gap: 8, height: 38, padding: '0 18px',
                background: 'var(--color-primary)', color: 'var(--color-white)',
                borderRadius: 999, fontFamily: 'var(--font-body)',
                fontWeight: 600, fontSize: 13, textDecoration: 'none',
                transition: 'transform 220ms ease, box-shadow 220ms ease',
                marginLeft: 4,
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(17,17,17,0.18)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
            >
              Let&apos;s Talk ↗
            </a>

            {/* Hamburger */}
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
                    letterSpacing: '-0.02em',
                  }}
                >
                  {link.label}
                </button>
              ))}

              {/* Mobile social links */}
              <div style={{ display: 'flex', gap: 12, paddingTop: 4 }}>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    height: 40, padding: '0 16px',
                    border: '1px solid var(--color-border)',
                    borderRadius: 999, color: 'var(--color-primary)',
                    fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 13,
                    textDecoration: 'none',
                  }}
                >
                  <GitHubIcon />
                  GitHub
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    height: 40, padding: '0 16px',
                    border: '1px solid var(--color-border)',
                    borderRadius: 999, color: 'var(--color-primary)',
                    fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 13,
                    textDecoration: 'none',
                  }}
                >
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </div>

              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  height: 48, padding: '0 24px',
                  background: 'var(--color-primary)', color: 'var(--color-white)',
                  borderRadius: 999, fontFamily: 'var(--font-body)',
                  fontWeight: 600, fontSize: 14,
                  textDecoration: 'none', width: 'fit-content', marginTop: 4,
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
