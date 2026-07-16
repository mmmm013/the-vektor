const services = [
  {
    title: "Process Clarity",
    text: "See what the business actually does, where work enters, who owns it, where it stalls, and what the customer experiences.",
  },
  {
    title: "Operating Control",
    text: "Turn scattered activity into clear steps, decision points, review rules, evidence, ownership, and dependable handoffs.",
  },
  {
    title: "Customer and Delivery Flow",
    text: "Align offers, intake, fulfillment, communication, follow-up, and service recovery around the value the customer expects.",
  },
  {
    title: "Sustainable Improvement",
    text: "Convert lessons learned into best practices, controls, training, measurement, and stronger decisions that can be repeated.",
  },
];

const engagement = [
  {
    step: "01",
    title: "See",
    text: "Establish the current-state truth using the work, systems, evidence, customer path, and operating constraints already present.",
  },
  {
    step: "02",
    title: "Structure",
    text: "Define the value direction, process lanes, ownership, inputs, outputs, decisions, controls, and required evidence.",
  },
  {
    step: "03",
    title: "Stabilize",
    text: "Reduce confusion, repeated mistakes, missed handoffs, unmanaged variation, and work that cannot be verified or sustained.",
  },
  {
    step: "04",
    title: "Improve",
    text: "Use results and lessons learned to strengthen the operating method, customer outcome, management visibility, and growth readiness.",
  },
];

const outcomes = [
  "Clearer ownership and decision authority",
  "Visible customer, product, service, and information flow",
  "Fewer repeated errors and avoidable handoff failures",
  "Practical controls tied to real operating evidence",
  "Stronger readiness for staff, systems, partners, and growth",
  "A repeatable improvement method the business can sustain",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-white/10 bg-neutral-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#top" className="font-semibold tracking-wide text-white">
            THE VEKTOR
          </a>
          <nav className="hidden items-center gap-6 text-sm text-neutral-300 md:flex" aria-label="Primary navigation">
            <a className="hover:text-white" href="#consulting">Consulting</a>
            <a className="hover:text-white" href="#method">Method</a>
            <a className="hover:text-white" href="#outcomes">Outcomes</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200">
          2GDP · GPEx Business Consulting
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-400">
              Gregory D. Putnam
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-tight text-white md:text-7xl">
              Direction for businesses that need clarity, control, and a practical path forward.
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-8 text-neutral-300">
              The Vektor is an independent consulting practice built on GPEx: a disciplined way to see the full business system, organize complex work, stabilize value flow, and improve what customers and operators experience.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="mailto:gregory@gputnammusic.com?subject=The%20Vektor%20Consulting%20Conversation"
                className="rounded-full bg-amber-300 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-amber-200"
              >
                Start a consulting conversation
              </a>
              <a
                href="#consulting"
                className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                Review consulting focus
              </a>
            </div>
          </div>

          <aside className="rounded-3xl border border-amber-400/20 bg-amber-400/10 p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-200">
              The Vektor principle
            </p>
            <p className="mt-4 text-2xl font-semibold leading-9 text-white">
              Improvement must point toward customer value, operating integrity, and evidence strong enough to support the next decision.
            </p>
          </aside>
        </div>
      </section>

      <section id="consulting" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">
              Consulting focus
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Make the business easier to see, operate, improve, and trust.
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-300">
              The work begins with the real operating condition—not a generic template. Existing processes, customer needs, staff actions, systems, information, constraints, and lessons learned become the evidence for a stronger operating design.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="rounded-3xl border border-white/10 bg-neutral-950/70 p-7">
                <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 leading-7 text-neutral-300">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="method" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">
            GPEx method
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            From current-state truth to controlled improvement.
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-300">
            GPEx connects business purpose, customer value, daily work, evidence, controls, learning, and executive action. The method can support a focused repair, a process redesign, an operating review, or a larger improvement program.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {engagement.map((item) => (
            <article key={item.step} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <div className="text-sm font-semibold text-emerald-300">{item.step}</div>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-neutral-300">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="outcomes" className="border-y border-white/10 bg-sky-400/[0.06]">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              Practical outcomes
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
              Better direction must improve how the business actually works.
            </h2>
            <p className="mt-5 leading-8 text-neutral-300">
              A recommendation is not complete until it can be understood, owned, tested, reviewed, and sustained inside the operating environment.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {outcomes.map((outcome) => (
              <div key={outcome} className="rounded-2xl border border-sky-300/15 bg-neutral-950/60 p-5 text-neutral-200">
                {outcome}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">Founder-led</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Built for accountable leadership</h3>
            <p className="mt-4 leading-7 text-neutral-300">
              The Vektor supports leaders who must understand the system, make responsible choices, and connect daily work to the business outcome.
            </p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">Evidence-led</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Learning becomes operating strength</h3>
            <p className="mt-4 leading-7 text-neutral-300">
              Failures, fixes, customer signals, exceptions, and successful practices are captured so improvement is based on evidence rather than memory or assumption.
            </p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">Scale-aware</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Useful now, stronger later</h3>
            <p className="mt-4 leading-7 text-neutral-300">
              The operating design should solve the immediate problem while creating clearer training, reporting, system, partner, and growth paths.
            </p>
          </article>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-amber-300 text-neutral-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">The Vektor · 2GDP</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight">Bring the operating challenge. Start with the truth.</h2>
            <p className="mt-4 text-lg leading-8 text-neutral-800">
              Consulting conversations begin with the business condition, the customer outcome, the evidence available, and the decision that must be made.
            </p>
          </div>
          <a
            href="mailto:gregory@gputnammusic.com?subject=The%20Vektor%20Consulting%20Conversation"
            className="w-fit rounded-full bg-neutral-950 px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
          >
            Contact Gregory D. Putnam
          </a>
        </div>
      </section>

      <footer className="bg-neutral-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Gregory D. Putnam · The Vektor · GPEx</p>
          <p>Normal, Illinois · Business process and operating improvement consulting</p>
        </div>
      </footer>
    </main>
  );
}
