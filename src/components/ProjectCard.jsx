import { useCallback, useState } from 'react';
import {
  Github,
  ArrowUpRight,
  Figma,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import TechPill from './ui/TechPill.jsx';

export default function ProjectCard({ project }) {
  const images = Array.isArray(project.images) ? project.images : [];
  const hasImages = images.length > 0;
  const hasMultiple = images.length > 1;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const goPrev = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (!hasMultiple) return;
      setImgError(false);
      setCurrentIndex((i) => (i - 1 + images.length) % images.length);
    },
    [hasMultiple, images.length]
  );

  const goNext = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (!hasMultiple) return;
      setImgError(false);
      setCurrentIndex((i) => (i + 1) % images.length);
    },
    [hasMultiple, images.length]
  );

  const goTo = useCallback((idx) => {
    setImgError(false);
    setCurrentIndex(idx);
  }, []);

  const handleKeyDown = (e) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const SourceIcon = project.linkType === 'figma' ? Figma : Github;
  const showLiveDemo =
    typeof project.liveUrl === 'string' && project.liveUrl.trim() !== '';

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift">
      {/* Carousel / Screenshot area */}
      <div
        className="relative aspect-[16/9] w-full overflow-hidden bg-accent-soft outline-none"
        tabIndex={hasMultiple ? 0 : -1}
        onKeyDown={handleKeyDown}
        role={hasMultiple ? 'group' : undefined}
        aria-roledescription={hasMultiple ? 'carousel' : undefined}
        aria-label={
          hasMultiple ? `${project.title} screenshots` : undefined
        }
      >
        {hasImages && !imgError ? (
          <>
            {/* Slide track */}
            <div
              className="flex h-full w-full transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {images.map((src, idx) => (
                <div
                  key={src}
                  className="relative h-full w-full shrink-0"
                  aria-hidden={idx !== currentIndex}
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1} of ${images.length}`}
                    className="h-full w-full object-cover"
                    onError={() => idx === currentIndex && setImgError(true)}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>
              ))}
            </div>

            {/* Top-right number badge */}
            <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-ink/80 shadow-soft backdrop-blur">
              {project.number}
            </span>

            {hasMultiple && (
              <>
                {/* Counter — top-left */}
                <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white shadow-soft backdrop-blur">
                  {currentIndex + 1} / {images.length}
                </span>

                {/* Prev arrow */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-white/90 text-ink shadow-soft backdrop-blur transition-all duration-200 hover:bg-white hover:text-accent hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:opacity-0 md:group-hover:opacity-100"
                >
                  <ChevronLeft size={18} />
                </button>

                {/* Next arrow */}
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-white/90 text-ink shadow-soft backdrop-blur transition-all duration-200 hover:bg-white hover:text-accent hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:opacity-0 md:group-hover:opacity-100"
                >
                  <ChevronRight size={18} />
                </button>

                {/* Dots indicator */}
                <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
                  {images.map((_, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          goTo(idx);
                        }}
                        aria-label={`Go to screenshot ${idx + 1}`}
                        aria-current={isActive ? 'true' : 'false'}
                        className={[
                          'h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                          isActive
                            ? 'w-5 bg-white shadow-soft'
                            : 'w-1.5 bg-white/60 hover:bg-white/90',
                        ].join(' ')}
                      />
                    );
                  })}
                </div>
              </>
            )}
          </>
        ) : (
          // Placeholder — when images empty or first image errored
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent-soft via-white to-accent-soft text-accent">
            <ImageIcon size={28} strokeWidth={1.6} />
            <span className="text-xs font-medium tracking-wide text-accent/80">
              {project.title}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-slateGray/70">
              Screenshot pending
            </span>
            <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-ink/80 shadow-soft backdrop-blur">
              {project.number}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tightish text-ink transition-colors group-hover:text-accent">
          {project.title}
          <span className="text-accent">.</span>
        </h3>
        <p className="mt-1 text-sm font-medium text-slateGray">
          {project.tagline}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-ink/75 prose-justify">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechPill key={t}>{t}</TechPill>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-5">
          {showLiveDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-[#6d28d9]"
            >
              <ExternalLink size={16} />
              Live Demo
              <ArrowUpRight size={14} />
            </a>
          )}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            <SourceIcon size={16} />
            {project.linkLabel}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
