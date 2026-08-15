import { useScroll, useTransform, motion } from 'framer-motion';
import { profile } from '../data/profile.js';

const firstName = (profile.firstName ?? 'GHANI').split('');
const lastName  = (profile.lastName  ?? 'FABIHAZIQ').split('');

const letterVariants = {
  hidden:  { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: i * 0.045 },
  }),
};

export default function Hero() {
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 500], [0, -60]);

  return (
    <section
      id="home"
      aria-label="Hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--color-white)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Big name — per-letter animation */}
      <motion.div
        style={{ y: nameY, position: 'relative', zIndex: 1 }}
        aria-hidden="true"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'center',
            gap: '0.04em',
            paddingLeft: 'clamp(16px, 4vw, 60px)',
            paddingRight: 'clamp(16px, 4vw, 60px)',
            lineHeight: 0.88,
            userSelect: 'none',
          }}
        >
          {/* First name — italic outline */}
          <span style={{ display: 'flex', letterSpacing: '-0.04em' }}>
            {firstName.map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(44px, 9vw, 140px)',
                  fontWeight: 800,
                  fontStyle: 'italic',
                  color: 'transparent',
                  WebkitTextStroke: '2px var(--color-primary)',
                  lineHeight: 0.88,
                  display: 'inline-block',
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>

          <span style={{ display: 'inline-block', width: '0.12em' }} />

          {/* Last name — filled */}
          <span style={{ display: 'flex', letterSpacing: '-0.04em' }}>
            {lastName.map((char, i) => (
              <motion.span
                key={i}
                custom={firstName.length + i}
                initial="hidden"
                animate="visible"
                variants={letterVariants}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(44px, 9vw, 140px)',
                  fontWeight: 800,
                  color: 'var(--color-primary)',
                  lineHeight: 0.88,
                  display: 'inline-block',
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </div>
      </motion.div>

      {/* Bottom row */}
      <div
        className="container-page"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingTop: 'clamp(32px, 5vw, 56px)',
          paddingBottom: 'clamp(48px, 8vw, 80px)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 32,
          flexWrap: 'wrap',
        }}
      >
        {/* Left — role + subhead + CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 480 }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="section-label"
          >
            {profile.hero?.eyebrow ?? 'Software Engineering Student · Indonesia'}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(18px, 2.2vw, 26px)',
              fontWeight: 700,
              color: 'var(--color-primary)',
              lineHeight: 1.3,
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            {profile.hero?.headlineLead ?? 'Building digital products that solve real problems.'}{' '}
            <span style={{ color: 'var(--color-secondary)', fontWeight: 500 }}>
              {profile.hero?.headlineAccent ?? 'From full-stack systems to intelligent experiences.'}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(13px, 1.3vw, 15px)',
              lineHeight: 1.75,
              color: 'var(--color-secondary)',
              margin: 0,
            }}
          >
            {profile.hero?.subhead}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View Projects
            </button>
            <a href={`mailto:${profile.email}`} className="btn-outline">
              Let&apos;s Talk ↗
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom border */}
      <div
        aria-hidden
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 1, background: 'var(--color-divider)',
        }}
      />
    </section>
  );
}
