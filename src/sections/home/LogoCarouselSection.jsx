import { carouselItems } from '../../data/carouselData';

function LogoCarouselSection() {
  const items = [...carouselItems, ...carouselItems];

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#05070f] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#05070f] to-transparent" />

        <div className="carousel-track flex w-max gap-4">
          {items.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="min-w-[180px] rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4 text-center text-sm font-medium text-zinc-400 backdrop-blur-xl transition hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoCarouselSection;