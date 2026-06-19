import React, { useEffect, useState } from 'react';

const navItems = [
  { label: 'Home', type: 'page', page: 'home' },
  { label: 'Services', type: 'section', section: 'services' },
  { label: 'Process', type: 'section', section: 'process' },
  { label: 'Teams', type: 'page', page: 'team' },
  { label: 'Case Studies', type: 'section', section: 'case-studies' },
  // { label: 'Pricing', type: 'section', section: 'pricing' },
  { label: 'FAQ', type: 'section', section: 'faq' },
];

const floatingLabels = [
  { label: 'AI Opportunity Audit', position: 'left-[7%] top-[27%]', dot: 'bg-emerald-300' },
  { label: 'Workflow Automation', position: 'right-[8%] top-[25%]', dot: 'bg-sky-300' },
  { label: 'Internal AI Assistants', position: 'left-[8%] bottom-[28%]', dot: 'bg-zinc-100' },
  { label: 'Quote & Sales Automation', position: 'right-[10%] bottom-[30%]', dot: 'bg-amber-200' },
  { label: 'Deployment & Support', position: 'left-[36%] bottom-[15%]', dot: 'bg-lime-200' },
];

const painPoints = [
  ['solar:layers-minimalistic-linear', 'Too many AI tools, not enough clarity'],
  ['solar:document-text-linear', 'Manual admin and repetitive workflows'],
  ['solar:graph-down-linear', 'Missed sales opportunities'],
  ['solar:clock-circle-linear', 'Slow quoting, reporting, or support'],
  ['solar:users-group-two-rounded-linear', 'Teams unsure how to use AI properly'],
  ['solar:test-tube-linear', 'AI experiments that never reach production'],
];

const services = [
  {
    number: '01',
    title: 'Identify',
    subtitle: 'Decide what is actually worth building.',
    body: 'We map how work really happens inside your business, find bottlenecks, and prioritise the AI opportunities with the clearest business impact.',
    items: ['Workflow discovery', 'Stakeholder interviews', 'ROI and impact mapping', 'AI readiness report'],
    glow: 'from-emerald-400/10',
  },
  {
    number: '02',
    title: 'Develop',
    subtitle: 'Build it properly so it works from day one.',
    body: 'We design, build and test practical AI systems that connect into your current tools, dashboards, documents, inboxes and operational workflows.',
    items: ['Technical architecture', 'AI assistant builds', 'API and system integrations', 'Testing and guardrails'],
    glow: 'from-sky-400/10',
  },
  {
    number: '03',
    title: 'Adopt',
    subtitle: 'Make AI part of how work gets done.',
    body: 'We help your team understand the system, use it confidently, give feedback, and improve it until it becomes part of daily operations.',
    items: ['Controlled rollout', 'Team enablement sessions', 'Workflow handover', 'Ongoing improvement'],
    glow: 'from-zinc-200/10',
  },
];

const processSteps = [
  ['Discover', 'Understand your business, workflows, pain points and current systems.'],
  ['Identify', 'Find the AI opportunities with the highest business impact.'],
  ['Design', 'Map the solution, user journey, data flow and success metrics.'],
  ['Build & Deploy', 'Develop, test, launch and integrate the AI solution.'],
  ['Train & Improve', 'Train your team, collect feedback and improve the system.'],
];

const useCases = [
  'Automated quote generation',
  'Stock and inventory enquiry assistant',
  'Customer support chatbot',
  'Internal knowledge assistant',
  'Sales follow-up automation',
  'Lead qualification system',
  'Report generation assistant',
  'Admin workflow automation',
  'Missed revenue tracking',
  'AI-powered business dashboards',
  'Document analysis workflows',
  'WhatsApp enquiry routing',
];

const team = [
  ['solar:cpu-linear', 'AI / ML Specialist', 'Models, agents, prompts and evaluation', 'Builds and improves the AI layer behind each solution.'],
  ['solar:server-square-linear', 'Backend Engineer', 'APIs, databases, integrations and reliability', 'Connects AI systems to business data, CRMs, dashboards and operational tools.'],
  ['solar:window-frame-linear', 'Frontend Engineer', 'Dashboards, portals and client-facing interfaces', 'Creates clean interfaces your team can actually use every day.'],
  ['solar:branching-paths-up-linear', 'Automation Engineer', 'Workflows, triggers, CRMs and process automation', 'Turns repetitive steps into reliable automated flows.'],
  ['solar:chart-linear', 'Business Systems Analyst', 'Discovery, requirements, ROI and adoption', 'Translates business problems into clear AI opportunities and success metrics.'],
];

