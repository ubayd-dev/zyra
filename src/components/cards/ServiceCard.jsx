import GlassCard from '../ui/GlassCard';

function ServiceCard({ title, description }) {
  return (
    <GlassCard className="transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.07]">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-zinc-400">{description}</p>
    </GlassCard>
  );
}

export default ServiceCard;