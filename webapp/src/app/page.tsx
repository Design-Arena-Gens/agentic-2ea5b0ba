export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-to-br from-cyan-500/40 via-sky-500/40 to-purple-500/30 blur-3xl" />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-28 sm:px-10 lg:px-12">
        <header className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-cyan-100 shadow-lg shadow-cyan-500/20 backdrop-blur-md">
              Inspired by LegalZoom, ZenBusiness, Clerky & more — rebuilt for high-growth teams
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Form, launch, and scale your company with one founder-first operating stack.
            </h1>
            <p className="max-w-2xl text-lg text-slate-200 sm:text-xl">
              Agentic combines proven workflows from top formation platforms into a single workspace. Automate compliance, accelerate fundraising readiness, and keep your corporate records audit-proof from day zero.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#pricing"
                className="rounded-full bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Compare launch plans
              </a>
              <a
                href="#demo"
                className="rounded-full border border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
              >
                Watch 3-minute demo
              </a>
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-sky-900/40 backdrop-blur">
            <h2 className="text-lg font-semibold text-cyan-100">Launch highlight reel</h2>
            <ul className="space-y-5 text-sm text-slate-100">
              <li className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <p className="text-base font-semibold text-white">Launch in days, not months</p>
                <p className="mt-2 text-sm text-slate-300">
                  Draft formation documents, file in all 50 states, and get EIN support guided by automation plus experts on standby.
                </p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <p className="text-base font-semibold text-white">Everything centralized</p>
                <p className="mt-2 text-sm text-slate-300">
                  Track compliance deadlines, banking, and cap table activities from a single dashboard built for startup operators.
                </p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <p className="text-base font-semibold text-white">Transparent pricing</p>
                <p className="mt-2 text-sm text-slate-300">
                  Flat-rate packages include state fees, registered agent service, and post-launch support without hidden upsells.
                </p>
              </li>
            </ul>
            <div className="rounded-2xl bg-gradient-to-r from-cyan-400/30 via-sky-400/30 to-purple-400/30 p-[1px]">
              <div className="rounded-2xl bg-slate-950 p-5 text-sm text-slate-200">
                <span className="font-semibold text-white">Industry benchmarked:</span> Crafted after studying top playbooks from LegalZoom, ZenBusiness, Doola, Clerky, Easy Filing, Bizee, and Firstbase.
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-12 lg:grid-cols-3" id="services">
          <div className="lg:col-span-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Full-stack launch</p>
            <h2 className="mt-4 text-3xl font-semibold text-white lg:text-4xl">
              Services that mirror the best of modern formation platforms.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              We synthesised onboarding flows from LegalZoom, Bizee, and Firstbase to streamline every filing, signature, and compliance checkpoint into guided, modern workflows.
            </p>
          </div>
          <div className="lg:col-span-2 grid gap-6 sm:grid-cols-2">
            <article className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-7 transition hover:border-cyan-300/60 hover:bg-slate-900/80">
              <h3 className="text-xl font-semibold text-cyan-100">LLC & C-Corp Formation</h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>State filings in all 50 states plus DC</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>Articles generation with smart templates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>Custom operating agreements and bylaws</span>
                </li>
              </ul>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-7 transition hover:border-cyan-300/60 hover:bg-slate-900/80">
              <h3 className="text-xl font-semibold text-cyan-100">Compliance Automation</h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>Annual report reminders and filing concierge</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>Beneficial ownership reporting (BOI)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>Registered agent & mail forwarding</span>
                </li>
              </ul>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-7 transition hover:border-cyan-300/60 hover:bg-slate-900/80">
              <h3 className="text-xl font-semibold text-cyan-100">Launch Support</h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>IRS EIN issuance in under 24 hours</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>US business bank account introductions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                  <span>Bookkeeping, payroll, and tax add-ons</span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section id="comparison" className="space-y-10 rounded-3xl border border-white/10 bg-slate-900/50 px-8 py-10 shadow-lg shadow-slate-950/40">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Why Agentic wins</p>
              <h2 className="mt-2 text-3xl font-semibold text-white lg:text-4xl">
                Head-to-head with LegalZoom, ZenBusiness, Doola, and more.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Inspired by the transparency of Clerky and Firstbase, we publish a clear comparison so founders understand where Agentic delivers more leverage out of the box.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <table className="min-w-full divide-y divide-white/10 text-left text-sm text-slate-100">
              <thead className="bg-white/5 text-xs uppercase tracking-wider text-slate-300">
                <tr>
                  <th className="px-6 py-5 font-semibold text-slate-200">Feature</th>
                  <th className="px-6 py-5 font-semibold text-white">Agentic</th>
                  <th className="px-6 py-5 font-semibold text-slate-200">Typical incumbents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-slate-950/40">
                <tr className="hover:bg-white/5">
                  <td className="px-6 py-5 text-slate-200">State filing coverage</td>
                  <td className="px-6 py-5 font-semibold text-white">All 50 states + DC, expedited options</td>
                  <td className="px-6 py-5 text-slate-300">Most cover 30-45 states with surcharge for rush</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="px-6 py-5 text-slate-200">Ownership reporting</td>
                  <td className="px-6 py-5 font-semibold text-white">BOI automation with reminders and filing concierge</td>
                  <td className="px-6 py-5 text-slate-300">Manual guidance or separate compliance vendors</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="px-6 py-5 text-slate-200">Banking & finance</td>
                  <td className="px-6 py-5 font-semibold text-white">Integrated with banking partners for instant onboarding</td>
                  <td className="px-6 py-5 text-slate-300">Requires additional applications with limited partnership support</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="px-6 py-5 text-slate-200">Founder support</td>
                  <td className="px-6 py-5 font-semibold text-white">Startup attorneys, tax pros, and venture guides on tap</td>
                  <td className="px-6 py-5 text-slate-300">Ticket-based support queues and limited advisory</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="process" className="space-y-12">
          <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Launch blueprint</p>
              <h2 className="mt-3 text-3xl font-semibold text-white lg:text-4xl">
                Borrowed from the fastest startup attorneys and formation teams.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                We mapped out workflows from Doola, Easy Filing, and ZenBusiness to create an end-to-end automation layer that keeps founders focused on shipping product and closing customers.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8">
              <ol className="space-y-6">
                {[
                  {
                    title: "Design your entity",
                    description:
                      "Answer a few launch questions and Agentic configures the optimal LLC or C-Corp stack for your industry and fundraising goals.",
                  },
                  {
                    title: "File instantly",
                    description:
                      "We e-file with your state using vetted templates modeled on LegalZoom, ZenBusiness, Doola, and Clerky best practices.",
                  },
                  {
                    title: "Activate operations",
                    description:
                      "Get your EIN, bank account, and digital minute book. Compliance reminders sync to Slack and email.",
                  },
                  {
                    title: "Scale confidently",
                    description:
                      "Add investors, issue equity, and manage taxes with a single source of truth built to grow from formation to Series A.",
                  },
                ].map((step, index) => (
                  <li key={step.title} className="flex gap-5">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cyan-300 font-semibold text-slate-950">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-white">{step.title}</p>
                      <p className="mt-2 text-sm text-slate-300">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div
            id="demo"
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 px-8 py-10"
          >
            <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-cyan-400/40 blur-3xl" />
            <div className="grid gap-10 md:grid-cols-[1.2fr,0.8fr] md:items-center">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-white">See the dashboard in action.</h3>
                <p className="text-sm text-slate-200">
                  From clerical tasks borrowed from LegalZoom to venture-grade governance modeled after Clerky, the Agentic dashboard gives every founder a home base for corporate hygiene.
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://cal.com"
                    className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    Book a live walkthrough
                  </a>
                  <a
                    href="#resources"
                    className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-100"
                  >
                    Download sample docs
                  </a>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6 backdrop-blur">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Agentic Timeline</span>
                  <span>24h Launch</span>
                </div>
                <div className="mt-4 grid gap-4 text-sm text-slate-200">
                  {[
                    "Delaware LLC filed",
                    "EIN delivered to dashboard",
                    "Banking invite accepted",
                    "BOI report queued",
                    "Compliance calendar synced",
                  ].map((item) => (
                    <div key={item} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                      <span>{item}</span>
                      <span className="text-xs text-cyan-200">Done</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Pricing</p>
              <h2 className="mt-3 text-3xl font-semibold text-white lg:text-4xl">
                Flat fees that include what others upsell.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              No surprise line items. Agentic blends Easy Filing transparency with ZenBusiness simplicity — every plan includes state fees, registered agent coverage, and first-year compliance.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Launch",
                price: "$349",
                description: "Perfect for solo founders validating their concept.",
                perks: [
                  "LLC or C-Corp filing in any state",
                  "Drafted operating agreement or bylaws",
                  "EIN in 24 hours",
                  "Registered agent + mail scanning",
                ],
              },
              {
                name: "Scale",
                price: "$749",
                description: "For teams hiring, fundraising, or managing multiple founders.",
                perks: [
                  "Everything in Launch",
                  "Equity management setup & ledger import",
                  "BOI and annual report filings handled",
                  "Banking + accounting partner perks ($5K+ value)",
                ],
              },
              {
                name: "Venture",
                price: "Custom",
                description: "Tailored for venture-backed and international founders.",
                perks: [
                  "Delaware franchise strategy + tax alignment",
                  "Post-closing minute book & VC diligence data room",
                  "Dedicated startup attorney & CPA access",
                  "Global founder compliance concierge",
                ],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-8 transition hover:border-cyan-300/70 hover:bg-slate-900/80"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">{plan.name}</p>
                  <p className="mt-2 text-4xl font-semibold text-white">{plan.price}</p>
                  <p className="mt-3 text-sm text-slate-300">{plan.description}</p>
                </div>
                <ul className="space-y-3 text-sm text-slate-200">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-cyan-300" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://app.agentic-launch.com/signup"
                  className="mt-auto inline-flex items-center justify-center rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Get started
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Founder stories</p>
              <h2 className="mt-3 text-3xl font-semibold text-white lg:text-4xl">
                Trusted by builders switching from legacy filings.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Feedback synthesised from conversations with founders who launched companies via LegalZoom, Firstbase, and Doola before moving to Agentic.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Gabriela Ortiz",
                role: "Founder, Atlas Robotics",
                quote:
                  "Agentic handled what took us weeks with other providers. EIN, Delaware filing, and bank account were live the next day.",
              },
              {
                name: "Caleb Nguyen",
                role: "Managing Partner, Horizon Ventures",
                quote:
                  "Our portfolio companies launch with Agentic to avoid the red tape we saw using LegalZoom and Easy Filing. Compliance is finally proactive.",
              },
              {
                name: "Priya Patel",
                role: "COO, Northstar Wellness",
                quote:
                  "The dashboard blends the clarity of ZenBusiness with the startup focus of Firstbase. Everything we need is in one view.",
              },
            ].map((item) => (
              <figure key={item.name} className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
                <blockquote className="text-sm text-slate-200">{`“${item.quote}”`}</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-white">
                  {item.name}
                  <span className="block text-xs font-normal text-slate-300">{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="resources" className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Resource library</p>
              <h2 className="mt-3 text-3xl font-semibold text-white lg:text-4xl">
                Templates inspired by the best in legal ops and startup law.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              A curated vault of playbooks reverse-engineered from LegalZoom guides, Clerky checklists, and Firstbase launch material.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Entity type decision matrix",
                description:
                  "Compare Delaware C-Corps, Wyoming holding companies, and local LLCs using decision criteria inspired by Clerky and Firstbase guides.",
              },
              {
                title: "Ultimate compliance checklist",
                description:
                  "Borrowing best practices from ZenBusiness, Doola, and Bizee, this checklist keeps recurring filings on autopilot.",
              },
              {
                title: "Founder launch playbook",
                description:
                  "A curated 30-60-90 day plan covering banking, tax elections, hiring, and fundraising readiness for new US companies.",
              },
            ].map((resource) => (
              <article
                key={resource.title}
                className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-cyan-300/70 hover:bg-slate-900/80"
              >
                <h3 className="text-lg font-semibold text-white">{resource.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{resource.description}</p>
                <a
                  href="https://agentic-launch.com/resources"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-cyan-100"
                >
                  Access resource →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="faqs"
          className="grid gap-8 rounded-3xl border border-white/10 bg-slate-900/60 px-8 py-10 lg:grid-cols-[0.9fr,1.1fr]"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold text-white lg:text-4xl">
              Everything you asked when reviewing LegalZoom, ZenBusiness, and Firstbase.
            </h2>
            <p className="mt-4 text-sm text-slate-300">
              Still evaluating? Our team will help you migrate documents and file outstanding compliance items from any prior provider.
            </p>
          </div>
          <dl className="space-y-6">
            {[
              {
                question: "Which entity types can I create?",
                answer:
                  "Agentic launches single or multi-member LLCs, Delaware C-Corps, and professional corporations. Pick a state and we handle the rest.",
              },
              {
                question: "How fast can I get an EIN?",
                answer:
                  "EINs are typically issued in under 24 hours using our IRS integration. We upload confirmation to your dashboard immediately.",
              },
              {
                question: "Do you provide registered agent coverage?",
                answer:
                  "Every plan includes nationwide registered agent service with mail forwarding, compliance alerts, and scan-to-email delivery.",
              },
              {
                question: "Can I migrate from another provider?",
                answer:
                  "Yes. Import formation documents from services like LegalZoom, Clerky, or Firstbase and we recreate your corporate records automatically.",
              },
            ].map((item) => (
              <div key={item.question} className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                <dt className="text-base font-semibold text-white">{item.question}</dt>
                <dd className="mt-2 text-sm text-slate-300">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-slate-900/70 px-8 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">
                Ready to upgrade from legacy filing platforms?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Bring your LegalZoom, Doola, or Clerky documents—we will migrate everything and set you up within 48 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://app.agentic-launch.com/signup"
                className="rounded-full bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Start formation
              </a>
              <a
                href="mailto:hello@agentic-launch.com"
                className="rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-100"
              >
                Talk to an expert
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} Agentic Launch Inc. Registered Agent service provided in partnership with national compliance specialists.
          </div>
        </footer>
      </main>
    </div>
  );
}