// const pricing = [
//   {
//     name: 'Starter AI Audit',
//     price: 'Custom quote',
//     description: 'For businesses exploring where AI fits.',
//     features: ['Workflow analysis', 'Opportunity roadmap', 'Impact and effort scoring', 'Recommended first build'],
//     cta: 'Get in touch',
//   },
//   {
//     name: 'Automation Build',
//     price: 'Starting from...',
//     description: 'For companies ready to build one focused workflow.',
//     features: ['Everything in Audit', 'Solution design', 'Development and testing', 'Integration support', 'Team training'],
//     cta: 'Start Project',
//     featured: true,
//   },
//   {
//     name: 'AI Partner',
//     price: 'Custom quote',
//     description: 'For ongoing AI systems, support and improvement.',
//     features: ['Multiple workflow builds', 'Continuous optimisation', 'Priority support', 'Monthly AI roadmap', 'Ongoing training'],
//     cta: 'Talk To Us',
//   },
// ];

const faqs = [
  ['Do we need to know what AI solution we want?', 'No. That is what the AI Opportunity Audit is for. We start by understanding your business, then recommend where AI is worth using.'],
  ['Can you work with our existing systems?', 'Yes. We design around your current tools first. Where APIs or exports are available, we can integrate. Where they are not, we find a practical workaround.'],
  ['Do you only build chatbots?', 'No. Chatbots are only one option. We also build quote workflows, reporting assistants, internal knowledge tools, lead systems, dashboards and back-office automations.'],
  ['How long does a project take?', 'A focused audit can take one to two weeks. A build normally takes a few weeks depending on data quality, integrations and scope.'],
  ['Will you train our staff?', 'Yes. Training is part of the offer because a system only creates value when the team trusts it and uses it properly.'],
  ['Can small businesses use this?', 'Yes. Small teams often benefit quickly because one well-built automation can remove a lot of manual admin.'],
];

function Icon({ icon, className = 'text-xl text-zinc-400' }) {
  return <iconify-icon icon={icon} class={className}></iconify-icon>;
}

function SectionBadge({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl">
      <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
      {children}
    </div>
  );
}

function getPageFromHash() {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  if (hash === 'team') return 'team';
  if (hash === 'contact') return 'contact';
  return 'home';
}

