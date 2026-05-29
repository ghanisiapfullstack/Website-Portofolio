import { ArrowRight, FolderGit2 } from 'lucide-react';
import Button from './ui/Button.jsx';
import Lanyard from './Lanyard.jsx';
import { profile } from '../data/profile.js';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28"
    >
      {/* Soft background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 -left-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1 text-xs font-medium text-slateGray shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.hero.eyebrow}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tighter2 text-ink sm:text-5xl md:text-6xl">
            {profile.hero.headlineLead}
            <br className="hidden sm:block" />
            <span className="text-ink">
              {profile.hero.headlineAccent}
              <span className="text-accent">.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slateGray md:text-lg">
            {profile.hero.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as="a" href="#contact" size="lg">
              Contact Me
              <ArrowRight size={16} />
            </Button>
            <Button as="a" href="#projects" variant="outline" size="lg">
              <FolderGit2 size={16} />
              Browse Projects
            </Button>
          </div>
        </div>

        {/* Lanyard ID-card style profile */}
        <div className="md:col-span-5">
          <Lanyard />
        </div>
      </div>
    </section>
  );
}



