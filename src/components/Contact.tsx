import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="reveal mb-3 text-xs font-medium tracking-[0.4em] text-gold-400 uppercase">
            Onde Estamos
          </p>
          <h2 className="reveal font-display text-4xl font-medium text-white sm:text-5xl">
            Venha <span className="italic text-gold-300">visitar-nos</span>
          </h2>

          <div className="mt-10 space-y-6">
            <div className="reveal flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-gold-500/10">
                <MapPin className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-medium text-white">Endereço</h3>
                <p className="mt-1 font-light text-neutral-400">
                  Rua Brito Capelo 123, 4450-069 Matosinhos, Portugal
                </p>
              </div>
            </div>
            <div className="reveal flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-gold-500/10">
                <Phone className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-medium text-white">Telefone</h3>
                <a
                  href="tel:+351229000000"
                  className="mt-1 block font-light text-neutral-400 transition-colors hover:text-gold-300"
                >
                  +351 229 000 000
                </a>
              </div>
            </div>
            <div className="reveal flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-gold-500/10">
                <Mail className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-medium text-white">Email</h3>
                <a
                  href="mailto:ola@almadomar.pt"
                  className="mt-1 block font-light text-neutral-400 transition-colors hover:text-gold-300"
                >
                  ola@almadomar.pt
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal">
          <div className="overflow-hidden rounded-2xl border border-ink-600/60">
            <iframe
              title="Mapa do Alma do Mar em Matosinhos"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-8.700%2C41.170%2C-8.650%2C41.195&layer=mapnik&marker=41.1833%2C-8.6750"
              className="h-full min-h-[360px] w-full grayscale-[0.3] invert-[0.9] hue-rotate-180"
              loading="lazy"
            />
          </div>
          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-gold-500/20 bg-ink-800/60 p-6">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" strokeWidth={1.5} />
            <div className="w-full">
              <h3 className="mb-2 font-medium text-white">Horário</h3>
              <div className="grid gap-1 text-sm font-light text-neutral-400 sm:grid-cols-2">
                <p>Ter–Sex · 12h00–15h00 / 19h00–23h00</p>
                <p>Sáb–Dom · 12h30–23h00</p>
                <p>Segunda · Fechado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
