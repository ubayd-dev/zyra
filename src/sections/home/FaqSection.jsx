import FaqItem from '../../components/cards/FaqItem';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { faqs } from '../../data/faqData';
import { routes } from '../../utils/routes';

function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <Badge>FAQ</Badge>

          <h2 className="mt-6 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Questions businesses usually ask before starting.
          </h2>

          <p className="mt-5 max-w-lg text-base leading-8 text-zinc-400">
            Clear answers before we recommend, design, or build anything. We keep the process
            practical, transparent, and focused on what your business actually needs.
          </p>

          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
            <p className="text-sm font-medium text-white">
              Still unsure where to start?
            </p>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Tell us about your current workflow and we will help you figure out whether you need
              software, automation, AI, or a simpler process improvement.
            </p>

            <div className="mt-6">
              <Button href={routes.contact}>Get in touch</Button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              {...faq}
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;