import SectionHeader from '../../components/ui/SectionHeader';
import ServiceCard from '../../components/cards/ServiceCard';
import { services } from '../../data/servicesData';

function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <SectionHeader
        eyebrow="What we build"
        title="We build practical systems that improve how your business runs."
        description="From internal dashboards to automated workflows and AI-powered assistants, we design and build solutions that solve real operational problems."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;