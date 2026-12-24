import { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
  image: string;
};

const menu: Record<string, MenuItem[]> = {
  Sushi: [
    {
      name: 'Salmon Nigiri',
      description: 'Arroz temperado, salmão fresco da lota de Matosinhos, wasabi artesanal',
      price: '3,50',
      image: 'https://images.pexels.com/photos/8951137/pexels-photo-8951137.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Assinatura',
    },
    {
      name: 'Tuna Nigiri',
      description: 'Atum vermelho, arroz Hokkaido, nori tostado',
      price: '4,00',
      image: 'https://images.pexels.com/photos/17332671/pexels-photo-17332671.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Uni Nigiri',
      description: 'Ouriço-do-mar fresco, arroz, cebolinho',
      price: '6,50',
      image: 'https://images.pexels.com/photos/7029264/pexels-photo-7029264.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Sashimi Moriawase',
      description: 'Seleção de 12 fatias: salmão, atum, peixe branco e robalo',
      price: '22,00',
      image: 'https://images.pexels.com/photos/31393434/pexels-photo-31393434.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ],
  Rolls: [
    {
      name: 'Alma Roll',
      description: 'Salmão grelhado, cream cheese, manga, caviar, molho especial da casa',
      price: '12,50',
      image: 'https://images.pexels.com/photos/4248239/pexels-photo-4248239.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Assinatura',
    },
    {
      name: 'Matosinhos Roll',
      description: 'Peixe branco da lota, tempura de camarão, molho ponzu cítrico',
      price: '11,00',
      image: 'https://images.pexels.com/photos/4353087/pexels-photo-4353087.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Spicy Tuna Roll',
      description: 'Atum picante, pepino, sésamo, maionese de wasabi',
      price: '10,50',
      image: 'https://images.pexels.com/photos/28559483/pexels-photo-28559483.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Veggie Garden',
      description: 'Abacate, cenoura, pepino, cogumelo shiitake, gergelim',
      price: '8,50',
      image: 'https://images.pexels.com/photos/28701155/pexels-photo-28701155.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ],
  Entradas: [
    {
      name: 'Edamame Trufado',
      description: 'Feijão edamame, azeite trufado, flor de sal',
      price: '6,00',
      image: 'https://images.pexels.com/photos/24960122/pexels-photo-24960122.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Gyoza de Camarão',
      description: 'Raviolis japoneses, camarão, molho ponzu, chives',
      price: '8,00',
      image: 'https://images.pexels.com/photos/8951087/pexels-photo-8951087.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Tataki de Atum',
      description: 'Lombo de atum selado, molho cítrico, cebolinho frito',
      price: '13,00',
      image: 'https://images.pexels.com/photos/13790212/pexels-photo-13790212.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Ceviche Nikkei',
      description: 'Peixe branco, leite de tigre maracujá, cancha, coentros',
      price: '12,00',
      image: 'https://images.pexels.com/photos/39866688/pexels-photo-39866688.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ],
  Sobremesas: [
    {
      name: 'Mochi Matcha',
      description: 'Mochi de chá verde, gelado de chá matcha, flor de sal',
      price: '6,00',
      image: 'https://images.pexels.com/photos/8963453/pexels-photo-8963453.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Cheesecake Yuzu',
      description: 'Cheesecake japonesa leve, curd de yuzu, crumble de sésamo',
      price: '7,00',
      image: 'https://images.pexels.com/photos/37283918/pexels-photo-37283918.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Mochi Morango',
      description: 'Mochi recheado de morango fresco, pasta de feijão vermelho',
      price: '6,00',
      image: 'https://images.pexels.com/photos/10676682/pexels-photo-10676682.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Wagashi & Chá',
      description: 'Seleção de doces tradicionais com chá matcha ceremonial',
      price: '9,00',
      image: 'https://images.pexels.com/photos/6249717/pexels-photo-6249717.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ],
};

const tabs = Object.keys(menu);

export default function Menu() {
  const [active, setActive] = useState(tabs[0]);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.classList.remove('animate-fade-in');
      void gridRef.current.offsetWidth;
      gridRef.current.classList.add('animate-fade-in');
    }
  }, [active]);

  return (
    <section id="menu" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="reveal mb-14 text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.4em] text-gold-400 uppercase">
            O Nosso Menu
          </p>
          <h2 className="font-display text-4xl font-medium text-white sm:text-5xl">
            Sabores do <span className="italic text-gold-300">Japão</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-light text-neutral-400">
            Seleções que mudam com a marea — preparadas com peixe fresco da
            lota de Matosinhos, todos os dias.
          </p>
        </div>

        <div className="reveal mb-12 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`rounded-full px-6 py-2.5 text-sm tracking-[0.15em] uppercase transition-all duration-300 ${
                active === tab
                  ? 'bg-gold-500 text-ink-950 shadow-[0_0_24px_rgba(201,164,74,0.3)]'
                  : 'border border-ink-600 text-neutral-400 hover:border-gold-500/50 hover:text-gold-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div
          ref={gridRef}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {menu[active].map((item) => (
            <article
              key={item.name}
              className="group relative overflow-hidden rounded-2xl border border-ink-600/60 bg-ink-800/60 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
                {item.tag && (
                  <span className="absolute top-4 left-4 rounded-full bg-gold-500/90 px-3 py-1 text-[10px] font-semibold tracking-[0.15em] text-ink-950 uppercase">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-medium text-white">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-display text-lg text-gold-400">
                    {item.price}€
                  </span>
                </div>
                <p className="mt-2 text-sm font-light leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="reveal mt-10 text-center text-sm text-neutral-500">
          Preços em euros, IVA incluído. Alergias ou restrições? Fale connosco —
          adaptamos com prazer.
        </p>
      </div>
    </section>
  );
}
