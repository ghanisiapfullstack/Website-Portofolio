import { useRef, useState, lazy, Suspense } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects.js';
import { t } from '../utils/animation.js';

const ProjectGallery = lazy(() => import('./ProjectGallery.jsx'));

const FILTERS = [
  { id: 'ALL',         label: 'All' },
  { id: 'CLIENT',      label: 'Client' },
  { id: 'ENGINEERING', label: 'Engineering' },
  { id: 'UIUX',        label: 'UI/UX' },
];

export default function Projects() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filtered = activeFilter === 'ALL'
    ? projects
    : projects.filter(p => p.filterCategory === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        background: 'var(--color-bg)',
        paddingBlock: 'clamp(96px, 11vw, 168px)',
      }}
    >
      <div className="container-page">

        {/* Section header */}
        <div ref={headingRef} style={{ marginBottom: 'clamp(40px, 6vw, 64px)' }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={t.label}
            className="section-label"
            style={{ marginBottom: 14 }}
          >
            Selected Work
          </motion.p>
          <motion.h2
            id="projects-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.08 }}
            className="section-heading"
            style={{ maxWidth: 640, marginBottom: 16 }}
          >
            Projects built around real problems.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...t.slow, delay: 0.16 }}
            style={{
              fontSize: 'clamp(14px, 1.4vw, 16px)',
              lineHeight: 1.7,
              color: 'var(--color-secondary)',
              maxWidth: 520,
            }}
          >
            Product decisions, engineering execution, and design craft across client work, academic research, and independent builds.
          </motion.p>
        </div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...t.base, delay: 0.24 }}
          role="group"
          aria-label="Filter projects by category"
          style={{
            display: 'flex',
            gap: 6,
            marginBottom: 'clamp(40px, 6vw, 64px)',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            paddingBottom: 2,
            // hide scrollbar visually
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {FILTERS.map(filter => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                style={{
                  height: 36,
                  padding: '0 16px',
                  borderRadius: 999,
                  border: '1px solid',
                  borderColor: isActive ? 'var(--color-primary)' : 'var(--color-border)',
                  background: isActive ? 'var(--color-primary)' : 'transparent',
                  color: isActive ? 'var(--color-white)' : 'var(--color-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  transition: 'background 200ms ease, border-color 200ms ease, color 200ms ease',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = '#999';
                    e.currentTarget.style.color = 'var(--color-primary)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                    e.currentTarget.style.color = 'var(--color-secondary)';
                  }
                }}
              >
                {filter.label}
              </button>
            );
          })}
        </motion.div>

        {/* Project list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {filtered.length === 0 ? (
              <EmptyState />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 4vw, 48px)' }}>
                {filtered.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div style={{
      textAlign: 'center',
      padding: 'clamp(48px, 8vw, 80px) 0',
      color: 'var(--color-muted)',
    }}>
      <p style={{ fontSize: 14, fontWeight: 500 }}>No projects in this category yet.</p>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hovered, setHovered] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const delay = index * 0.07;
  const hasGallery = project.gallery && project.gallery.length > 0;
  const hasLive = !!project.live;
  const hasGithub = !!project.github;
  const isFigma = project.type === 'uiux' && project.github?.includes('figma');

  const primaryLink  = hasLive ? project.live : project.github;
  const primaryLabel = hasLive ? 'Visit Website ↗' : (isFigma ? 'View Prototype ↗' : 'View Source ↗');

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={project.title}
      style={{
        background: 'var(--color-white)',
        border: '1px solid',
        borderColor: hovered ? '#C8C8C8' : 'var(--color-border)',
        borderRadius: project.featured ? 20 : 16,
        overflow: 'hidden',
        transition: 'transform 240ms ease, box-shadow 240ms ease, border-color 240ms ease',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 16px 48px rgba(17,17,17,0.09)'
          : project.featured
            ? '0 4px 16px rgba(17,17,17,0.06)'
            : '0 2px 8px rgba(17,17,17,0.04)',
      }}
    >
      {/* Metadata bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 10,
        padding: project.featured
          ? 'clamp(16px, 2vw, 22px) clamp(20px, 3vw, 36px)'
          : 'clamp(13px, 1.5vw, 18px) clamp(16px, 2.5vw, 28px)',
        borderBottom: '1px solid var(--color-border)',
        background: project.featured ? '#FAFAFA' : 'transparent',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 11, fontWeight: 700,
            color: 'var(--color-muted)', letterSpacing: '0.1em',
            fontFamily: 'var(--font-heading)',
          }}>
            {project.number}
          </span>
          <Divider />
          <span style={{
            fontSize: 11, fontWeight: 600,
            color: 'var(--color-muted)',
            letterSpacing: '0.07em', textTransform: 'uppercase',
          }}>
            {project.category}
          </span>
          {project.featured && (
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: '#fff', background: 'var(--color-primary)',
              borderRadius: 999, padding: '2px 9px',
              letterSpacing: '0.08em', textTransform: 'uppercase',
            }}>
              Featured
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-muted)' }}>
            {project.year}
          </span>
          <Divider />
          <StatusBadge status={project.status} type={project.type} />
        </div>
      </div>

      {/* Body */}
      <div style={{
        padding: project.featured
          ? 'clamp(28px, 3.5vw, 48px) clamp(20px, 3vw, 36px)'
          : 'clamp(20px, 2.5vw, 32px) clamp(16px, 2.5vw, 28px)',
      }}>
        {project.featured ? (
          <FeaturedLayout
            project={project}
            hovered={hovered}
            hasGallery={hasGallery}
            primaryLink={primaryLink}
            primaryLabel={primaryLabel}
            hasLive={hasLive}
            hasGithub={hasGithub}
            onOpenGallery={() => setGalleryOpen(true)}
          />
        ) : (
          <StandardLayout
            project={project}
            hovered={hovered}
            hasGallery={hasGallery}
            primaryLink={primaryLink}
            primaryLabel={primaryLabel}
            hasLive={hasLive}
            hasGithub={hasGithub}
            onOpenGallery={() => setGalleryOpen(true)}
          />
        )}
      </div>

      {/* Gallery modal */}
      {galleryOpen && hasGallery && (
        <Suspense fallback={null}>
          <ProjectGallery
            title={project.title}
            cover={project.image}
            images={project.gallery}
            onClose={() => setGalleryOpen(false)}
          />
        </Suspense>
      )}
    </motion.article>
  );
}

