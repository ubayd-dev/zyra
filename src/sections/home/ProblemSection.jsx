import SectionHeader from '../../components/ui/SectionHeader';

const painPoints = [
  'Manual admin slows the team down',
  'Important work is stuck in spreadsheets',
  'Customer enquiries and quotes take too long',
  'Existing systems do not connect properly',
  'Reports are slow, outdated, or difficult to prepare',
  'Teams are unsure where software, automation, or AI should fit',
];

function ProblemSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          align="left"
          eyebrow="The problem"
          title="Most businesses do not need more tools. They need better systems."
          description="Many companies rely on manual processes, scattered spreadsheets, disconnected tools, and repetitive admin work. AI can help, but only when the right foundation is in place."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {painPoints.map((point) => (
            <div
              key={point}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-zinc-300 backdrop-blur-xl"
            >
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;