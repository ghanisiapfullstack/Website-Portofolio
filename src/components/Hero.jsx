import { useScroll, useTransform, motion } from 'framer-motion';
import { useState } from 'react';
import { profile } from '../data/profile.js';

const firstName = (profile.firstName ?? 'GHANI').split('');
const lastName = (profile.lastName ?? 'FABIHAZIQ').split('');

const letterVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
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
          {/* First name — italic outline, letters animate left to right */}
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

          {/* Space */}
          <span style={{ display: 'inline-block', width: '0.12em' }} />

          {/* Last name — filled, letters continue the delay sequence */}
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

      {/* Bottom row — role left, socials right */}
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
        {/* Left — role + subhead + CTA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 420 }}>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(20px, 2.5vw, 30px)',
              fontWeight: 700,
              color: 'var(--color-primary)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            {profile.role}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.52 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(13px, 1.4vw, 15px)',
              lineHeight: 1.75,
              color: 'var(--color-secondary)',
            }}
          >
            {profile.hero?.subhead ?? 'Building reliable backend systems and intelligent applications.'}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.64 }}
          >
            <a
              href={`mailto:${profile.email}`}
              className="btn-primary"
              style={{ width: 'fit-content' }}
            >
              Let&apos;s collaborate ↗
            </a>
          </motion.div>
        </div>

        {/* Right — social links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}
        >
          {[
            {
              label: 'GitHub',
              href: profile.socials.github,
              icon: 'https://cdn.simpleicons.org/github/111111',
            },
            {
              label: 'LinkedIn',
              href: profile.socials.linkedin,
              icon: 'https://cdn.simpleicons.org/linkedin/0A66C2',
            },
            {
              label: 'Instagram',
              href: profile.socials.instagram,
              icon: 'https://cdn.simpleicons.org/instagram/E1306C',
            },
            {
              label: 'Email',
              href: `mailto:${profile.email}`,
              icon: 'https://cdn.simpleicons.org/gmail/EA4335',
            },
          ].map((link, i) => (
            <SocialCard key={link.label} link={link} delay={0.72 + i * 0.06} />
          ))}
        </motion.div>
      </div>

      {/* Thin bottom border */}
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

function SocialCard({ link, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={link.href}
      target={link.href.startsWith('http') ? '_blank' : undefined}
      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10,
        height: 44, padding: '0 18px',
        background: hovered ? 'var(--color-primary)' : 'var(--color-bg)',
        border: '1px solid',
        borderColor: hovered ? 'var(--color-primary)' : 'var(--color-border)',
        borderRadius: 999,
        fontFamily: 'var(--font-body)',
        fontSize: 13, fontWeight: 500,
        color: hovered ? '#FFFFFF' : 'var(--color-secondary)',
        textDecoration: 'none',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 8px 24px rgba(17,17,17,0.14)' : 'none',
        transition: 'background 220ms ease, border-color 220ms ease, color 220ms ease, transform 220ms ease, box-shadow 220ms ease',
      }}
    >
      <img
        src={link.icon}
        alt={link.label}
        width={15}
        height={15}
        style={{
          width: 15, height: 15, objectFit: 'contain', flexShrink: 0,
          filter: hovered ? 'brightness(0) invert(1)' : 'none',
          transition: 'filter 220ms ease',
        }}
      />
      {link.label}
      <span aria-hidden style={{ fontSize: 12 }}>↗</span>
    </motion.a>
  );
}
