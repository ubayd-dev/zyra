import ProcessCard from '../../components/cards/ProcessCard';
import SectionHeader from '../../components/ui/SectionHeader';
import { processSteps } from '../../data/processData';

function ProcessSection() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Our process"
        title="From business problem to working system."
        description="We move from discovery to deployment with a practical process your team can understand."
      />

      <div className="relative mt-12">
        <div className="absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

        <div className="relative grid gap-5 overflow-visible md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <ProcessCard
              key={step.title}
              number={String(index + 1).padStart(2, '0')}
              {...step}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;