import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Hand,
  Hash,
  MessageCircleQuestion,
  Sun,
  Upload,
} from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Layout } from "@/components/Layout";
import { NightQuestions } from "@/components/NightQuestions";
import { ReportPreview } from "@/components/ReportPreview";
import { Reveal, SectionKicker } from "@/components/Section";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  blueprintIncludes,
  faqs,
  howItWorksSteps,
  instruments,
  reportFeatures,
  testimonials,
} from "@/data/astropalm";

const stepIcons = [Upload, Compass, BookOpen] as const;

const instrumentIcons = [Hand, Hash, Sun, MessageCircleQuestion] as const;

type Testimonial = (typeof testimonials)[number];

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <figure
    tabIndex={0}
    className="glow-card flex w-[min(82vw,340px)] shrink-0 flex-col rounded-3xl border border-ink/10 bg-white/90 p-6 outline-none focus-visible:ring-1 focus-visible:ring-gold/50"
  >
    <blockquote className="flex-1 text-[15px] leading-7 text-ink/75">“{testimonial.quote}”</blockquote>
    <figcaption className="mt-5 flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-ivory font-serif text-[11px] font-medium tracking-[0.08em] text-primary ring-4 ring-gold/10">
        {testimonial.initials}
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-semibold text-ink">{testimonial.name}</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink/40">{testimonial.city}</span>
      </span>
    </figcaption>
  </figure>
);

const MarqueeRow = ({ items, reverse = false }: { items: readonly Testimonial[]; reverse?: boolean }) => (
  <div
    className={cn(
      "flex w-max hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]",
      reverse ? "animate-marquee-reverse" : "animate-marquee",
    )}
  >
    {[0, 1].map((copy) => (
      <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
        {items.map((testimonial) => (
          <TestimonialCard key={`${copy}-${testimonial.name}`} testimonial={testimonial} />
        ))}
      </div>
    ))}
  </div>
);

