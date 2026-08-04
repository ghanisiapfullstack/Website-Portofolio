import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'block',
          background: '#FAFAFA',
          border: hovered ? '1px solid #CCCCCC' : '1px solid #ECECEC',
          borderRadius: 20,
          padding: 28,
          overflow: 'hidden',
          textDecoration: 'none',
          transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
          boxShadow: hovered
            ? '0 24px 64px rgba(17,17,17,0.1)'
            : '0 2px 12px rgba(17,17,17,0.04)',
          transition:
            'transform 320ms cubic-bezier(0.22,1,0.36,1), box-shadow 320ms ease, border-color 320ms ease',
        }}
        aria-label={`View project: ${project.title}`}
      >
        {/* Image */}
        <div
          style={{
            width: '100%',
            aspectRatio: '16/10',
            borderRadius: 14,
            marginBottom: 22,
            overflow: 'hidden',
            position: 'relative',
            background: hovered
              ? 'linear-gradient(135deg, #e0e0e0 0%, #cecece 100%)'
              : 'linear-gradient(135deg, #ebebeb 0%, #dcdcdc 100%)',
            transition: 'background 320ms ease',
          }}
        >
          {project.images && project.images.length > 0 ? (
            <img
              src={project.images[0]}
              alt={`${project.title} preview`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: hovered ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 320ms ease',
              }}
            />
          ) : (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: hovered ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 320ms ease',
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#BBBBBB',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {project.number}
              </span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(18px, 2vw, 24px)',
            fontWeight: 700,
            color: 'var(--color-primary)',
            lineHeight: 1.25,
            marginBottom: 10,
            transform: hovered ? 'translateX(2px)' : 'translateX(0)',
            transition: 'transform 320ms ease',
          }}
        >
          {project.title}
        </h3>

        {/* Tagline */}
        {project.tagline && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--color-muted)',
              marginBottom: 8,
            }}
          >
            {project.tagline}
          </p>
        )}

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            lineHeight: 1.7,
            color: 'var(--color-secondary)',
            marginBottom: 18,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        {/* Tech tags */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            marginBottom: 20,
          }}
        >
          {project.tech.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="tag-pill"
              style={{ fontSize: 12, height: 28, padding: '0 10px' }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: 'var(--color-muted)',
                fontFamily: 'var(--font-body)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {project.linkType || 'github'}
            </span>
          </div>

          {/* Arrow button */}
          <div
            aria-hidden
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              border: hovered
                ? '1px solid var(--color-primary)'
                : '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 17,
              flexShrink: 0,
              background: hovered ? 'var(--color-primary)' : 'transparent',
              color: hovered ? 'var(--color-white)' : 'var(--color-primary)',
              transform: hovered ? 'rotate(45deg)' : 'rotate(0deg)',
              transition:
                'transform 320ms ease, background 320ms ease, border-color 320ms ease, color 320ms ease',
            }}
          >
            →
          </div>
        </div>
      </a>
    </motion.div>
  );
}
