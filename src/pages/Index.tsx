import { useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Compass,
  FileText,
  Hand,
  Hash,
  MessageCircleQuestion,
  Moon,
  Sparkles,
  Star,
  Sun,
  Upload,
} from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Layout } from "@/components/Layout";
import { Reveal, SectionKicker } from "@/components/Section";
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
  reportFeatures,
  testimonials,
} from "@/data/astropalm";

const steps = [
  {
    icon: CalendarDays,
    title: "Enter Birth Details",
    description: "Share your date, time and place of birth for an accurate Vedic chart.",
  },
  {
    icon: Upload,
    title: "Upload Palm Photos",
    description: "Upload clear photos of both palms so AI can read your lines and mounts.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Ask 10 Questions",
    description: "Tell us the ten specific questions you want answered in your report.",
  },
  {
    icon: FileText,
    title: "Receive Your Report",
    description: "Get your complete Destiny Blueprint as a premium PDF, ready anytime.",
  },
] as const;

const sciences = [
  {
    icon: Sun,
    title: "Vedic Astrology",
    description: "Your birth chart (Kundli), planetary positions & Mahadasha for life's major phases.",
  },
  {
    icon: Hand,
    title: "Palmistry",
    description: "Analysis of your palm lines, mounts & hand shape to understand your natural traits, strengths & life direction.",
  },
  {
    icon: Hash,
    title: "Numerology",
    description: "The power of your birth numbers to reveal personality, fortune and key life patterns.",
  },
] as const;

const TestimonialCard = ({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) => (
  <figure
    tabIndex={0}
    className="glow-card flex h-full min-h-[280px] w-[min(86vw,340px)] shrink-0 flex-col rounded-2xl border border-ink/10 bg-background p-7 outline-none focus-visible:ring-1 focus-visible:ring-gold/50"
  >
    <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, star) => (
        <Star key={star} className="h-3.5 w-3.5 fill-current" />
      ))}
    </div>
    <blockquote className="mt-7 flex-1 font-serif text-[22px] leading-[1.45] text-ink/75">
      “{testimonial.quote}”
    </blockquote>
    <figcaption className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-serif text-sm text-primary">
        {testimonial.initials}
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">{testimonial.name}</span>
    </figcaption>
  </figure>
);

