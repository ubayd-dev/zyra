function UseCaseCard({ title }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-medium text-zinc-300 transition hover:border-cyan-300/30 hover:bg-white/[0.06] hover:text-white">
      {title}
    </div>
  );
}

export default UseCaseCard;