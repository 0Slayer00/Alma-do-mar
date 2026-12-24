import { useEffect, useState } from 'react';
import { Fish, Menu as MenuIcon, X } from 'lucide-react';

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#menu', label: 'Menu' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#reservas', label: 'Reservas' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/90 backdrop-blur-md shadow-lg shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-3">
          <Fish className="h-7 w-7 text-gold-400" strokeWidth={1.5} />
          <span className="font-display text-xl font-medium tracking-[0.2em] text-white uppercase">
            Alma <span className="text-gold-400">do Mar</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-light tracking-[0.18em] text-neutral-300 uppercase transition-colors hover:text-gold-400"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#reservas"
            className="rounded-full border border-gold-500/60 px-5 py-2 text-sm tracking-[0.15em] text-gold-300 uppercase transition-all duration-300 hover:bg-gold-500 hover:text-ink-950"
          >
            Reservar
          </a>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="bg-ink-950/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1 px-6 pb-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink-600/40 py-3 text-sm tracking-[0.2em] text-neutral-200 uppercase transition-colors hover:text-gold-400"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