const Index = () => {
  const [sampleOpen, setSampleOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <Layout>
      <div className="overflow-hidden">
        <HeroCarousel onViewSample={() => setSampleOpen(true)} />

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
              <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Four clear steps to your complete Destiny Blueprint.</h2>
              <p className="mt-5 leading-7 text-ink/55">From birth details to a unified life reading, every part is designed around you.</p>
            </Reveal>

            <div className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.08} className="h-full">
                  <div className="group relative flex h-full flex-col items-center pt-8">
                    <div className="absolute top-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold/25 bg-ivory shadow-celestial transition-transform duration-500 group-hover:-translate-y-1">
                      <step.icon className="h-7 w-7 text-primary" strokeWidth={1.35} />
                    </div>

                    <div className="flex w-full flex-1 flex-col items-center">
                      <div className="flex w-full flex-1 flex-col rounded-t-[1.35rem] bg-gold px-6 pb-8 pt-14 text-center shadow-celestial">
                        <h3 className="font-serif text-xl font-semibold text-ink md:text-2xl">{step.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-ink/70">{step.description}</p>
                      </div>
                      <div className="-mt-px h-4 w-[90%] rounded-b-xl bg-gold" />
                      <div className="-mt-px h-4 w-[76%] rounded-b-xl bg-gold" />
                      <div className="-mt-px h-4 w-[60%] rounded-b-xl bg-gold" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="celestial-grid bg-ivory py-20 text-ink md:py-28">
          <div className="container-full">
            <Reveal className="max-w-2xl">
              <SectionKicker>The sciences</SectionKicker>
              <h2 className="font-serif text-4xl leading-[1.05] md:text-6xl">A Powerful Combination for <span className="text-shine  text-primary">Deeper Insights</span></h2>
              <p className="mt-5 max-w-xl leading-7 text-ink/55">Astrology, palmistry, and numerology—woven into one Destiny Blueprint.</p>
            </Reveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
              {sciences.map((science, index) => (
                <div key={science.title} className="contents">
                  <Reveal delay={index * 0.1} className="h-full">
                    <div className="glow-card h-full rounded-2xl border border-ink/10 bg-background p-8">
                      <science.icon className="h-9 w-9 text-gold" strokeWidth={1.2} />
                      <h3 className="mt-8 font-serif text-3xl text-ink">{science.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-ink/55">{science.description}</p>
                    </div>
                  </Reveal>
                  {index < sciences.length - 1 && (
                    <div className="flex items-center justify-center font-serif text-3xl font-normal text-gold/60 lg:px-1">+</div>
                  )}
                </div>
              ))}
            </div>

           
          </div>
        </section>

        <section id="blueprint" className="bg-ivory py-20 md:py-28">
          <div className="container-full grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="relative">
              <div className="relative mx-auto max-w-[520px]">
                <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-gold/40" />
                <img
                  src="/images/destiny-report.webp"
                  alt="Premium emerald and gold Destiny Blueprint report with Vedic charts"
                  className="relative aspect-[4/5] w-full rounded-2xl object-cover"
                  loading="lazy"
                />
               
              </div>
            </Reveal>

            <div className="flex flex-col justify-center">
              <Reveal>
                <SectionKicker>What's inside</SectionKicker>
                <h2 className="max-w-xl font-serif text-4xl leading-[1.05] text-ink md:text-5xl">Your Personal Destiny Blueprint <span className="text-shine  text-primary">Includes</span></h2>
              </Reveal>
              <div className="mt-9">
                {reportFeatures.map((feature, index) => (
                  <Reveal key={feature.title} delay={index * 0.05}>
                    <div className="group grid grid-cols-[44px_1fr] gap-4 border-t border-ink/10 py-5 last:border-b">
                      <span className="font-serif text-xl  text-gold">{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-ink">{feature.title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-ink/55">{feature.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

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

        <section className="relative overflow-hidden celestial-grid bg-secondary/30 py-20 md:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-gold/5 blur-3xl"
          />

          <div className="relative container-full">
            <Reveal className="mx-auto max-w-3xl text-center">
              <div className="flex justify-center">
                <SectionKicker>Your life timeline</SectionKicker>
              </div>
              <h2 className="font-serif text-4xl leading-[1.05] text-ink md:text-5xl">
                Your Life Timeline &{" "}
                <span className="text-shine italic text-primary">Key Insights</span>
              </h2>
              <p className="mt-5 leading-7 text-ink/55">
                A snapshot of the major planetary period, career windows and life themes from your Destiny Blueprint.
              </p>
            </Reveal>

            <Reveal className="relative mx-auto mt-14 max-w-5xl">
              <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory/95 shadow-celestial backdrop-blur-sm">
                <div className="border-b border-ink/10 bg-gradient-to-r from-gold/15 via-gold/5 to-transparent px-6 py-8 sm:px-10 md:px-12">
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex items-start gap-5">
                      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-ivory shadow-celestial">
                        <Moon className="h-7 w-7 text-primary" strokeWidth={1.2} />
                        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold" />
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-primary">
                          Major planetary period
                        </p>
                        <h3 className="text-shine mt-2 font-serif text-3xl text-ink md:text-4xl">
                          Saturn Mahadasha
                        </h3>
                        <p className="mt-2 text-sm text-ink/50">19-year growth cycle · responsibility · stability</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-gold/35 bg-ivory px-5 py-4 text-left shadow-sm sm:min-w-[11rem]">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">Span</p>
                      <p className="mt-1 font-serif text-2xl text-ink md:text-3xl">2028 – 2047</p>
                    </div>
                  </div>

                  {/* Visual year track */}
                  <div className="mt-10">
                    <div className="relative h-px w-full bg-ink/10">
                      <div className="absolute inset-y-0 left-[18%] right-[8%] bg-gradient-to-r from-gold/40 via-gold to-gold/50" />
                      <span className="absolute left-[18%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-ivory" />
                      <span className="absolute left-[42%] top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
                      <span className="absolute right-[8%] top-1/2 h-3 w-3 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-ivory" />
                    </div>
                    <div className="mt-3 flex justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                      <span>2026</span>
                      <span className="text-primary">2028 start</span>
                      <span>2034</span>
                      <span className="text-primary">2047</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-9 sm:px-10 md:px-12">
                  <blockquote className="relative max-w-3xl">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -left-1 -top-6 font-serif text-6xl leading-none text-gold/25 md:-left-3 md:text-7xl"
                    >
                      “
                    </span>
                    <p className="font-serif text-2xl leading-relaxed text-ink/80 md:text-3xl md:leading-relaxed">
                      A 19-year period of major growth, responsibility and long-term stability.
                    </p>
                  </blockquote>

                  <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {[
                      {
                        number: "01",
                        title: "Key Career Windows",
                        text: "2026 – 2028, 2031 – 2034",
                        icon: Briefcase,
                      },
                      {
                        number: "02",
                        title: "Major Life Themes",
                        text: "Career growth, financial stability, relationship maturity, and inner balance.",
                        icon: Sparkles,
                      },
                      {
                        number: "03",
                        title: "Overall Outlook",
                        text: "A period of steady progress with strong potential for long-term success.",
                        icon: Compass,
                      },
                    ].map((item, index) => (
                      <Reveal key={item.number} delay={index * 0.08} className="h-full">
                        <article className="glow-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-background/90 p-6 md:p-7">
                          <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                          <div className="flex items-center justify-between">
                            <span className="font-serif text-lg italic text-gold">{item.number}</span>
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-primary transition-colors group-hover:border-gold/50 group-hover:bg-gold/20">
                              <item.icon className="h-[18px] w-[18px]" strokeWidth={1.35} />
                            </span>
                          </div>
                          <h4 className="mt-6 font-serif text-xl font-semibold text-ink md:text-2xl">{item.title}</h4>
                          <p className="mt-3 flex-1 text-sm leading-6 text-ink/55">{item.text}</p>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="testimonials" className="bg-ivory py-20 md:py-28">
          <div className="container-full">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SectionKicker>Our Testimonials</SectionKicker>
                <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Guidance that feels <span className="text-shine  text-primary">clear and personal.</span></h2>
              </div>
             
            </Reveal>
          </div>

          {reduceMotion ? (
            <div className="container-full mt-12 flex flex-wrap gap-4">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <div className="relative mt-12 overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ivory to-transparent sm:w-20" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ivory to-transparent sm:w-20" />
              <div className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="flex shrink-0 gap-4 pr-4"
                    aria-hidden={copy === 1}
                  >
                    {testimonials.map((testimonial) => (
                      <TestimonialCard
                        key={`${copy}-${testimonial.name}`}
                        testimonial={testimonial}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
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
