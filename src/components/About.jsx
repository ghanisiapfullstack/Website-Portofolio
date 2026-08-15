import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { profile } from '../data/profile.js';
import { t } from '../utils/animation.js';

export default function About() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: '-60px' });

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{
        background: 'var(--color-white)',
        paddingBlock: 'clamp(96px, 11vw, 168px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ghost text */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="bg-text"
          style={{ fontSize: 'clamp(100px, 18vw, 280px)', paddingLeft: 'clamp(16px, 4vw, 60px)' }}
        >
          /ABOUT
        </span>
      </div>

      <div className="container-page">
        {/* Header */}
        <div ref={headingRef} style={{ marginBottom: 'clamp(48px, 7vw, 80px)' }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={t.label}
            className="section-label"
            style={{ marginBottom: 16 }}
          >
            About
          </motion.p>
          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.08 }}
            className="section-heading"
            style={{ maxWidth: 720, marginBottom: 20 }}
          >
            Building digital products that solve real problems.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.16 }}
            style={{
              fontSize: 'clamp(14px, 1.4vw, 17px)',
              lineHeight: 1.8,
              color: 'var(--color-secondary)',
              maxWidth: 560,
            }}
          >
            {profile.about.background.body}
          </motion.p>
        </div>

        {/* Two-column layout */}
        <div
          ref={contentRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: 'clamp(40px, 6vw, 80px)',
            alignItems: 'start',
          }}
        >
          {/* Left — focus areas + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={contentInView ? { opacity: 1, x: 0 } : {}}
            transition={t.base}
            style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
          >
            {/* Focus areas */}
            <div>
              <p style={{
                fontSize: 11, fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--color-muted)', fontFamily: 'var(--font-body)',
                marginBottom: 16,
              }}>
                Focus Areas
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {profile.about.background.highlights.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: -12 }}
                    animate={contentInView ? { opacity: 1, x: 0 } : {}}
                    transition={t.stagger(i, 0.2)}
                    style={{ display: 'flex', alignItems: 'center', gap: 14 }}
                  >
                    <span
                      aria-hidden
                      style={{
                        width: 5, height: 5,
                        borderRadius: '50%',
                        background: 'var(--color-primary)',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{
                      fontSize: 15, fontWeight: 500,
                      color: 'var(--color-primary)',
                      fontFamily: 'var(--font-body)',
                    }}>
                      {h}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...t.base, delay: 0.5 }}
            >
              <a
                href={`mailto:${profile.email}`}
                className="btn-primary"
                style={{ width: 'fit-content' }}
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>

          {/* Right — stat cards + education */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={contentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...t.base, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { value: 'BINUS', label: 'University' },
                { value: '3.19', label: 'GPA / 4.00' },
                { value: 'Sem 5', label: 'Current Semester' },
                { value: '8+', label: 'Projects Built' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={t.stagger(i, 0.15)}
                  style={{
                    background: 'var(--color-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 14,
                    padding: '18px 20px',
                  }}
                >
                  <p style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 26, fontWeight: 700,
                    color: 'var(--color-primary)',
                    lineHeight: 1, marginBottom: 5,
                    letterSpacing: '-0.02em',
                  }}>
                    {stat.value}
                  </p>
                  <p style={{
                    fontSize: 12, color: 'var(--color-muted)',
                    fontFamily: 'var(--font-body)', fontWeight: 500,
                  }}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...t.base, delay: 0.4 }}
              style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: 18,
                padding: '22px 24px',
              }}
            >
              <p style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: 'var(--color-muted)',
                fontFamily: 'var(--font-body)', marginBottom: 12,
              }}>
                Education
              </p>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 16, fontWeight: 700,
                color: 'var(--color-primary)', marginBottom: 4,
                lineHeight: 1.3,
              }}>
                {profile.about.education.institution}
              </h3>
              <p style={{
                fontSize: 13, color: 'var(--color-secondary)',
                fontFamily: 'var(--font-body)', lineHeight: 1.5,
                marginBottom: 16,
              }}>
                {profile.about.education.degree}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {profile.about.education.coursework.slice(0, 5).map(c => (
                  <span key={c} className="tag-pill">
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
