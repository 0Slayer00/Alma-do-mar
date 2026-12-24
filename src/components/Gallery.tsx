const photos = [
  {
    src: 'https://images.pexels.com/photos/4724481/pexels-photo-4724481.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Bandejo de sushi com molho de soja',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/8951245/pexels-photo-8951245.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Chef a organizar sushi',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/39212613/pexels-photo-39212613.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Bandejo decorada com flor de cerejeira',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/6645975/pexels-photo-6645975.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Mochi variado em bandeja de madeira',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/24964905/pexels-photo-24964905.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Interior do restaurante com lanternas',
    span: 'md:col-span-2',
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="reveal mb-14 text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.4em] text-gold-400 uppercase">
            Galeria
          </p>
          <h2 className="font-display text-4xl font-medium text-white sm:text-5xl">
            Um olhar para a <span className="italic text-gold-300">mesa</span>
          </h2>
        </div>

        <div className="reveal grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {photos.map((p) => (
            <figure
              key={p.src}
              className={`group relative overflow-hidden rounded-2xl ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink-950/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
