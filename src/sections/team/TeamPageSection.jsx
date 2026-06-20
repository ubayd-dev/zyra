import TeamCard from '../../components/cards/TeamCard';
import SectionHeader from '../../components/ui/SectionHeader';
import { teamMembers } from '../../data/teamData';

function TeamPageSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <SectionHeader
        eyebrow="Our team"
        title="A focused team of 5 builders."
        description="We are a small technical team combining software engineering, automation, AI, and business analysis. We do not just recommend tools. We design and build systems that fit the way your business actually operates."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <TeamCard key={member.role} {...member} />
        ))}
      </div>
    </section>
  );
}

export default TeamPageSection;