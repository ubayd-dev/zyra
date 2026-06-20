import Button from '../../components/ui/Button';
import { routes } from '../../utils/routes';

const floatingLabels = [
  {
    label: 'Custom Business Systems',
    position: 'left-[7%] top-[27%]',
    dot: 'bg-emerald-300',
  },
  {
    label: 'Workflow Automation',
    position: 'right-[8%] top-[25%]',
    dot: 'bg-sky-300',
  },
  {
    label: 'Internal Tools',
    position: 'left-[8%] bottom-[28%]',
    dot: 'bg-zinc-100',
  },
  {
    label: 'Quote & Sales Automation',
    position: 'right-[10%] bottom-[30%]',
    dot: 'bg-amber-200',
  },
  {
    label: 'Deployment & Support',
    position: 'left-[36%] bottom-[15%]',
    dot: 'bg-lime-200',
  },
];

function HeroSection() {
  return (
    <div className="p-3 sm:p-5 lg:p-8" id="home">
      <section className="relative isolate flex min-h-[84vh] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 shadow-glow lg:rounded-[3rem]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(221,241,225,0.38),transparent_22%),radial-gradient(circle_at_94%_38%,rgba(191,221,225,0.26),transparent_18%),radial-gradient(circle_at_4%_92%,rgba(193,224,231,0.26),transparent_22%),linear-gradient(90deg,rgba(0,0,0,0.96),rgba(0,0,0,0.76)_48%,rgba(255,255,255,0.08))]" />

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[length:28px_28px] opacity-40" />

        <div className="absolute left-1/2 top-0 -z-10 h-full w-px bg-gradient-to-b from-transparent via-white/25 to-transparent" />
        <div className="absolute left-[53%] top-[28%] -z-10 hidden h-[62%] w-px bg-white/15 md:block" />
        <div className="absolute left-[58%] top-[34%] -z-10 hidden h-[48%] w-px bg-white/15 md:block" />

        <main className="relative z-10 mx-auto flex flex-1 max-w-6xl flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
          {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm text-zinc-200 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Built by a focused team of 5 software, automation, and AI specialists
            <span className="text-zinc-400">↗</span>
          </div> */}

          <h1 className="max-w-5xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Software, Automation & AI Systems{' '}
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Built Around Your Business
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg font-light leading-8 text-zinc-300 md:text-xl">
            We help companies improve operations through custom software, workflow automation,
            and practical AI solutions designed around the way their business actually works.
          </p>

          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Button href={routes.contact} className="w-full px-8 py-4 text-base sm:w-auto">
              Get in touch
            </Button>

            <Button
              href={routes.services}
              variant="secondary"
              className="w-full px-8 py-4 text-base sm:w-auto"
            >
              See how it works →
            </Button>
          </div>
        </main>

        {floatingLabels.map((item) => (
          <div
            key={item.label}
            className={`absolute hidden rounded-full border border-white/10 bg-zinc-950/55 px-4 py-2 text-sm text-zinc-200 backdrop-blur-xl xl:flex ${item.position}`}
          >
            <span className={`mr-2 mt-1.5 h-1.5 w-1.5 rounded-full ${item.dot}`} />
            {item.label}
          </div>
        ))}

        {/* <div className="absolute bottom-8 left-8 hidden items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl sm:flex">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
            ↓
          </span>
          Scroll down
        </div> */}
      </section>
    </div>
  );
}

export default HeroSection;