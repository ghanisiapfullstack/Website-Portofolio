import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const handleNavClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'var(--color-white)',
        borderTop: '1px solid var(--color-divider)',
        padding: 'clamp(48px, 6vw, 72px) 0 36px',
      }}
      aria-label="Site footer"
    >
      <div className="container-page">
        {/* Top row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              style={{
                background: 'none', border: 'none', padding: 0,
                textAlign: 'left',
                fontFamily: 'var(--font-heading)',
                fontSize: 22, fontWeight: 800,
                color: 'var(--color-primary)',
                letterSpacing: '-0.02em',
                width: 'fit-content',
              }}
              aria-label="Scroll to top"
            >
              Ghani<span style={{ color: 'var(--color-muted)' }}>.</span>
            </button>
            <p style={{
              fontSize: 14, lineHeight: 1.7,
              color: 'var(--color-secondary)',
              fontFamily: 'var(--font-body)',
              maxWidth: 240,
            }}>
              Software Engineering Student building backend systems and intelligent applications.
            </p>
            {/* Availability */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              height: 32, padding: '0 12px',
              background: 'rgba(244,63,94,0.07)',
              border: '1px solid rgba(244,63,94,0.2)',
              borderRadius: 999, width: 'fit-content',
            }}>
              <span
                className="availability-dot"
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#F43F5E', display: 'block', flexShrink: 0 }}
                aria-hidden="true"
              />
              <span style={{ fontSize: 12, fontWeight: 500, color: '#E11D48', fontFamily: 'var(--font-body)' }}>
                Open to opportunities
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p style={{
              fontSize: 11, fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--color-muted)', fontFamily: 'var(--font-body)',
              marginBottom: 18,
            }}>
              Navigation
            </p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Footer navigation">
              {['about', 'skills', 'projects', 'contact'].map((id) => (
                <button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  style={{
                    background: 'none', border: 'none', padding: 0,
                    textAlign: 'left',
                    fontSize: 14, fontWeight: 500,
                    color: 'var(--color-secondary)',
                    fontFamily: 'var(--font-body)',
                    transition: 'color 200ms ease', width: 'fit-content',
                    textTransform: 'capitalize',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-secondary)'; }}
                >
                  {id}
                </button>
              ))}
            </nav>
          </div>

          {/* Connect — all social links including Instagram + Email */}
          <div>
            <p style={{
              fontSize: 11, fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--color-muted)', fontFamily: 'var(--font-body)',
              marginBottom: 18,
            }}>
              Connect
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'GitHub',    href: profile.socials.github,    external: true },
                { label: 'LinkedIn',  href: profile.socials.linkedin,  external: true },
                { label: 'Instagram', href: profile.socials.instagram, external: true },
                { label: 'Email',     href: `mailto:${profile.email}`, external: false },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-label={link.label === 'Email' ? `Send email to ${profile.email}` : `${link.label} profile`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontSize: 14, fontWeight: 500,
                    color: 'var(--color-secondary)',
                    fontFamily: 'var(--font-body)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                    width: 'fit-content',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-secondary)'; }}
                >
                  {link.label}
                  <span aria-hidden style={{ fontSize: 11, opacity: 0.6 }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{
          borderTop: '1px solid var(--color-divider)',
          paddingTop: 24,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}>
          <p style={{ fontSize: 13, color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p style={{ fontSize: 13, color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}>
            {profile.location} 🇮🇩
          </p>
        </div>
      </div>
    </footer>
  );
}
