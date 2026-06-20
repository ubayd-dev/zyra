// import GlassCard from '../ui/GlassCard';

// function ProcessCard({ number, title, description }) {
//   return (
//     <GlassCard className="p-6">
//       <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
//         {number}
//       </div>

//       <h3 className="text-lg font-semibold text-white">{title}</h3>

//       <p className="mt-3 text-sm leading-7 text-zinc-400">{description}</p>
//     </GlassCard>
//   );
// }

// export default ProcessCard;

import GlassCard from '../ui/GlassCard';

function ProcessCard({ number, title, description }) {
  return (
    <GlassCard className="group relative z-0 p-6 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-3 hover:scale-[1.06] hover:border-cyan-300/40 hover:bg-white/[0.075] hover:shadow-[0_24px_80px_rgba(34,211,238,0.14)]">
      <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-black transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-200">
        {number}
      </div>

      <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-cyan-100">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200">
        {description}
      </p>

      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
      </div>
    </GlassCard>
  );
}

export default ProcessCard;