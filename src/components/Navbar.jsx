import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './ui/Button.jsx';
import { useScrollSpy } from '../hooks/useScrollSpy.js';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(
    [...NAV_LINKS.map((l) => l.id), 'contact']
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = () => setOpen(false);

  return (
    <header
      className={[
        'sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-300',
        scrolled
          ? 'border-b border-hairline bg-white/80'
          : 'border-b border-transparent bg-white/60',
      ].join(' ')}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-[72px]">
        <a
          href="#home"
          className="text-lg font-bold tracking-tightish text-ink md:text-xl"
          aria-label="Go to home"
        >
          Ghani<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={[
                  'text-sm font-medium transition-colors',
                  isActive
                    ? 'text-accent'
                    : 'text-ink/70 hover:text-ink',
                ].join(' ')}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button as="a" href="#contact" size="sm">
            Get in Touch
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-accent/5 md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          'md:hidden overflow-hidden border-t border-hairline bg-white/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-out',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        ].join(' ')}
      >
        <nav
          className="container-page flex flex-col gap-1 py-4"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={handleNavClick}
                className={[
                  'rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent/5 text-accent'
                    : 'text-ink/80 hover:bg-accent/5 hover:text-ink',
                ].join(' ')}
              >
                {link.label}
              </a>
            );
          })}
          <Button
            as="a"
            href="#contact"
            onClick={handleNavClick}
            size="md"
            className="mt-2 w-full"
          >
            Get in Touch
          </Button>
        </nav>
      </div>
    </header>
  );
}
