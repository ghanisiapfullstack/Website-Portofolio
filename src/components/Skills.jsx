import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// Fan cards — primary stack
const FAN_SKILLS = [
  {
    name: 'PostgreSQL',
    icon: 'https://cdn.simpleicons.org/postgresql/4169E1',
    bg: '#EEF2FF',
  },
  {
    name: 'NestJS',
    icon: 'https://cdn.simpleicons.org/nestjs/E0234E',
    bg: '#FFF1F3',
  },
  {
    name: 'React',
    icon: 'https://cdn.simpleicons.org/react/61DAFB',
    bg: '#F0FEFF',
  },
  {
    name: 'Go',
    icon: 'https://cdn.simpleicons.org/go/00ADD8',
    bg: '#F0FBFF',
  },
  {
    name: 'GitHub',
    icon: 'https://cdn.simpleicons.org/github/181717',
    bg: '#F4F4F5',
  },
  {
    name: 'Figma',
    icon: 'https://cdn.simpleicons.org/figma/F24E1E',
    bg: '#FFF4F0',
  },
];

// Marquee items — secondary tools
const MARQUEE_ITEMS = [
  { name: 'Python',       icon: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'FastAPI',      icon: 'https://cdn.simpleicons.org/fastapi/009688' },
  { name: 'Docker',       icon: 'https://cdn.simpleicons.org/docker/2496ED' },
  { name: 'TensorFlow',   icon: 'https://cdn.simpleicons.org/tensorflow/FF6F00' },
  { name: 'Scikit-Learn', icon: 'https://cdn.simpleicons.org/scikitlearn/F7931E' },
  { name: 'Java',         icon: 'https://cdn.simpleicons.org/openjdk/437291' },
  { name: 'Spring Boot',  icon: 'https://cdn.simpleicons.org/springboot/6DB33F' },
  { name: 'MySQL',        icon: 'https://cdn.simpleicons.org/mysql/4479A1' },
  { name: 'Postman',      icon: 'https://cdn.simpleicons.org/postman/FF6C37' },
  { name: 'Tailwind',     icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
  { name: 'OpenCV',       icon: 'https://cdn.simpleicons.org/opencv/5C3EE8' },
  { name: 'Flask',        icon: 'https://cdn.simpleicons.org/flask/000000' },
  { name: 'Vite',         icon: 'https://cdn.simpleicons.org/vite/646CFF' },
  { name: 'JavaScript',   icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
];

// Fan arc angles — tighter overlap like a deck of cards
const FAN_ROTATIONS = [-18, -10, -4, 4, 10, 18];
const FAN_TRANSLATE_Y = [12, 4, 0, 0, 4, 12];
// Negative margin to overlap cards
const FAN_MARGIN_LEFT = [0, -28, -28, -28, -28, -28];

export default function Skills() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const fanRef = useRef(null);
  const fanInView = useInView(fanRef, { once: true, margin: '-60px' });

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      style={{
        background: 'var(--color-bg)',
        padding: 'clamp(80px, 10vw, 160px) 0',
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
          /SKILLS
        </span>
      </div>

      <div className="container-page">
        {/* Header */}
        <div ref={headingRef} style={{ textAlign: 'center', marginBottom: 64 }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label"
            style={{ marginBottom: 16 }}
          >
            SKILLS
          </motion.p>
          <motion.h2
            id="skills-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="section-heading"
            style={{ maxWidth: 720, margin: '0 auto 18px' }}
          >
            Technology Stack.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 16,
              lineHeight: 1.7,
              color: 'var(--color-secondary)',
              maxWidth: 480,
              margin: '0 auto',
            }}
          >
            The stack I use to build, integrate, and ship real-world systems.
          </motion.p>
        </div>

        {/* Fan arc */}
        <motion.div
          ref={fanRef}
          initial={{ opacity: 0, y: 32 }}
          animate={fanInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            gap: 'clamp(8px, 1.5vw, 18px)',
            marginBottom: 64,
            paddingBottom: 24,
            position: 'relative',
          }}
        >
          {FAN_SKILLS.map((skill, i) => (
            <FanCard
              key={skill.name}
              skill={skill}
              index={i}
              rotate={FAN_ROTATIONS[i]}
              translateY={FAN_TRANSLATE_Y[i]}
              marginLeft={FAN_MARGIN_LEFT[i]}
              delay={i * 0.07}
              inView={fanInView}
            />
          ))}
        </motion.div>
      </div>

      {/* Marquee — full width */}
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        {/* fade edges */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 1,
          background: 'linear-gradient(to right, var(--color-bg), transparent)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 1,
          background: 'linear-gradient(to left, var(--color-bg), transparent)',
          pointerEvents: 'none',
        }} />

        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'marquee 28s linear infinite',
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <MarqueeItem key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

function FanCard({ skill, index, rotate, translateY, marginLeft, delay, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={inView ? { opacity: 1, y: translateY, rotate: hovered ? 0 : rotate } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      style={{
        position: 'relative',
        transformOrigin: 'bottom center',
        marginLeft: marginLeft,
        zIndex: hovered ? 10 : index,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip */}
      <motion.div
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.18 }}
        style={{
          position: 'absolute',
          bottom: 'calc(100% + 12px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--color-primary)',
          color: '#FFFFFF',
          fontSize: 12,
          fontWeight: 600,
          fontFamily: 'var(--font-body)',
          padding: '5px 12px',
          borderRadius: 8,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        {skill.name}
        {/* Arrow */}
        <span style={{
          position: 'absolute',
          top: '100%', left: '50%',
          transform: 'translateX(-50%)',
          borderWidth: '5px 5px 0',
          borderStyle: 'solid',
          borderColor: 'var(--color-primary) transparent transparent',
          display: 'block',
        }} />
      </motion.div>

      {/* Card */}
      <motion.div
        animate={{
          y: hovered ? -14 : 0,
          rotate: hovered ? 0 : rotate,
          boxShadow: hovered
            ? '0 24px 48px rgba(17,17,17,0.18)'
            : '0 8px 24px rgba(17,17,17,0.12), -4px 4px 12px rgba(17,17,17,0.08)',
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 'clamp(72px, 10vw, 110px)',
          height: 'clamp(72px, 10vw, 110px)',
          borderRadius: 'clamp(16px, 2vw, 22px)',
          background: skill.bg,
          border: '1px solid rgba(17,17,17,0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformOrigin: 'bottom center',
        }}
      >
        <img
          src={skill.icon}
          alt={skill.name}
          width={44}
          height={44}
          style={{
            width: 'clamp(28px, 4vw, 44px)',
            height: 'clamp(28px, 4vw, 44px)',
            objectFit: 'contain',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

function MarqueeItem({ item }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        height: 44,
        padding: '0 20px',
        margin: '0 6px',
        background: 'var(--color-white)',
        border: '1px solid var(--color-border)',
        borderRadius: 999,
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      <img
        src={item.icon}
        alt={item.name}
        width={18}
        height={18}
        style={{ width: 18, height: 18, objectFit: 'contain' }}
      />
      <span style={{
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--color-secondary)',
        fontFamily: 'var(--font-body)',
      }}>
        {item.name}
      </span>
    </div>
  );
}
