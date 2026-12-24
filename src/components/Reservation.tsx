import { FormEvent, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';

export default function Reservation() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="reservas" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/31415307/pexels-photo-31415307.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/90" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6">
        <div className="reveal rounded-3xl border border-gold-500/20 bg-ink-900/80 p-8 backdrop-blur-md sm:p-12">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-medium tracking-[0.4em] text-gold-400 uppercase">
              Reservas
            </p>
            <h2 className="font-display text-4xl font-medium text-white sm:text-5xl">
              Guarde a sua <span className="italic text-gold-300">mesa</span>
            </h2>
            <p className="mt-4 font-light text-neutral-400">
              Sugerimos reserva antecipada, especialmente para jantar e fim de
              semana.
            </p>
          </div>

          {sent ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center animate-fade-up">
              <CheckCircle2 className="h-14 w-14 text-gold-400" strokeWidth={1.5} />
              <h3 className="font-display text-2xl text-white">Pedido recebido</h3>
              <p className="max-w-sm font-light text-neutral-400">
                Obrigado! Entraremos em contacto em breve para confirmar a sua
                reserva. Para grupos acima de 8 pessoas, ligue-nos diretamente.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-2 text-sm tracking-[0.15em] text-gold-400 uppercase underline-offset-4 hover:underline"
              >
                Nova reserva
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
                  Nome
                </span>
                <input
                  required
                  type="text"
                  placeholder="O seu nome"
                  className="rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 text-white placeholder:text-neutral-500 focus:border-gold-500 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
                  Telefone
                </span>
                <input
                  required
                  type="tel"
                  placeholder="+351 ..."
                  className="rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 text-white placeholder:text-neutral-500 focus:border-gold-500 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-gold-400" /> Data
                  </span>
                </span>
                <input
                  required
                  type="date"
                  className="rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 text-white focus:border-gold-500 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-gold-400" /> Pessoas
                  </span>
                </span>
                <select
                  required
                  defaultValue="2"
                  className="rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 text-white focus:border-gold-500 focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n} className="bg-ink-800">
                      {n} {n === 1 ? 'pessoa' : 'pessoas'}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold-400" /> Hora
                  </span>
                </span>
                <select
                  required
                  defaultValue="20:00"
                  className="rounded-lg border border-ink-600 bg-ink-800/80 px-4 py-3 text-white focus:border-gold-500 focus:outline-none"
                >
                  {['12:00', '13:00', '14:00', '19:00', '20:00', '21:00', '22:00'].map(
                    (h) => (
                      <option key={h} value={h} className="bg-ink-800">
                        {h}
                      </option>
                    )
                  )}
                </select>
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full bg-gold-500 px-8 py-3.5 text-sm font-medium tracking-[0.2em] text-ink-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_0_32px_rgba(201,164,74,0.4)] sm:col-span-2"
              >
                Pedir reserva
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
