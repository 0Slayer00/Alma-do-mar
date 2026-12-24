import { useEffect, useState } from 'react';

const images = [
  'https://images.pexels.com/photos/31415307/pexels-photo-31415307.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/858508/pexels-photo-858508.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/31393436/pexels-photo-31393436.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % images.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={src}
            alt=""
            className="h-full w-full animate-ken-burns object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/55 to-ink-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(8,9,11,0.55)_100%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p
          className="mb-6 text-xs font-medium tracking-[0.5em] text-gold-400 uppercase animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          Matosinhos · Restaurante Japonês
        </p>
        <h1
          className="font-display text-6xl font-medium leading-[1.05] text-white text-balance animate-fade-up sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '400ms' }}
        >
          Alma <span className="italic text-gold-300">do</span> Mar
        </h1>
        <p
          className="mx-auto mt-6 max-w-xl text-lg font-light leading-relaxed text-neutral-300 text-balance animate-fade-up sm:text-xl"
          style={{ animationDelay: '650ms' }}
        >
          Onde a tradição japonesa encontra o peixe mais fresco da costa
          matosinhense. Uma experiência de sushi autêntica, servida com alma.
        </p>
        <div
          className="mt-10 flex flex-col items-center justify-center gap-4 animate-fade-up sm:flex-row"
          style={{ animationDelay: '850ms' }}
        >
          <a
            href="#reservas"
            className="w-full rounded-full bg-gold-500 px-8 py-3.5 text-sm font-medium tracking-[0.2em] text-ink-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_0_32px_rgba(201,164,74,0.4)] sm:w-auto"
          >
            Reservar mesa
          </a>
          <a
            href="#menu"
            className="w-full rounded-full border border-white/25 px-8 py-3.5 text-sm tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-all duration-300 hover:border-gold-400 hover:text-gold-300 sm:w-auto"
          >
            Ver menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-neutral-400">
          <span className="text-[10px] tracking-[0.3em] uppercase">Deslize</span>
          <div className="h-10 w-px animate-pulse bg-gradient-to-b from-gold-400 to-transparent" />
        </div>
      </div>
    </section>
  );
}
