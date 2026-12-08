import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Reveal, SectionKicker } from "@/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  membershipPlans,
  planCompareRows,
  pricingFaqs,
  questionPacks,
} from "@/data/astropalm";
import { cn } from "@/lib/utils";

const Pricing = () => {
  return (
    <Layout>
      <div className="overflow-hidden">
        <section className="relative border-b border-ink/10 bg-ivory pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="absolute inset-0 celestial-grid opacity-70" aria-hidden />
          <div className="relative container-full">
            <Reveal className="mx-auto max-w-3xl text-center">
              <div className="flex justify-center">
                <SectionKicker>Membership & Reports</SectionKicker>
              </div>
              <h1 className="font-serif text-4xl leading-[1.05] text-ink md:text-6xl">
                Choose your <span className="text-shine italic text-primary">orbit.</span>
              </h1>
              <p className="mt-5 leading-7 text-ink/55">Start free. Go deeper when you're ready.</p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                Prices are placeholders
              </p>
            </Reveal>
          </div>
        </section>

        <section id="plans" className="celestial-grid bg-secondary/35 py-20 text-ink md:py-28">
          <div className="container-full">
            <div className="grid gap-5 lg:grid-cols-3">
              {membershipPlans.map((plan, index) => (
                <Reveal key={plan.id} delay={index * 0.08} className="h-full">
                  <article
                    className={cn(
                      "glow-card relative flex h-full flex-col overflow-hidden rounded-3xl border bg-ivory p-7 shadow-celestial sm:p-8",
                      plan.highlighted ? "border-gold/50 ring-1 ring-gold/30" : "border-ink/10",
                    )}
                  >
                    {plan.badge ? (
                      <span className="absolute right-0 top-0 rounded-bl-2xl bg-gold px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
                        {plan.badge}
                      </span>
                    ) : null}
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">{plan.name}</p>
                    <div className="mt-4 flex items-end gap-2">
                      <span className="font-serif text-5xl leading-none text-ink">{plan.price}</span>
                      <span className="pb-1 text-sm text-ink/45">{plan.cadence}</span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-ink/55">{plan.description}</p>
                    <ul className="mt-7 flex-1 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-ink/70">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={1.8} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={plan.href}
                      className={cn(
                        "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                        plan.highlighted
                          ? "bg-gold text-ink hover:bg-ink hover:text-ivory"
                          : "border border-ink/15 text-ink hover:border-gold hover:bg-gold/10",
                      )}
                    >
                      {plan.cta}
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-20">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-serif text-3xl text-ink md:text-4xl">Compare plans.</h2>
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl border border-ink/10 bg-ivory shadow-celestial">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-ink/10 bg-secondary/40">
                        <th className="px-5 py-4 font-serif text-base font-semibold text-ink">Included</th>
                        <th className="px-5 py-4 font-serif text-base font-semibold text-ink">Curious</th>
                        <th className="px-5 py-4 font-serif text-base font-semibold text-ink">Seeker</th>
                        <th className="px-5 py-4 font-serif text-base font-semibold text-ink">Sage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {planCompareRows.map((row) => (
                        <tr key={row.label} className="border-b border-ink/10 last:border-b-0">
                          <th className="px-5 py-4 font-medium text-ink/80">{row.label}</th>
                          <td className="px-5 py-4 text-ink/55">{row.curious}</td>
                          <td className="px-5 py-4 text-ink/55">{row.seeker}</td>
                          <td className="px-5 py-4 text-ink/55">{row.sage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-20">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-serif text-3xl text-ink md:text-4xl">More questions, any time.</h2>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {questionPacks.map((pack) => (
                  <article
                    key={pack.id}
                    className="glow-card relative flex flex-col rounded-3xl border border-ink/10 bg-ivory p-6 shadow-celestial"
                  >
                    {pack.badge ? (
                      <span className="absolute right-0 top-0 rounded-bl-2xl bg-gold px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
                        {pack.badge}
                      </span>
                    ) : null}
                    <h3 className="font-serif text-2xl text-ink">{pack.name}</h3>
                    <p className="mt-3 font-serif text-3xl text-ink">{pack.price}</p>
                    <p className="mt-1 text-sm text-ink/50">{pack.detail}</p>
                    <Link
                      to={pack.href}
                      className="mt-6 inline-flex items-center justify-center rounded-full border border-ink/15 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-gold hover:bg-gold/10"
                    >
                      {pack.cta}
                    </Link>
                  </article>
                ))}
              </div>
            </Reveal>

            <div className="mt-20 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <Reveal>
                <SectionKicker>Questions about plans</SectionKicker>
                <h2 className="font-serif text-3xl leading-tight text-ink md:text-4xl">
                  Everything you need before you choose.
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <Accordion type="single" collapsible className="space-y-3">
                  {pricingFaqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.question}
                      value={`pricing-faq-${index}`}
                      className="glow-card overflow-hidden rounded-2xl border border-ink/10 bg-ivory px-5 last:border-b"
                    >
                      <AccordionTrigger className="py-5 text-left font-serif text-lg font-semibold text-ink hover:no-underline md:text-xl">
                        <span className="pr-5">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-sm leading-7 text-ink/60">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Pricing;
