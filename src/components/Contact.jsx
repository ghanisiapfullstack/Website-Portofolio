import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { profile } from '../data/profile.js';

export default function Contact() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        background: 'var(--color-bg)',
        padding: 'clamp(80px, 10vw, 160px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ghost text */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <span className="bg-text" style={{ fontSize: 'clamp(100px, 18vw, 280px)', paddingLeft: 'clamp(16px, 4vw, 60px)' }}>
          CONTACT
        </span>
      </div>

      <div className="container-page">
        {/* Centered header */}
        <div ref={headingRef} style={{ textAlign: 'center', marginBottom: 64 }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label"
            style={{ marginBottom: 20 }}
          >
            Get in Touch
          </motion.p>
          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="section-heading"
            style={{ maxWidth: 820, margin: '0 auto 24px' }}
          >
            Let&apos;s Build Something Together.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 17,
              lineHeight: 1.7,
              color: 'var(--color-secondary)',
              maxWidth: 560,
              margin: '0 auto',
            }}
          >
            I&apos;m open to Software Engineering internship opportunities, UI/UX
            collaborations, and backend or AI/ML work.
          </motion.p>
        </div>

        {/* Contact card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          style={{
            maxWidth: 600,
            margin: '0 auto',
            background: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: 24,
            padding: 'clamp(32px, 5vw, 48px)',
            boxShadow: '0 4px 24px rgba(17,17,17,0.06)',
          }}
        >
          {/* Availability badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 36,
              padding: '0 14px',
              background: 'rgba(244,63,94,0.08)',
              border: '1px solid rgba(244,63,94,0.25)',
              borderRadius: 999,
              marginBottom: 24,
            }}
          >
            <span
              className="availability-dot"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#F43F5E',
                display: 'block',
                flexShrink: 0,
              }}
              aria-hidden="true"
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: '#E11D48',
                fontFamily: 'var(--font-body)',
              }}
            >
              Open to Opportunities
            </span>
          </div>

          {/* Contact links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 32 }}>
            {[
              { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
              { label: 'LinkedIn', value: 'linkedin.com/in/ghani-fabihaziq', href: profile.socials.linkedin },
              { label: 'GitHub', value: 'github.com/ghanisiapfullstack', href: profile.socials.github },
            ].map((item) => (
              <div key={item.label}>
                <p
                  style={{
                    fontSize: 11,
                    color: 'var(--color-muted)',
                    fontFamily: 'var(--font-body)',
                    marginBottom: 6,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </p>
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: 'var(--color-primary)',
                    fontFamily: 'var(--font-body)',
                    textDecoration: 'none',
                    borderBottom: '1px solid var(--color-divider)',
                    paddingBottom: 2,
                    transition: 'border-color 200ms ease',
                    display: 'inline-block',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-divider)';
                  }}
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href={`mailto:${profile.email}`}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Send me an email →
          </a>

          <p
            style={{
              marginTop: 16,
              fontSize: 13,
              color: 'var(--color-muted)',
              fontFamily: 'var(--font-body)',
              textAlign: 'center',
            }}
          >
            Typical response time: within 24 hours
          </p>
        </motion.div>
      </div>
    </section>
  );
}
