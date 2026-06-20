import SectionHeader from '../../components/ui/SectionHeader';
import GlassCard from '../../components/ui/GlassCard';
import { pricingPlans } from '../../data/pricingData';
import { routes } from '../../utils/routes';

function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Pricing"
        title="Flexible packages based on what your business needs."
        description="Every business is different, so we scope the work around the problem, the workflow, and the level of support needed."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <GlassCard key={plan.title} className="flex flex-col p-6">
            <h3 className="text-xl font-semibold text-white">{plan.title}</h3>
            <p className="mt-4 text-3xl font-semibold text-white">{plan.price}</p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{plan.description}</p>

            <div className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex gap-3 text-sm text-zinc-300">
                  <span className="text-cyan-300">•</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <a
              href={routes.contact}
              className="mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
            >
              Enquire now
            </a>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

export default PricingSection;