/* ── Featured layout ─────────────────────────────────────────────────────── */
function FeaturedLayout({ project, hovered, hasGallery, primaryLink, primaryLabel, hasLive, hasGithub, onOpenGallery }) {
  return (
    <>
      <div style={{ marginBottom: 'clamp(24px, 3vw, 36px)', maxWidth: 720 }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 700,
          color: 'var(--color-primary)',
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          marginBottom: 14,
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: 'clamp(14px, 1.4vw, 16px)',
          lineHeight: 1.75,
          color: 'var(--color-secondary)',
        }}>
          {project.summary}
        </p>
      </div>

      {project.image && (
        <ProjectImage
          src={project.image}
          alt={project.title}
          hovered={hovered}
          hasGallery={hasGallery}
          galleryCount={project.gallery?.length}
          onOpenGallery={onOpenGallery}
          aspectRatio="16/8"
          featured
        />
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
        gap: 'clamp(24px, 4vw, 48px)',
        marginTop: 'clamp(24px, 3vw, 36px)',
        marginBottom: 'clamp(20px, 2.5vw, 32px)',
      }}>
        <div>
          <InfoBlock label="Role" value={project.role} />
          {project.client && <div style={{ marginTop: 20 }}><InfoBlock label="Client" value={project.client} /></div>}
          <div style={{ marginTop: 20 }}><NarrativeBlock label="Outcome" text={project.outcome} /></div>
        </div>
        <div>
          <NarrativeBlock label="Core Problem" text={project.coreProblem} />
          <div style={{ marginTop: 16 }}><NarrativeBlock label="Solution" text={project.solution} /></div>
        </div>
      </div>

      <TechAndCTA
        technologies={project.technologies}
        primaryLink={primaryLink}
        primaryLabel={primaryLabel}
        hasLive={hasLive}
        hasGithub={hasGithub}
        github={project.github}
      />
    </>
  );
}

/* ── Standard layout ─────────────────────────────────────────────────────── */
function StandardLayout({ project, hovered, hasGallery, primaryLink, primaryLabel, hasLive, hasGithub, onOpenGallery }) {
  return (
    <>
      <div style={{ marginBottom: 'clamp(18px, 2.5vw, 28px)' }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(20px, 2.5vw, 28px)',
          fontWeight: 700,
          color: 'var(--color-primary)',
          lineHeight: 1.1,
          letterSpacing: '-0.025em',
          marginBottom: 10,
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: 'clamp(13px, 1.2vw, 14px)',
          lineHeight: 1.7,
          color: 'var(--color-secondary)',
          maxWidth: 560,
        }}>
          {project.summary}
        </p>
      </div>

      {project.image && (
        <ProjectImage
          src={project.image}
          alt={project.title}
          hovered={hovered}
          hasGallery={hasGallery}
          galleryCount={project.gallery?.length}
          onOpenGallery={onOpenGallery}
          aspectRatio="16/7"
          featured={false}
        />
      )}

      <div style={{
        display: 'flex',
        gap: 'clamp(16px, 3vw, 36px)',
        flexWrap: 'wrap',
        marginTop: 'clamp(16px, 2vw, 24px)',
        marginBottom: 'clamp(14px, 2vw, 22px)',
      }}>
        <InfoBlock label="Role" value={project.role} />
        {project.client && <InfoBlock label="Client" value={project.client} />}
      </div>

      <NarrativeBlock label="Core Problem" text={project.coreProblem} />
      <div style={{ marginTop: 12 }}><NarrativeBlock label="Solution" text={project.solution} /></div>
      {project.outcome && <div style={{ marginTop: 12 }}><NarrativeBlock label="Outcome" text={project.outcome} /></div>}

      <TechAndCTA
        technologies={project.technologies}
        primaryLink={primaryLink}
        primaryLabel={primaryLabel}
        hasLive={hasLive}
        hasGithub={hasGithub}
        github={project.github}
      />
    </>
  );
}

