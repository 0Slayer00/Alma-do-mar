import { Fish, Instagram, Facebook, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-ink-600/60 bg-ink-900 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center lg:flex-row lg:justify-between lg:px-10 lg:text-left">
        <div className="flex items-center gap-3">
          <Fish className="h-6 w-6 text-gold-400" strokeWidth={1.5} />
          <div>
            <p className="font-display text-lg tracking-[0.15em] text-white uppercase">
              Alma <span className="text-gold-400">do Mar</span>
            </p>
            <p className="text-xs text-neutral-500">Sushi & Japanese Cuisine · Matosinhos</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-neutral-500">
          <MapPin className="h-4 w-4" />
          <span>Rua Brito Capelo 123, Matosinhos</span>
        </div>

        <div className="flex gap-3">
          {[
            { icon: Instagram, label: 'Instagram' },
            { icon: Facebook, label: 'Facebook' },
          ].map((s) => (
            <a
              key={s.label}
              href="#top"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-600 text-neutral-400 transition-all duration-300 hover:border-gold-500 hover:text-gold-400"
            >
              <s.icon className="h-4 w-4" strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-neutral-600">
        © {new Date().getFullYear()} Alma do Mar. Todos os direitos reservados.
      </p>
    </footer>
  );
}
