import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-white">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <div className="text-sm text-slateGray">
          <span className="font-bold text-ink">
            Ghani<span className="text-accent">.</span>
          </span>
          <span className="mx-2 text-hairline">/</span>
          &copy; {year} {profile.name}. All rights reserved.
        </div>

        <div className="flex items-center gap-1">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slateGray transition-all hover:-translate-y-0.5 hover:bg-accent/5 hover:text-accent"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slateGray transition-all hover:-translate-y-0.5 hover:bg-accent/5 hover:text-accent"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slateGray transition-all hover:-translate-y-0.5 hover:bg-accent/5 hover:text-accent"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
