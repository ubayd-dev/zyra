import UseCaseCard from '../../components/cards/UseCaseCard';
import SectionHeader from '../../components/ui/SectionHeader';
import { useCases } from '../../data/useCasesData';

function UseCasesSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Use cases"
        title="Systems and automations we can help build."
        description="We help teams replace slow manual processes with cleaner, smarter, and easier workflows."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {useCases.map((useCase) => (
          <UseCaseCard key={useCase} title={useCase} />
        ))}
      </div>
    </section>
  );
}

export default UseCasesSection;