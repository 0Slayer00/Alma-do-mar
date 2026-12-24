const items = [
  'Sushi & Sashimi',
  'Peixe fresco de Matosinhos',
  'Omakase',
  'Temaki',
  'Hot Rolls',
  'Vinhos & Saké',
  'Ceviche Nikkei',
  'Gyoza',
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-gold-500/20 bg-ink-900 py-5">
      <div className="flex w-max animate-marquee items-center gap-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-lg italic tracking-wide text-gold-300/90">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-500/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