function Header({ currentPage, onNavigate, onNavigateSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNav(item) {
    setMenuOpen(false);
    if (item.type === 'page') onNavigate(item.page);
    if (item.type === 'section') onNavigateSection(item.section);
  }

  return (
    <header className="relative z-40 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <button onClick={() => onNavigate('home')} className="flex items-center gap-3 text-left">
        <div className="relative h-9 w-9 rounded-full bg-white">
          <div className="absolute right-1 top-1 h-6 w-6 rounded-full border-4 border-black bg-zinc-200"></div>
        </div>
        <span className="hidden text-lg font-semibold tracking-tight sm:inline">Zyra</span>
      </button>

      <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 text-sm text-zinc-300 shadow-2xl backdrop-blur-xl lg:flex">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNav(item)}
            className={`rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white ${currentPage === item.page ? 'bg-white/10 text-white' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="hidden items-center gap-3 md:flex">
        <button onClick={() => onNavigate('contact')} className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200">
          Get in touch
        </button>
        <button onClick={() => onNavigate('team')} className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2.5 text-sm text-white backdrop-blur-xl transition hover:bg-white/10">
          Teams
        </button>
      </div>

      <button className="rounded-full border border-white/10 bg-white/[0.06] p-3 lg:hidden" onClick={() => setMenuOpen((current) => !current)} aria-label="Toggle menu">
        <Icon icon={menuOpen ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear'} className="text-2xl text-white" />
      </button>

      {menuOpen && (
        <nav className="absolute left-5 right-5 top-20 z-50 rounded-3xl border border-white/10 bg-zinc-950/95 p-4 text-zinc-300 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <button key={item.label} onClick={() => handleNav(item)} className="rounded-2xl px-4 py-3 text-left transition hover:bg-white/10 hover:text-white">
                {item.label}
              </button>
            ))}
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { setMenuOpen(false); onNavigate('contact'); }} className="rounded-2xl bg-white px-4 py-3 text-center font-medium text-black">
                Get in touch
              </button>
              <button onClick={() => { setMenuOpen(false); onNavigate('team'); }} className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-center font-medium text-white">
                Teams
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function SiteShell({ children, currentPage, onNavigate, onNavigateSection }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030303] text-white">
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_70%_10%,rgba(206,232,218,0.18),transparent_24%),radial-gradient(circle_at_8%_70%,rgba(179,208,216,0.14),transparent_28%),linear-gradient(180deg,#020202,#050505_45%,#000)]"></div>
      <div className="fixed inset-0 -z-10 opacity-[0.18] bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:64px_64px] hero-radial-mask"></div>

      <Header currentPage={currentPage} onNavigate={onNavigate} onNavigateSection={onNavigateSection} />
      {children}
      <Footer onNavigate={onNavigate} onNavigateSection={onNavigateSection} />
    </div>
  );
}

function LandingPage({ onNavigate, onNavigateSection }) {
  return (
    <>
      <div className="p-3 sm:p-5 lg:p-8" id="home">
        <div className="relative isolate flex min-h-[84vh] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 shadow-glow lg:rounded-[3rem]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(221,241,225,0.38),transparent_22%),radial-gradient(circle_at_94%_38%,rgba(191,221,225,0.26),transparent_18%),radial-gradient(circle_at_4%_92%,rgba(193,224,231,0.26),transparent_22%),linear-gradient(90deg,rgba(0,0,0,0.96),rgba(0,0,0,0.76)_48%,rgba(255,255,255,0.08))]"></div>
          <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[length:28px_28px]"></div>
          <div className="absolute left-1/2 top-0 -z-10 h-full w-px bg-gradient-to-b from-transparent via-white/25 to-transparent"></div>
          <div className="absolute left-[53%] top-[28%] -z-10 hidden h-[62%] w-px bg-white/15 md:block"></div>
          <div className="absolute left-[58%] top-[34%] -z-10 hidden h-[48%] w-px bg-white/15 md:block"></div>

          <main className="relative z-10 mx-auto flex flex-1 max-w-6xl flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
            {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm text-zinc-200 backdrop-blur-xl">
              <Icon icon="solar:stars-linear" className="text-base text-white" />
              Built by a focused team of 5 AI and software specialists
              <Icon icon="solar:arrow-right-up-linear" className="text-base text-white" />
            </div> */}

            <h1 className="max-w-5xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              AI Systems That Actually{' '}
              <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">Transform Your Business</span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg font-light leading-8 text-zinc-300 md:text-xl">
              We help companies identify high-impact AI opportunities, build the right solutions, deploy them into daily operations, and train teams to use them with confidence.
            </p>

            <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
              <button onClick={() => onNavigate('contact')} className="w-full rounded-full bg-white px-8 py-4 text-center text-base font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200 sm:w-auto">
                Get in touch
              </button>
              <button onClick={() => onNavigateSection('services')} className="w-full rounded-full border border-white/10 bg-white/[0.06] px-8 py-4 text-center text-base font-medium text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto">
                See How It Works
              </button>
            </div>
          </main>

          {floatingLabels.map((item) => (
            <div key={item.label} className={`absolute hidden rounded-full border border-white/10 bg-zinc-950/55 px-4 py-2 text-sm text-zinc-200 backdrop-blur-xl xl:flex ${item.position}`}>
              <span className={`mr-2 mt-1.5 h-1.5 w-1.5 rounded-full ${item.dot}`}></span>
              {item.label}
            </div>
          ))}

          <div className="absolute bottom-8 left-8 hidden items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl sm:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
              <Icon icon="solar:arrow-down-linear" className="text-base text-black" />
            </span>
            Scroll down
          </div>
        </div>
      </div>

      {/* <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
        <div className="fade-x-mask grid grid-cols-2 gap-4 text-center text-sm font-medium text-zinc-600 sm:grid-cols-4 lg:grid-cols-6">
          {['AI Strategy', 'Automation', 'Software', 'Training', 'Deployment', 'Support'].map((logo) => (
            <div key={logo} className="rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4">{logo}</div>
          ))}
        </div>
      </section> */}

<section className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
  <div className="relative overflow-hidden">
    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#05070f] to-transparent" />
    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#05070f] to-transparent" />

    <div className="carousel-track flex w-max gap-4">
      {[
        ...[
          'AI Strategy',
          'Workflow Automation',
          'Custom Software',
          'Team Training',
          'Deployment',
          'Support',
          'AI Assistants',
          'Business Systems',
          'Process Mapping',
          'Data Insights',
          'Sales Automation',
          'Reporting Tools',
        ],
        ...[
          'AI Strategy',
          'Workflow Automation',
          'Custom Software',
          'Team Training',
          'Deployment',
          'Support',
          'AI Assistants',
          'Business Systems',
          'Process Mapping',
          'Data Insights',
          'Sales Automation',
          'Reporting Tools',
        ],
      ].map((logo, index) => (
        <div
          key={`${logo}-${index}`}
          className="min-w-[180px] rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4 text-center text-sm font-medium text-zinc-400 backdrop-blur-xl transition hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
        >
          {logo}
        </div>
      ))}
    </div>
  </div>
</section>

      <ProblemSection />
      <ServicesSection />
      <ProcessSection />
      <UseCasesSection />
      <CaseStudySection />
      {/* <PricingSection onNavigate={onNavigate} /> */}
      <FaqSection />
      <FinalCta onNavigate={onNavigate} />
    </>
  );
}

function ProblemSection() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div>
        <SectionBadge>The problem</SectionBadge>
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">
          Most businesses know AI is powerful. <span className="text-zinc-500">They just do not know where it fits.</span>
        </h2>
        <p className="mt-6 text-lg font-light leading-8 text-zinc-400">
          The real gap is not access to AI tools. It is knowing which workflow to improve, what to build, and how to make the team adopt it.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {painPoints.map(([icon, label]) => (
          <div key={label} className="group rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-6 transition hover:bg-white/[0.06]">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
              <Icon icon={icon} />
            </div>
            <p className="text-lg leading-7 text-zinc-200">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl border-t border-white/10 px-6 py-24 sm:px-8">
      <div className="mb-16 max-w-3xl">
        <SectionBadge>Services</SectionBadge>
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">From trying AI to trusting it.</h2>
        <p className="mt-6 text-lg font-light leading-8 text-zinc-400">
          We keep the offer simple: identify what matters, develop the system, then help your team adopt it properly.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/70 p-8 transition hover:-translate-y-1 hover:bg-zinc-900/80">
            <div className={`absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${service.glow} to-transparent opacity-80`}></div>
            <div className="relative">
              <div className="mb-8 text-sm text-zinc-500">{service.number}</div>
              <h3 className="text-4xl font-medium tracking-[-0.04em]">{service.title}</h3>
              <p className="mt-3 text-xl text-zinc-300">{service.subtitle}</p>
              <p className="mt-5 min-h-[112px] text-base font-light leading-7 text-zinc-400">{service.body}</p>
              <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                {service.items.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-zinc-300">
                    <Icon icon="solar:check-circle-linear" className="text-lg text-zinc-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <SectionBadge>Process</SectionBadge>
          <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">From discovery to deployment.</h2>
        </div>
        <p className="max-w-md text-lg font-light leading-8 text-zinc-400">A clear path from business problem to working system, without getting stuck in endless AI experiments.</p>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-0 h-full w-px bg-white/10 lg:left-0 lg:top-12 lg:h-px lg:w-full"></div>
        <div className="relative grid gap-8 lg:grid-cols-5">
          {processSteps.map(([title, text], index) => (
            <div key={title} className="relative flex gap-5 pl-16 lg:block lg:pl-0 lg:pr-6">
              <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black text-zinc-300 lg:static lg:mb-6">
                {index + 1}
              </div>
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  return (
    <section className="mx-auto max-w-7xl border-t border-white/10 px-6 py-24 sm:px-8">
      <div className="mb-12 max-w-3xl">
        <SectionBadge>Use cases</SectionBadge>
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">AI opportunities we can help unlock.</h2>
        <p className="mt-6 text-lg font-light leading-8 text-zinc-400">Practical systems for businesses that deal with enquiries, quotes, admin, reporting and follow-ups.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        {useCases.map((item) => (
          <div key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-zinc-300 transition hover:bg-white/10 hover:text-white">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

function CaseStudySection() {
  return (
    <section id="case-studies" className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
      <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-zinc-950/80 p-8 shadow-glow md:p-12 lg:p-16">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-amber-200/10 blur-[90px]"></div>
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-200/10 blur-[90px]"></div>

        <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionBadge>Case study preview</SectionBadge>
            <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Hardware Store Quote Automation</h2>
            <p className="mt-6 text-lg font-light leading-8 text-zinc-400">
              A practical example for a business receiving lots of calls and messages asking for pricing, stock availability and quotes.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              ['Problem', 'Staff manually handle quote requests, check stock, type responses, follow up late and lose visibility on missed revenue.'],
              ['Solution', 'An AI-assisted quote workflow captures enquiries, checks available data, drafts quotes, alerts staff, follows up and tracks quote outcomes.'],
              ['Impact', 'Faster turnaround, fewer missed enquiries, clearer lost-revenue tracking and less admin for the team.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[1.5rem] border border-white/10 bg-black/45 p-6">
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-2 leading-7 text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// function PricingSection({ onNavigate }) {
//   return (
//     <section id="pricing" className="mx-auto max-w-7xl border-t border-white/10 px-6 py-24 sm:px-8">
//       <div className="mb-16 text-center">
//         <SectionBadge>Pricing</SectionBadge>
//         <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Simple project-based engagement.</h2>
//       </div>

//       <div className="grid gap-6 lg:grid-cols-3">
//         {pricing.map((tier) => (
//           <div key={tier.name} className={`relative flex flex-col rounded-[2rem] border p-8 ${tier.featured ? 'border-white/25 bg-zinc-900 shadow-glow lg:-translate-y-4' : 'border-white/10 bg-white/[0.035]'}`}>
//             {tier.featured && <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-1 text-sm font-medium text-black">Most popular</div>}
//             <h3 className="text-2xl font-medium">{tier.name}</h3>
//             <p className="mt-3 min-h-[56px] text-zinc-400">{tier.description}</p>
//             <div className="mt-7 text-3xl font-medium tracking-tight">{tier.price}</div>
//             <div className="mt-8 flex-1 space-y-3 border-t border-white/10 pt-6">
//               {tier.features.map((feature) => (
//                 <div key={feature} className="flex items-center gap-3 text-zinc-300">
//                   <Icon icon="solar:check-circle-linear" className={tier.featured ? 'text-lg text-emerald-300' : 'text-lg text-zinc-500'} />
//                   {feature}
//                 </div>
//               ))}
//             </div>
//             <button onClick={() => onNavigate('contact')} className={`mt-8 rounded-full px-6 py-3 text-center font-medium transition ${tier.featured ? 'bg-white text-black hover:bg-zinc-200' : 'border border-white/10 bg-white/[0.04] text-white hover:bg-white/10'}`}>
//               {tier.cta}
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-4xl border-t border-white/10 px-6 py-24 sm:px-8">
      <div className="mb-12 text-center">
        <SectionBadge>FAQ</SectionBadge>
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Questions, answered.</h2>
      </div>

      <div className="space-y-4">
        {faqs.map(([question, answer]) => (
          <details key={question} className="group overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.035] [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 text-lg font-medium">
              {question}
              <span className="transition group-open:rotate-180"><Icon icon="solar:alt-arrow-down-linear" /></span>
            </summary>
            <p className="px-6 pb-6 leading-7 text-zinc-400">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta({ onNavigate }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
      <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-zinc-950/85 p-8 text-center shadow-glow md:p-14">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-zinc-200/12 blur-[100px]"></div>
        <div className="relative mx-auto max-w-3xl">
          <SectionBadge>Get in touch</SectionBadge>
          <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Ready to find the AI opportunities hiding inside your business?</h2>
          <p className="mt-6 text-lg font-light leading-8 text-zinc-400">Get in touch and we will help you understand where AI can save time, improve operations or create new revenue opportunities.</p>
          <button onClick={() => onNavigate('contact')} className="mt-9 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200">
            Open Get in Touch Form
          </button>
        </div>
      </div>
    </section>
  );
}

function PageHero({ badge, title, subtitle, children }) {
  return (
    <section className="px-3 pb-10 sm:px-5 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 px-6 py-20 text-center shadow-glow sm:px-10 lg:rounded-[3rem] lg:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_20%,rgba(221,241,225,0.28),transparent_22%),radial-gradient(circle_at_10%_90%,rgba(193,224,231,0.22),transparent_24%),linear-gradient(90deg,rgba(0,0,0,0.96),rgba(0,0,0,0.78)_55%,rgba(255,255,255,0.05))]"></div>
        <div className="absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[length:28px_28px]"></div>
        <SectionBadge>{badge}</SectionBadge>
        <h1 className="mx-auto max-w-5xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.06em] sm:text-6xl md:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-7 max-w-3xl text-lg font-light leading-8 text-zinc-300 md:text-xl">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

function TeamPage({ onNavigate }) {
  return (
    <>
      <PageHero
        badge="Team"
        title="A focused team of 5 builders."
        subtitle="We combine AI, software engineering, automation and business analysis so your AI project moves from idea to working system."
      >
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button onClick={() => onNavigate('contact')} className="rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200">Work with us</button>
          <button onClick={() => onNavigate('home')} className="rounded-full border border-white/10 bg-white/[0.06] px-8 py-4 font-medium text-white transition hover:bg-white/10">Back to home</button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="grid gap-4 text-center sm:grid-cols-3">
          {[
            ['5', 'core team members'],
            ['3', 'delivery phases'],
            ['1', 'goal: business impact'],
          ].map(([value, label]) => (
            <div key={label} className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8">
              <div className="text-5xl font-medium tracking-[-0.05em]">{value}</div>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-zinc-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {team.map(([icon, role, description, longDescription]) => (
            <article key={role} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/70 p-7 transition hover:-translate-y-1 hover:bg-zinc-900/80">
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/5 to-transparent"></div>
              <div className="relative">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/35">
                  <Icon icon={icon} className="text-2xl text-zinc-300" />
                </div>
                <h2 className="text-2xl font-medium tracking-[-0.03em]">{role}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-500">{description}</p>
                <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-zinc-400">{longDescription}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-zinc-950/85 p-8 shadow-glow md:p-12">
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-200/10 blur-[90px]"></div>
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <SectionBadge>How we work</SectionBadge>
              <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Small team. Clear ownership. Fast delivery.</h2>
            </div>
            <div className="grid gap-4">
              {['We start with business problems, not AI hype.', 'We design systems your team can actually use.', 'We train, hand over and improve after launch.'].map((item) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/35 p-5 text-zinc-300">
                  <Icon icon="solar:check-circle-linear" className="text-xl text-emerald-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageHero
        badge="Get in touch"
        title="Tell us what you want AI to fix."
        subtitle="Share a few details about your company, your current workflow and the problem you want to solve. We will help you identify where AI can create measurable impact."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-zinc-950/85 p-6 shadow-glow md:p-10 lg:p-14">
          <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-zinc-200/12 blur-[100px]"></div>
          <div className="absolute left-0 bottom-0 h-[360px] w-[360px] rounded-full bg-emerald-200/10 blur-[100px]"></div>

          <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionBadge>Contact form</SectionBadge>
              <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Ready to transform your business with AI?</h2>
              <p className="mt-6 text-lg font-light leading-8 text-zinc-400">
                This form is currently a front-end demo. Later you can connect it to Formspree, EmailJS, Netlify Forms or your own ASP.NET/Node backend.
              </p>

              <div className="mt-10 grid gap-4">
                {[
                  ['solar:map-point-linear', 'Based in Cape Town, South Africa'],
                  ['solar:global-linear', 'Working with clients locally and globally'],
                  ['solar:letter-linear', 'zyra@agency.co.za'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-zinc-300">
                    <Icon icon={icon} />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:p-8">
              {sent && (
                <div className="mb-6 rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4 text-sm text-emerald-100">
                  Demo form submitted. Next step: connect this to a real email/backend service.
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm text-zinc-400">
                  First Name
                  <input required className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30" placeholder="Thaqib" />
                </label>
                <label className="grid gap-2 text-sm text-zinc-400">
                  Last Name
                  <input required className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30" placeholder="Ubayd" />
                </label>
                <label className="grid gap-2 text-sm text-zinc-400">
                  Work Email
                  <input required type="email" className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30" placeholder="you@company.com" />
                </label>
                <label className="grid gap-2 text-sm text-zinc-400">
                  Company
                  <input required className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30" placeholder="Company name" />
                </label>
                <label className="grid gap-2 text-sm text-zinc-400 sm:col-span-2">
                  Company Website
                  <input type="url" className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30" placeholder="https://company.co.za" />
                </label>
                <label className="grid gap-2 text-sm text-zinc-400">
                  Your Role
                  <select className="rounded-2xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none transition focus:border-white/30">
                    <option>CEO / Founder</option>
                    <option>COO / Head of Operations</option>
                    <option>CFO / Finance Lead</option>
                    <option>CIO / CTO / Head of Data</option>
                    <option>Manager</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm text-zinc-400">
                  Company Size
                  <select className="rounded-2xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none transition focus:border-white/30">
                    <option>1 - 10 employees</option>
                    <option>11 - 50 employees</option>
                    <option>51 - 100 employees</option>
                    <option>101 - 500 employees</option>
                    <option>500+ employees</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm text-zinc-400 sm:col-span-2">
                  Budget Range
                  <select className="rounded-2xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none transition focus:border-white/30">
                    <option>Not sure yet</option>
                    <option>Starter audit</option>
                    <option>Small automation build</option>
                    <option>Full custom AI system</option>
                    <option>Ongoing AI partner</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm text-zinc-400 sm:col-span-2">
                  Tell Us About Your Project
                  <textarea required rows="5" className="resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-white/30" placeholder="What manual process, enquiry flow, reporting task or team workflow do you want to improve?" />
                </label>
              </div>

              <button className="mt-6 w-full rounded-full bg-white px-6 py-4 font-semibold text-black transition hover:bg-zinc-200">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Footer({ onNavigate, onNavigateSection }) {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/10 px-6 py-10 text-sm text-zinc-500 sm:px-8 md:flex-row">
      <div className="flex items-center gap-3">
        <div className="h-7 w-7 rounded-full bg-white/10 p-1">
          <div className="h-full w-full rounded-full border border-white/30"></div>
        </div>
        <span>© 2026 YourAI Agency. All rights reserved.</span>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        <button onClick={() => onNavigateSection('services')} className="transition hover:text-white">Services</button>
        <button onClick={() => onNavigate('team')} className="transition hover:text-white">Team</button>
        <button onClick={() => onNavigate('contact')} className="transition hover:text-white">Contact</button>
        <button onClick={() => onNavigate('home')} className="transition hover:text-white">Home</button>
      </div>
    </footer>
  );
}

function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [pendingSection, setPendingSection] = useState(null);

  useEffect(() => {
    function handleHashChange() {
      setPage(getPageFromHash());
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (pendingSection && page === 'home') {
      const timeout = setTimeout(() => {
        document.getElementById(pendingSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPendingSection(null);
      }, 80);
      return () => clearTimeout(timeout);
    }

    if (!pendingSection) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [page, pendingSection]);

  function navigate(pageName) {
    setPendingSection(null);
    window.location.hash = pageName === 'home' ? '#/' : `#/${pageName}`;
    setPage(pageName);
  }

  function navigateSection(sectionId) {
    if (page !== 'home') {
      setPendingSection(sectionId);
      window.location.hash = '#/';
      setPage('home');
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <SiteShell currentPage={page} onNavigate={navigate} onNavigateSection={navigateSection}>
      {page === 'team' && <TeamPage onNavigate={navigate} />}
      {page === 'contact' && <ContactPage />}
      {page === 'home' && <LandingPage onNavigate={navigate} onNavigateSection={navigateSection} />}
    </SiteShell>
  );
}

export default App;
