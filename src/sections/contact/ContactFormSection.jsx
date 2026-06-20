import { useState } from "react";
import Badge from "../../components/ui/Badge";
import GlassCard from "../../components/ui/GlassCard";

function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="px-3 pb-24 pt-6 sm:px-5 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 px-6 py-16 shadow-glow sm:px-10 lg:rounded-[3rem] lg:px-14 lg:py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(221,241,225,0.24),transparent_22%),radial-gradient(circle_at_5%_88%,rgba(193,224,231,0.18),transparent_24%),linear-gradient(90deg,rgba(0,0,0,0.96),rgba(0,0,0,0.82)_48%,rgba(255,255,255,0.06))]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[length:28px_28px] opacity-30" />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <Badge>Get in touch</Badge>

            <h1 className="mt-6 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              Tell us what you want to improve inside your business.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
              Whether you need custom software, workflow automation, dashboards,
              system integration, or practical AI, share the problem and we will
              help you figure out the right next step.
            </p>

            <div className="mt-10 grid gap-4">
              <ContactStep
                number="01"
                title="Tell us about your workflow"
                description="Share the manual process, system idea, or business bottleneck you want to improve."
              />

              <ContactStep
                number="02"
                title="We review the opportunity"
                description="We look at whether the best solution is software, automation, AI, or a simpler system improvement."
              />

              <ContactStep
                number="03"
                title="We suggest the next step"
                description="If there is a good fit, we can scope the project, estimate the work, and plan the build."
              />
            </div>

            <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
              <p className="text-sm font-medium text-white">
                Not sure what you need yet?
              </p>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                That is fine. You can explain the problem in plain English. We
                will help translate it into a practical system, automation, or
                AI opportunity.
              </p>
            </div>
          </div>

          <GlassCard className="p-5 sm:p-7 lg:p-8">
            {submitted ? (
              <SuccessMessage />
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Full name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                  <FormField
                    label="Work email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Company"
                    name="company"
                    placeholder="Company name"
                  />
                  <FormField
                    label="Website"
                    name="website"
                    placeholder="company.co.za"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Your role"
                    name="role"
                    placeholder="Founder, Manager, etc."
                  />

                  <SelectField label="Company size" name="companySize">
                    <option value="">Select company size</option>
                    <option>1 - 5</option>
                    <option>6 - 10</option>
                    <option>11 - 50</option>
                    <option>51 - 100</option>
                    <option>100+</option>
                  </SelectField>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <SelectField
                    label="What do you need help with?"
                    name="projectType"
                  >
                    <option value="">Select an option</option>
                    <option>Custom business system</option>
                    <option>Workflow automation</option>
                    <option>Dashboard or reporting tool</option>
                    <option>System integration</option>
                    <option>Practical AI solution</option>
                    <option>Not sure yet</option>
                  </SelectField>

                  <SelectField label="Project stage" name="projectStage">
                    <option value="">Select project stage</option>
                    <option>Just exploring</option>
                    <option>We have a clear problem</option>
                    <option>We already have a system idea</option>
                    <option>We need something rebuilt</option>
                    <option>We need ongoing support</option>
                  </SelectField>
                </div>

                <div>
                  <label
                    className="text-sm font-medium text-zinc-300"
                    htmlFor="message"
                  >
                    Project details
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    required
                    placeholder="Tell us about the workflow, current pain point, manual process, or system you want to build."
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm leading-7 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-300/50 focus:bg-black/50"
                  />
                </div>

                <button
                  type="submit"
                  className="group mt-2 inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200"
                >
                  Send message
                  <span className="ml-2 transition group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <p className="text-center text-xs leading-6 text-zinc-500">
                  This form is currently frontend-only. Later you can connect it
                  to EmailJS, Formspree, Netlify Forms, or your own backend API.
                </p>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function ContactStep({ number, title, description }) {
  return (
    <div className="group flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-4 backdrop-blur-xl transition hover:border-cyan-300/30 hover:bg-white/[0.06]">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-black transition group-hover:bg-cyan-200">
        {number}
      </div>

      <div>
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="text-sm font-medium text-zinc-300" htmlFor={name}>
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-300/50 focus:bg-black/50"
      />
    </div>
  );
}

function SelectField({ label, name, children }) {
  return (
    <div>
      <label className="text-sm font-medium text-zinc-300" htmlFor={name}>
        {label}
      </label>

      <div className="relative mt-2">
        <select
          id={name}
          name={name}
          className="w-full appearance-none rounded-2xl border border-white/10 bg-black/35 px-4 py-3 pr-12 text-sm text-white outline-none transition focus:border-cyan-300/50 focus:bg-black/50"
        >
          {children}
        </select>

        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
          ▼
        </span>
      </div>
    </div>
  );
}

function SuccessMessage() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-emerald-300/20 bg-emerald-300/10 p-8 text-center">
      <div className="absolute left-1/2 top-[-120px] h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[80px]" />

      <div className="relative z-10">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-2xl text-black">
          ✓
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-white">
          Message received.
        </h3>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-zinc-300">
          This is currently a demo form. The next step is connecting it to
          EmailJS, Formspree, Netlify Forms, or your own backend API so
          enquiries go somewhere real.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200"
        >
          Send message
        </button>
      </div>
    </div>
  );
}

export default ContactFormSection;
