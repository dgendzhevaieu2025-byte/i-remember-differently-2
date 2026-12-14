import { useEffect, useState } from 'react';

const links = [
  { href: '#stories', label: 'Stories' },
  { href: '#then-now', label: 'Then & now' },
  { href: '#believe', label: 'What you believe' },
  { href: '#about', label: 'About' },
];

export function Nav({ dark }: { dark: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const light = dark && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
        light ? 'text-ivory' : 'bg-ivory/90 text-ink backdrop-blur-sm'
      } ${scrolled && !open ? 'border-b border-ink/10' : ''}`}
    >
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          const m = document.getElementById('main');
          m?.focus();
          m?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <nav className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 md:px-12" aria-label="Main">
        <a href="#top" className="flex items-center gap-3 font-serif text-xl italic">
          <svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true">
            <path d="M0 9 C6 2 10 13 13 7 C15 3 11 2 11 6 C11 10 18 11 26 5" stroke="#A31621" strokeWidth="1.6" fill="none" />
          </svg>
          I Remember Differently
        </a>
        <ul className="hidden items-center gap-7 font-sans text-[13px] lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-thread">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="font-sans text-[13px] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-ivory px-6 pb-8 lg:hidden">
          <ul className="flex flex-col gap-1 pt-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2 font-serif text-3xl">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
