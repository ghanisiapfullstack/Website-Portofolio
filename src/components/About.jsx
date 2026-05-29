import { useState } from 'react';
import {
  Linkedin,
  ArrowUpRight,
  GraduationCap,
  User,
  Sparkles,
  CalendarDays,
  BookOpen,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading.jsx';
import { profile } from '../data/profile.js';
import { useInView } from '../hooks/useInView.js';

const TABS = [
  { id: 'background', label: 'Background', Icon: User },
  { id: 'education', label: 'Education', Icon: GraduationCap },
];

function BackgroundPanel({ data }) {
  return (
    <div
      key="background"
      className="animate-fade-in space-y-6"
    >
      <p className="text-base leading-relaxed text-ink/80 md:text-[17px] prose-justify">
        {data.body}
      </p>

      <div className="flex flex-wrap gap-2">
        {data.highlights.map((item, idx) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 text-xs font-medium text-ink/80 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            style={{ animation: `fadeUp 0.5s ease-out ${idx * 80}ms both` }}
          >
            <Sparkles size={12} className="text-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function EducationPanel({ data }) {
  return (
    <div
      key="education"
      className="animate-fade-in space-y-6"
    >
      <div className="rounded-2xl border border-hairline bg-white p-5 shadow-soft md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <GraduationCap size={18} />
            </div>
            <div>
              <h4 className="text-base font-bold tracking-tightish text-ink">
                {data.institution}
              </h4>
              <p className="mt-0.5 text-sm text-slateGray">{data.degree}</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
            <CalendarDays size={11} />
            <span className="hidden sm:inline">{data.period}</span>
            <span className="sm:hidden">2024 –</span>
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {data.meta.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-hairline bg-accent-soft/30 px-3 py-2.5"
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slateGray">
                {m.label}
              </div>
              <div className="mt-1 text-sm font-bold text-ink">{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slateGray">
          <BookOpen size={13} className="text-accent" />
          Relevant Coursework
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.coursework.map((c, idx) => (
            <span
              key={c}
              className="inline-flex items-center rounded-md border border-hairline bg-white px-2.5 py-1 text-xs font-medium text-ink/75 transition-colors hover:border-accent/60 hover:text-accent"
              style={{ animation: `fadeUp 0.5s ease-out ${idx * 60}ms both` }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const [activeTab, setActiveTab] = useState('background');
  const [introRef, introInView] = useInView();
  const [panelRef, panelInView] = useInView();

  return (
    <section id="about" className="relative py-20 md:py-28">
      {/* Soft background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-1/4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title="Engineer in the making"
          description={profile.about.intro}
        />

        <div
          ref={introRef}
          className={[
            'mt-12 grid gap-10 md:grid-cols-12 md:gap-12 transition-all duration-700 ease-out',
            introInView
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4',
          ].join(' ')}
        >
          {/* Tabs / Categories — left column */}
          <aside className="md:col-span-4">
            <div
              role="tablist"
              aria-label="About sections"
              className="flex gap-2 md:flex-col md:gap-1.5"
            >
              {TABS.map((tab, i) => {
                const isActive = activeTab === tab.id;
                const { Icon } = tab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={[
                      'group relative flex flex-1 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300 md:flex-none',
                      isActive
                        ? 'border-accent/40 bg-white shadow-soft'
                        : 'border-transparent bg-transparent hover:bg-white/60',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'flex h-8 w-8 items-center justify-center rounded-lg transition-colors',
                        isActive
                          ? 'bg-accent text-white'
                          : 'bg-accent-soft text-accent group-hover:bg-accent group-hover:text-white',
                      ].join(' ')}
                    >
                      <Icon size={15} />
                    </span>
                    <div className="flex flex-1 flex-col">
                      <span className="text-[10px] font-mono text-slateGray/70">
                        0{i + 1}
                      </span>
                      <span
                        className={[
                          'text-sm font-semibold uppercase tracking-[0.14em] transition-colors',
                          isActive ? 'text-accent' : 'text-ink',
                        ].join(' ')}
                      >
                        {tab.label}
                      </span>
                    </div>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="hidden h-2 w-2 rounded-full bg-accent md:inline-block"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active panel — right column */}
          <div ref={panelRef} className="md:col-span-8">
            <div className="relative pl-6 md:pl-10">
              {/* Animated vertical accent line */}
              <span
                aria-hidden="true"
                className={[
                  'absolute left-0 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-accent via-accent/60 to-transparent',
                  panelInView ? 'animate-grow-line' : 'scale-y-0',
                ].join(' ')}
              />
              <span
                aria-hidden="true"
                className="absolute -left-1 top-2 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_4px_rgba(124,58,237,0.15)]"
              />

              {activeTab === 'background' ? (
                <BackgroundPanel data={profile.about.background} />
              ) : (
                <EducationPanel data={profile.about.education} />
              )}

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent link-underline"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
