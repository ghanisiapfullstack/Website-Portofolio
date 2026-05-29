import { Server, Brain, Layout, Wrench } from 'lucide-react';
import SectionHeading from './ui/SectionHeading.jsx';
import { skillGroups } from '../data/skills.js';

const ICONS = {
  backend: Server,
  'ai-ml': Brain,
  frontend: Layout,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="bg-accent-soft/40 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I work with"
          description="An end-to-end toolset that combines scalable backend services, AI integration, and intuitive web interfaces."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = ICONS[group.id] ?? Wrench;
            return (
              <div
                key={group.id}
                className="group relative rounded-2xl border border-hairline bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon size={18} strokeWidth={2} />
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tightish text-ink">
                  {group.title}
                  <span className="text-accent">.</span>
                </h3>

                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-ink/75"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-accent/70"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
