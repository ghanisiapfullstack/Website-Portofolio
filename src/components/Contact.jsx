import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { profile } from '../data/profile.js';
import { t } from '../utils/animation.js';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        background: 'var(--color-white)',
        paddingBlock: 'clamp(96px, 11vw, 168px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container-page">
        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: 'clamp(48px, 8vw, 96px)',
            alignItems: 'start',
          }}
        >
          {/* Left — heading + subhead */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={t.label}
              className="section-label"
              style={{ marginBottom: 16 }}
            >
              Get in Touch
            </motion.p>
            <motion.h2
              id="contact-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...t.slow, delay: 0.08 }}
              className="section-heading"
              style={{ marginBottom: 20 }}
            >
              Let&apos;s work on something real.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...t.slow, delay: 0.16 }}
              style={{
                fontSize: 'clamp(14px, 1.4vw, 16px)',
                lineHeight: 1.75,
                color: 'var(--color-secondary)',
                maxWidth: 400,
                marginBottom: 32,
              }}
            >
              Open to Software Engineering internships, backend and AI/ML projects,
              UI/UX collaborations, and freelance frontend work.
            </motion.p>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...t.base, delay: 0.24 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                height: 34, padding: '0 14px',
                background: 'rgba(244,63,94,0.08)',
                border: '1px solid rgba(244,63,94,0.25)',
                borderRadius: 999,
              }}
            >
              <span
                className="availability-dot"
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#F43F5E', flexShrink: 0 }}
                aria-hidden="true"
              />
              <span style={{ fontSize: 12, fontWeight: 500, color: '#E11D48', fontFamily: 'var(--font-body)' }}>
                Available for New Project
              </span>
            </motion.div>
          </div>

          {/* Right — contact links + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 0 }}
          >
            {/* Contact rows */}
            {[
              {
                label: 'Email',
                value: profile.email,
                href: `mailto:${profile.email}`,
                external: false,
              },
              {
                label: 'LinkedIn',
                value: 'linkedin.com/in/ghani-fabihaziq',
                href: profile.socials.linkedin,
                external: true,
              },
              {
                label: 'GitHub',
                value: 'github.com/ghanisiapfullstack',
                href: profile.socials.github,
                external: true,
              },
              {
                label: 'Instagram',
                value: '@ghanifabihaziq',
                href: profile.socials.instagram,
                external: true,
              },
            ].map((item, i) => (
              <ContactRow key={item.label} item={item} index={i} inView={inView} />
            ))}

            {/* Primary CTA */}
            <div style={{ marginTop: 32 }}>
              <a
                href={`mailto:${profile.email}`}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: 14 }}
              >
                Send an Email ↗
              </a>
              <p style={{
                marginTop: 12,
                fontSize: 12,
                color: 'var(--color-muted)',
                fontFamily: 'var(--font-body)',
                textAlign: 'center',
              }}>
                Typical response within 24 hours
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ ...t.base, delay: 0.28 + index * 0.07 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        paddingBlock: 18,
        borderBottom: '1px solid var(--color-divider)',
      }}
    >
      <span style={{
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--color-muted)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        flexShrink: 0,
        minWidth: 80,
      }}>
        {item.label}
      </span>
      <a
        href={item.href}
        target={item.external ? '_blank' : undefined}
        rel={item.external ? 'noopener noreferrer' : undefined}
        style={{
          fontSize: 'clamp(13px, 1.2vw, 14px)',
          fontWeight: 500,
          color: 'var(--color-primary)',
          fontFamily: 'var(--font-body)',
          textDecoration: 'none',
          textAlign: 'right',
          transition: 'color 200ms ease',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-secondary)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-primary)'; }}
      >
        {item.value}
        {item.external && <span aria-hidden style={{ fontSize: 11, opacity: 0.5 }}>↗</span>}
      </a>
    </motion.div>
  );
}
