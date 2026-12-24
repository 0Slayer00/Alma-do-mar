import { Award, Fish, Waves } from 'lucide-react';

const features = [
  {
    icon: Fish,
    title: 'Peixe da Lota',
    text: 'Selecionado todas as manhãs na lota de Matosinhos, a poucos minutos da nossa cozinha.',
  },
  {
    icon: Award,
    title: 'Itamae com Alma',
    text: 'Chef com formação em Tóquio e 15 anos de experiência na fusão luso-japonesa.',
  },
  {
    icon: Waves,
    title: 'À Beira-Mar',
    text: 'A poucos passos da praia, onde o mar dita o menu do dia e inspira cada prato.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute top-1/2 -left-40 h-96 w-96 -translate-y-1/2 rounded-full bg-sea-500/10 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div className="reveal relative">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.pexels.com/photos/41022913/pexels-photo-41022913.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Chefs a preparar sushi na cozinha do Alma do Mar"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
          </div>
          <div className="absolute -right-4 -bottom-8 hidden overflow-hidden rounded-2xl border-4 border-ink-950 shadow-2xl sm:block lg:-right-10">
            <img
              src="https://images.pexels.com/photos/26731029/pexels-photo-26731029.jpeg?auto=compress&cs=tinysrgb&w=500"
              alt="Nigiri de salmão"
              loading="lazy"
              className="h-40 w-32 object-cover lg:h-52 lg:w-40"
            />
          </div>
          <div className="absolute -top-6 -left-6 hidden rounded-2xl border border-gold-500/30 bg-ink-900/90 px-6 py-4 backdrop-blur-md sm:block">
            <p className="font-display text-3xl text-gold-400">12</p>
            <p className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
              Anos de história
            </p>
          </div>
        </div>

        <div>
          <p className="reveal mb-3 text-xs font-medium tracking-[0.4em] text-gold-400 uppercase">
            A Nossa História
          </p>
          <h2 className="reveal font-display text-4xl font-medium leading-tight text-white sm:text-5xl">
            Nascido do mar,
            <br />
            feito com <span className="italic text-gold-300">alma</span>
          </h2>
          <p className="reveal mt-6 font-light leading-relaxed text-neutral-400">
            No coração de Matosinhos, o Alma do Mar nasceu de um encontro entre
            duas culturas ligadas pelo oceano. Do lado de cá, a tradição
            pesqueira de uma vila de pescadores. Do outro, a precisão milenar do
            sushi japonês.
          </p>
          <p className="reveal mt-4 font-light leading-relaxed text-neutral-400">
            Cada peça que servimos carrega essa dualidade: o respeito pelo
            ingrediente e a ousadia de quem vive do mar. Sem pressa, sem atalhos.
          </p>

          <div className="mt-10 space-y-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="reveal flex gap-5"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10">
                  <f.icon className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-medium text-white">{f.title}</h3>
                  <p className="mt-1 text-sm font-light text-neutral-400">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
