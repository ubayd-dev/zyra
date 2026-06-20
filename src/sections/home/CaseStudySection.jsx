import GlassCard from '../../components/ui/GlassCard';
import SectionHeader from '../../components/ui/SectionHeader';

const impact = [
  'Faster quote turnaround',
  'Fewer missed enquiries',
  'Better sales follow-up',
  'Clearer view of lost revenue',
  'Less manual admin for staff',
  'Better customer experience',
];

function CaseStudySection() {
  return (
  <section id="case-studies" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Example workflow"
        title="Example: Hardware Store Quote & Stock Workflow"
        description="A practical example of how a business system can reduce manual work and improve sales follow-up."
      />

      <GlassCard className="mt-12 p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Problem
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              The business receives many calls and messages asking for quotes, stock availability,
              prices, and product details. Staff handle these manually, which can lead to slow
              responses, missed follow-ups, and lost sales.
            </p>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Solution
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              We could build a workflow that captures enquiries, helps staff prepare quotes faster,
              checks available stock data where possible, sends follow-up reminders, tracks quote
              status, and reports on potential lost revenue.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Possible impact
            </p>

            <div className="mt-5 grid gap-3">
              {impact.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  );
}

export default CaseStudySection;