const Index = () => {
  const [sampleOpen, setSampleOpen] = useState(false);
  return (
    <Layout>
      <div className="overflow-x-clip">
        <HeroCarousel onViewSample={() => setSampleOpen(true)} />

        <NightQuestions />

        <section aria-label="Included in your Blueprint" className="border-y border-ink/10 bg-secondary/45 py-8">
          <div className="container-full grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {blueprintIncludes.map((item, index) => (
              <div key={item} className="glow-card flex min-h-28 items-center gap-4 rounded-2xl border border-ink/10 bg-ivory/80 px-4 py-5 lg:px-6">
                <span className="font-serif text-xl  text-gold">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xs font-medium leading-5 text-ink/70">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0">
            <img
              src="/images/how-it-works-bg.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-ivory/75" />
            <div className="absolute inset-0 bg-gradient-to-b from-ivory/40 via-transparent to-ivory/70" />
          </div>

          <div className="relative z-10 container-full">
            <Reveal className="mx-auto max-w-2xl text-center">
              <div className="flex justify-center"><SectionKicker>How It Works</SectionKicker></div>
              <h2 className="font-serif text-4xl leading-tight text-ink md:text-6xl">
                Share. Align. <span className="text-shine text-primary">Understand.</span>
              </h2>
            </Reveal>

            <div className="relative mx-auto mt-20 grid max-w-6xl gap-x-8 gap-y-16 md:grid-cols-3">
              <div
                aria-hidden
                className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-8 hidden border-t border-dashed border-gold/50 md:block"
              />
              {howItWorksSteps.map((step, index) => {
                const Icon = stepIcons[index];
                return (
                <Reveal key={step.title} delay={index * 0.1} className="h-full">
                  <div className="group relative flex h-full flex-col items-center pt-8">
                    <div className="absolute top-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold/25 bg-ivory shadow-celestial transition-transform duration-500 group-hover:-translate-y-1">
                      <Icon className="h-7 w-7 text-primary" strokeWidth={1.35} />
                    </div>

                    <div className="flex w-full flex-1 flex-col items-center">
                      <div className="flex w-full flex-1 flex-col rounded-t-[1.35rem] bg-gold px-6 pb-8 pt-14 text-center shadow-celestial">
                        <span className="font-serif text-sm font-semibold tracking-[0.2em] text-ink/55">{step.number}</span>
                        <h3 className="mt-2 font-serif text-2xl font-semibold text-ink md:text-3xl">{step.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-ink/70">{step.description}</p>
                      </div>
                      <div className="-mt-px h-4 w-[90%] rounded-b-xl bg-gold" />
                      <div className="-mt-px h-4 w-[76%] rounded-b-xl bg-gold" />
                      <div className="-mt-px h-4 w-[60%] rounded-b-xl bg-gold" />
                    </div>
                  </div>
                </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="features" className="bg-ivory py-20 text-ink md:py-28">
          <div className="container-full">
            <Reveal className="max-w-2xl">
              <SectionKicker>Four instruments</SectionKicker>
              <h2 className="font-serif text-4xl leading-[1.05] md:text-6xl">Four ways in. <span className="text-shine text-primary">One you.</span></h2>
              <p className="mt-5 max-w-xl leading-7 text-ink/55">Rooted in ancient Vedic tradition, written in calm, everyday English.</p>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {instruments.map((instrument, index) => {
                const Icon = instrumentIcons[index];
                return (
                  <Reveal key={instrument.title} delay={index * 0.08} className="h-full">
                    <Link
                      to={instrument.href}
                      className="glow-card group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/80 p-7 outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-1 focus-visible:ring-gold/50"
                    >
                      <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-light transition-transform duration-500 group-hover:scale-x-100" />
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-serif text-5xl font-light leading-none text-gold">{instrument.number}</span>
                        <div className="flex items-center gap-2">
                          {"badge" in instrument ? (
                            <span className="rounded-full bg-gold/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                              {instrument.badge}
                            </span>
                          ) : null}
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-ivory text-primary">
                            <Icon className="h-[18px] w-[18px]" strokeWidth={1.4} />
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-10 font-serif text-3xl leading-tight text-ink">{instrument.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-ink/55">{instrument.tagline}</p>
                      {"note" in instrument ? (
                        <p className="mt-5 border-t border-gold/30 pt-4 text-xs leading-5 text-ink/60">{instrument.note}</p>
                      ) : null}
                      <span className="mt-auto flex items-center gap-2 pt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-primary">
                        Begin
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

           
          </div>
        </section>

        <ReportPreview />

        <section className="border-y border-ink/10 bg-secondary/40 py-20 md:py-28">
          <div className="container-full grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionKicker>One reading. Three ancient sciences.</SectionKicker>
              <h2 className="font-serif text-4xl leading-[1.05] text-ink md:text-6xl">Palm Reading with <span className="text-shine  text-primary">AI Precision</span></h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-ink/60">Upload clear photos of both palms for an accurate and personalized palm analysis.</p>
              <div className="mt-8 grid max-w-lg grid-cols-2 gap-4">
                <div className="glow-card rounded-2xl border border-ink/15 bg-ivory p-5">
                  <Hand className="h-6 w-6 -scale-x-100 text-primary" strokeWidth={1.3} />
                  <p className="mt-5 font-serif text-2xl text-ink">Left Palm</p>
                  <p className="mt-1 text-xs leading-5 text-ink/50">Natural tendencies & inherited traits</p>
                </div>
                <div className="glow-card rounded-2xl border border-ink/15 bg-ivory p-5">
                  <Hand className="h-6 w-6 text-primary" strokeWidth={1.3} />
                  <p className="mt-5 font-serif text-2xl text-ink">Right Palm</p>
                  <p className="mt-1 text-xs leading-5 text-ink/50">Choices, growth & present direction</p>
                </div>
              </div>
             
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl border border-gold/30" />
                <img
                  src="/images/palm-reading.webp"
                  alt="Left and right open palms on ivory paper with celestial details"
                  className="relative aspect-[4/3] w-full rounded-2xl object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-ink/85 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">Left Palm</div>
                <div className="absolute bottom-4 right-4 rounded-full bg-ink/85 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">Right Palm</div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="testimonials" className="relative overflow-hidden bg-ivory py-20 md:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute right-[12%] top-6 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
          />
          <div className="relative container-full">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SectionKicker>Our Testimonials</SectionKicker>
                <h2 className="font-serif text-4xl leading-tight text-ink md:text-6xl">
                  Said by people <span className="text-shine text-primary">like you.</span>
                </h2>
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">
                Placeholder reader notes
              </p>
            </Reveal>
          </div>

          <div className="relative mt-12 space-y-4 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ivory to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ivory to-transparent sm:w-24" />
            <MarqueeRow items={testimonials.slice(0, Math.ceil(testimonials.length / 2))} />
            <MarqueeRow items={testimonials.slice(Math.ceil(testimonials.length / 2))} reverse />
          </div>
        </section>

        <section id="faq" className="border-t border-ink/10 bg-secondary/35 py-20 md:py-28">
          <div className="container-full grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <Reveal>
              <SectionKicker>Questions</SectionKicker>
              <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Frequently Asked <span className="text-shine  text-primary">Questions</span></h2>
              <p className="mt-5 max-w-sm leading-7 text-ink/55">Find answers about your Destiny Blueprint—birth details, palm photos, delivery, and what's inside the premium PDF.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${index}`}
                    className="glow-card overflow-hidden rounded-2xl border border-ink/10 bg-ivory px-5 last:border-b"
                  >
                    <AccordionTrigger className="py-5 text-left font-serif text-xl font-semibold text-ink hover:no-underline md:text-2xl">
                      <span className="pr-5">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-5 text-sm leading-7 text-ink/60 md:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        <section id="get-report" className="bg-gold/15 py-20 md:py-24">
          <div className="container-full">
            <Reveal>
              <div className="glow-card grid overflow-hidden rounded-3xl border border-gold/35 bg-ivory shadow-celestial lg:grid-cols-[1.35fr_0.65fr]">
                <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                  <SectionKicker>Your path, brought into focus</SectionKicker>
                  <h2 className="max-w-2xl font-serif text-4xl leading-[1.03] text-ink md:text-6xl">Ready for Your <span className="text-shine  text-primary">Destiny Blueprint?</span></h2>
                  <p className="mt-6 max-w-xl leading-7 text-ink/60">Vedic astrology, palmistry, and numerology—unified into one premium report with answers to your personal questions.</p>
                  <div className="mt-7 flex items-end gap-3">
                    <span className="font-serif text-4xl font-semibold text-ink">From free</span>
                    <span className="mb-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary">or $19 · $14.99/mo</span>
                  </div>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link to="/pricing" className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory">
                      Choose a Plan <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <button type="button" onClick={() => setSampleOpen(true)} className="rounded-full border border-ink/20 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold hover:bg-gold/10">
                      View Sample
                    </button>
                  </div>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-ink/40">Private · Vedic · Premium PDF</p>
                </div>
                <div className="relative min-h-80 lg:min-h-full">
                  <img src="/images/astropalm-hero-light.jpg" alt="AstroPalm celestial palm and zodiac artwork" className="absolute inset-0 h-full w-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <Dialog open={sampleOpen} onOpenChange={setSampleOpen}>
        <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-3xl border-gold/30 bg-ivory p-0 text-ink">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-72 overflow-hidden md:min-h-[650px] md:rounded-l-3xl">
              <img src="/images/destiny-report.webp" alt="Sample premium Destiny Blueprint report" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-5 left-5 rounded-full bg-ink/90 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">Illustrative sample</div>
            </div>
            <div className="p-7 md:p-10">
              <DialogHeader>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">AstroPalm · Sample report</p>
                <DialogTitle className="pt-2 font-serif text-4xl font-medium leading-tight">A glimpse inside your Destiny Blueprint</DialogTitle>
                <DialogDescription className="pt-3 leading-6 text-ink/55">A preview of the structure and depth of your personalized premium PDF.</DialogDescription>
              </DialogHeader>
              <div className="mt-7 border-y border-ink/10 py-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-primary">Mahadasha timeline</p>
                    <h3 className="mt-1 font-serif text-2xl">Saturn Mahadasha</h3>
                  </div>
                  <span className="font-serif text-xl text-ink/60">2028 – 2047</span>
                </div>
                <p className="mt-4 font-serif text-xl  leading-7 text-ink/65">A period of major growth, responsibility and long-term stability.</p>
              </div>
              <div className="mt-6 space-y-5">
                {reportFeatures.slice(0, 4).map((feature, index) => (
                  <div key={feature.title} className="grid grid-cols-[30px_1fr] gap-3">
                    <span className="font-serif text-lg  text-gold">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h4 className="font-serif text-xl font-semibold">{feature.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-ink/50">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 rounded-2xl bg-gold/10 p-5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">Personalized Q&A</p>
                <p className="mt-2 font-serif text-xl">Clear, practical answers to each of your 10 questions.</p>
              </div>
              <p className="mt-5 text-xs leading-5 text-ink/40">This is an illustrative preview. Your actual report is calculated and written from your own birth details, palms, and questions.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Index;
