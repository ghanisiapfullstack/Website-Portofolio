import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';
import Button from './ui/Button.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-hairline bg-gradient-to-br from-white via-accent-soft/40 to-white p-8 shadow-soft md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
          />

          <div className="relative max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Get in Touch
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tightish text-ink md:text-4xl">
              Let's build something together
              <span className="text-accent">.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slateGray md:text-lg prose-justify">
              I'm open to Software Engineering internship opportunities,
              collaborations, and friendly conversations about backend or AI/ML
              work. The fastest way to reach me is below.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button as="a" href={`mailto:${profile.email}`} size="lg">
                <Mail size={16} />
                Email Me
              </Button>
              <Button
                as="a"
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                variant="outline"
                size="lg"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
                <ArrowUpRight size={14} />
              </Button>
            </div>

            <p className="mt-6 text-sm text-slateGray">
              Or reach out directly at{' '}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink link-underline hover:text-accent"
              >
                {profile.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
