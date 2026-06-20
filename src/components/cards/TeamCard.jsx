import GlassCard from '../ui/GlassCard';

function TeamCard({ role, description }) {
  return (
    <GlassCard className="p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.07]">
      <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-xl">
        <iconify-icon icon="solar:user-bold-duotone" />
      </div>

      <h3 className="text-xl font-semibold text-white">{role}</h3>
      <p className="mt-4 text-sm leading-7 text-zinc-400">{description}</p>
    </GlassCard>
  );
}

export default TeamCard;