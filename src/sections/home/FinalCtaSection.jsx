import Button from '../../components/ui/Button';
import { routes } from '../../utils/routes';

function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] px-6 py-16 text-center shadow-2xl shadow-black/30 backdrop-blur-2xl sm:px-10">
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Ready to improve how your business works?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-400">
          Get in touch and we will help you identify where custom software, automation, or AI can
          save time, reduce manual work, and improve operations.
        </p>

        <div className="mt-8">
          <Button href={routes.contact}>Get in touch</Button>
        </div>
      </div>
    </section>
  );
}

export default FinalCtaSection;