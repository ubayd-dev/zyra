function CarouselPill({ children }) {
  return (
    <div className="min-w-[180px] rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4 text-center text-sm font-medium text-zinc-400 backdrop-blur-xl transition hover:border-white/10 hover:bg-white/[0.06] hover:text-white">
      {children}
    </div>
  );
}

export default CarouselPill;