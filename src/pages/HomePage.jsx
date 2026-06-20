import HeroSection from '../sections/home/HeroSection';
import LogoCarouselSection from '../sections/home/LogoCarouselSection';
import ProblemSection from '../sections/home/ProblemSection';
import ServicesSection from '../sections/home/ServicesSection';
import ProcessSection from '../sections/home/ProcessSection';
import UseCasesSection from '../sections/home/UseCasesSection';
import CaseStudySection from '../sections/home/CaseStudySection';
// import PricingSection from '../sections/home/PricingSection';
import FaqSection from '../sections/home/FaqSection';
import FinalCtaSection from '../sections/home/FinalCtaSection';

function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoCarouselSection />
      <ProblemSection />
      <ServicesSection />
      <ProcessSection />
      <UseCasesSection />
      <CaseStudySection />
      {/* <PricingSection /> */}
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}

export default HomePage;