/* ── Shared sub-components ───────────────────────────────────────────────── */

function ProjectImage({ src, alt, hovered, hasGallery, galleryCount, onOpenGallery, aspectRatio, featured }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      aspectRatio,
      borderRadius: featured ? 14 : 10,
      overflow: 'hidden',
      background: 'var(--color-project-surface)',
      marginBottom: 'clamp(18px, 2.5vw, 28px)',
    }}>
      <img
        src={src}
        alt={`${alt} project screenshot`}
        loading="lazy"
        width="1280"
        height={featured ? 720 : 560}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', display: 'block',
          transition: 'transform 400ms ease',
          transform: hovered ? 'scale(1.025)' : 'scale(1)',
        }}
      />
      {hasGallery && (
        <button
          onClick={onOpenGallery}
          style={{
            position: 'absolute', bottom: 12, right: 12,
            height: 30, padding: '0 12px',
            background: 'rgba(17,17,17,0.70)',
            backdropFilter: 'blur(8px)',
            color: '#fff', border: 'none',
            borderRadius: 999,
            fontSize: 11, fontWeight: 600,
            fontFamily: 'var(--font-body)',
            display: 'flex', alignItems: 'center', gap: 5,
            transition: 'background 200ms ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(17,17,17,0.9)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(17,17,17,0.70)'; }}
          aria-label={`View all ${(galleryCount ?? 0) + 1} screenshots`}
        >
          {String.fromCodePoint(0x229E)} {(galleryCount ?? 0) + 1} screenshots
        </button>
      )}
    </div>
  );
}

function TechAndCTA({ technologies, primaryLink, primaryLabel, hasLive, hasGithub, github }) {
  return (
    <>
      <div style={{ marginTop: 'clamp(16px, 2vw, 24px)' }}>
        <p style={{
          fontSize: 10, fontWeight: 600,
          color: 'var(--color-muted)',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          marginBottom: 8,
        }}>
          Technology
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {technologies.map(tech => (
            <span key={tech} className="tag-pill">{tech}</span>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 'clamp(18px, 2.5vw, 28px)',
        paddingTop: 'clamp(14px, 2vw, 20px)',
        borderTop: '1px solid var(--color-divider)',
        display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center',
      }}>
        {primaryLink && (
          <a
            href={primaryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: 13, height: 42 }}
          >
            {primaryLabel}
          </a>
        )}
        {hasLive && hasGithub && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ fontSize: 13, height: 42 }}
          >
            Source Code ↗
          </a>
        )}
      </div>
    </>
  );
}

function StatusBadge({ status, type }) {
  const colorMap = {
    client:      { bg: 'rgba(16,185,129,0.08)',  color: '#059669', border: 'rgba(16,185,129,0.2)' },
    independent: { bg: 'rgba(99,102,241,0.08)',  color: '#4F46E5', border: 'rgba(99,102,241,0.2)' },
    academic:    { bg: 'rgba(245,158,11,0.08)',  color: '#D97706', border: 'rgba(245,158,11,0.2)' },
    uiux:        { bg: 'rgba(236,72,153,0.08)',  color: '#DB2777', border: 'rgba(236,72,153,0.2)' },
  };
  const s = colorMap[type] ?? colorMap.academic;
  return (
    <span style={{
      fontSize: 10, fontWeight: 600,
      color: s.color, background: s.bg,
      border: `1px solid ${s.border}`,
      borderRadius: 999, padding: '2px 8px',
      whiteSpace: 'nowrap',
    }}>
      {status}
    </span>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div>
      <p style={{
        fontSize: 10, fontWeight: 600,
        color: 'var(--color-muted)',
        letterSpacing: '0.1em', textTransform: 'uppercase',
        marginBottom: 4,
      }}>
        {label}
      </p>
      <p style={{
        fontSize: 'clamp(13px, 1.2vw, 14px)',
        fontWeight: 500, color: 'var(--color-primary)',
        lineHeight: 1.4,
      }}>
        {value}
      </p>
    </div>
  );
}

function NarrativeBlock({ label, text }) {
  if (!text) return null;
  return (
    <div>
      <p style={{
        fontSize: 10, fontWeight: 600,
        color: 'var(--color-muted)',
        letterSpacing: '0.1em', textTransform: 'uppercase',
        marginBottom: 5,
      }}>
        {label}
      </p>
      <p style={{
        fontSize: 'clamp(12px, 1.2vw, 14px)',
        lineHeight: 1.75, color: 'var(--color-secondary)',
        maxWidth: 680,
      }}>
        {text}
      </p>
    </div>
  );
}

function Divider() {
  return (
    <span style={{
      width: 1, height: 11,
      background: 'var(--color-divider)',
      display: 'inline-block', flexShrink: 0,
    }} />
  );
}
