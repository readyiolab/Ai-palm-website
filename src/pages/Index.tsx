import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  FileText,
  Hand,
  Hash,
  LockKeyhole,
  MessageCircleQuestion,
  Moon,
  ShieldCheck,
  Star,
  Sun,
  Upload,
} from "lucide-react";
import { Layout } from "@/components/Layout";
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
  offer,
  reportFeatures,
  testimonials,
} from "@/data/astropalm";
import { cn } from "@/lib/utils";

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

const pricingFeatures = [
  "Complete personalized report (Premium PDF)",
  "D1 & D9 Kundli charts",
  "Mahadasha dates & timeline",
  "Detailed palmistry analysis",
  "Numerology insights",
  "Combined destiny analysis (Astrology + Palmistry + Numerology)",
  "Answers to your 10 personal questions",
] as const;

const Reveal = ({
  children,
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      id={id}
    >
      {children}
    </motion.div>
  );
};

const SectionKicker = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <div className={cn("mb-5 flex items-center gap-3", light ? "text-gold" : "text-primary")}>
    <span className="h-px w-8 bg-current" />
    <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">{children}</span>
  </div>
);

const Index = () => {
  const [sampleOpen, setSampleOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <Layout>
      <div id="top" className="overflow-hidden">
        <section className="relative bg-ivory">
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-12 items-center justify-center border-r border-ink/10 xl:flex">
            <span className="rotate-180 text-[9px] uppercase tracking-[0.45em] text-ink/35 [writing-mode:vertical-rl]">
              Jyotish · Hastarekha · Ank Shastra
            </span>
          </div>
          <div className="container-full grid items-center gap-12 py-14 lg:min-h-[calc(100svh-108px)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-16 xl:pl-24">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-2xl"
            >
              <SectionKicker>Vedic Astrology + Palmistry + Numerology</SectionKicker>
              <h1 className="font-serif text-[54px] font-medium leading-[0.92] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[76px] xl:text-[88px]">
                Your Complete
                <span className="mt-2 block italic text-primary">Destiny Blueprint</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-ink/65 sm:text-lg sm:leading-8">
                Three ancient sciences, one deeply personal report — with clear answers to the ten questions that matter most to you.
              </p>

              <div className="mt-7 flex items-end gap-3">
                <span className="font-serif text-4xl font-semibold text-ink">₹{offer.price}</span>
                <span className="pb-1 text-lg text-ink/40 line-through">₹{offer.compareAtPrice}</span>
                <span className="mb-1 border border-gold/45 bg-gold/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary">
                  Limited time
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#get-report"
                  className="group inline-flex items-center justify-center gap-3 bg-ink px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold hover:text-ink"
                >
                  Get My Report
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <button
                  type="button"
                  onClick={() => setSampleOpen(true)}
                  className="inline-flex items-center justify-center gap-3 border border-ink/25 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold hover:bg-gold/10"
                >
                  View Sample
                  <FileText className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink/50">
                <span className="flex items-center gap-2"><LockKeyhole className="h-3.5 w-3.5 text-primary" /> Private & confidential</span>
                <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> 7-day refund policy</span>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[590px] lg:mx-0"
            >
              <div className="absolute -inset-3 border border-gold/30 sm:-inset-5" />
              <div className="relative aspect-[4/5] max-h-[720px] overflow-hidden bg-ink">
                <img
                  src="/images/astropalm-hero.webp"
                  alt="Golden Vedic zodiac wheel surrounding an intricately illustrated palm"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-ink/85 px-6 py-5 text-ivory backdrop-blur-sm sm:px-8">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.25em] text-gold">One reading</p>
                  <p className="mt-1 font-serif text-2xl">Three ancient sciences</p>
                </div>
              </div>
              </div>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-5 top-16 hidden border border-gold/30 bg-ivory px-5 py-4 shadow-celestial sm:block lg:-left-10"
              >
                <p className="font-serif text-3xl leading-none text-ink">10</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ink/50">Personal answers</p>
              </motion.div>
            </motion.div>
          </div>
          <a
            href="#how-it-works"
            aria-label="Scroll to how it works"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-ink/40 transition-colors hover:text-primary xl:block"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </section>

        <section aria-label="Included in your Blueprint" className="border-y border-ink/10 bg-secondary/45">
          <div className="container-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {blueprintIncludes.map((item, index) => (
              <div key={item} className="flex min-h-28 items-center gap-4 border-b border-r border-ink/10 px-4 py-5 last:border-r-0 sm:border-b-0 lg:px-6">
                <span className="font-serif text-xl italic text-gold">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xs font-medium leading-5 text-ink/70">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-background py-20 md:py-28">
          <div className="container-full">
            <Reveal className="mx-auto max-w-2xl text-center">
              <div className="flex justify-center"><SectionKicker>How It Works</SectionKicker></div>
              <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Four clear steps to your complete Destiny Blueprint.</h2>
              <p className="mt-5 leading-7 text-ink/55">From birth details to a unified life reading, every part is designed around you.</p>
            </Reveal>
            <div className="mt-14 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.08} className="h-full">
                  <div className="group relative h-full bg-ivory p-7 transition-colors duration-500 hover:bg-secondary/50 md:p-8">
                    <div className="flex items-start justify-between">
                      <step.icon className="h-7 w-7 text-primary" strokeWidth={1.35} />
                      <span className="font-serif text-5xl leading-none text-ink/10 transition-colors group-hover:text-gold/35">{index + 1}</span>
                    </div>
                    <h3 className="mt-10 font-serif text-2xl font-semibold text-ink">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink/55">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="celestial-grid bg-ink py-20 text-ivory md:py-28">
          <div className="container-full">
            <Reveal className="max-w-2xl">
              <SectionKicker light>The sciences</SectionKicker>
              <h2 className="font-serif text-4xl leading-[1.05] md:text-6xl">A Powerful Combination for <span className="italic text-gold">Deeper Insights</span></h2>
              <p className="mt-5 max-w-xl leading-7 text-ivory/55">Astrology, palmistry, and numerology—woven into one Destiny Blueprint.</p>
            </Reveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
              {sciences.map((science, index) => (
                <div key={science.title} className="contents">
                  <Reveal delay={index * 0.1} className="h-full">
                    <div className="h-full border border-ivory/15 bg-ivory/[0.035] p-8 transition-colors duration-500 hover:border-gold/50">
                      <science.icon className="h-9 w-9 text-gold" strokeWidth={1.2} />
                      <h3 className="mt-8 font-serif text-3xl">{science.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-ivory/55">{science.description}</p>
                    </div>
                  </Reveal>
                  {index < sciences.length - 1 && (
                    <div className="flex items-center justify-center font-serif text-3xl font-normal text-gold/50 lg:px-1">+</div>
                  )}
                </div>
              ))}
            </div>

            <Reveal id="about" className="mt-8 border border-gold/35 bg-gold/[0.07] p-8 md:p-10">
              <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
                <div className="flex max-w-3xl gap-5">
                  <div>
                    <h3 className="font-serif text-3xl text-gold">Combined Destiny Analysis</h3>
                    <p className="mt-3 leading-7 text-ivory/60">A unified, AI-powered interpretation that gives you a complete and personalized life roadmap.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSampleOpen(true)}
                  className="inline-flex shrink-0 items-center gap-2 border-b border-gold pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold"
                >
                  Explore the report <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="blueprint" className="bg-ivory py-20 md:py-28">
          <div className="container-full grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="relative">
              <div className="relative mx-auto max-w-[520px]">
                <div className="absolute -bottom-4 -right-4 h-full w-full border border-gold/40" />
                <img
                  src="/images/destiny-report.webp"
                  alt="Premium emerald and gold Destiny Blueprint report with Vedic charts"
                  className="relative aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setSampleOpen(true)}
                  className="absolute bottom-5 left-5 inline-flex items-center gap-2 bg-ivory px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink shadow-celestial transition-colors hover:bg-gold"
                >
                  <FileText className="h-4 w-4" /> View Sample
                </button>
              </div>
            </Reveal>

            <div className="flex flex-col justify-center">
              <Reveal>
                <SectionKicker>What's inside</SectionKicker>
                <h2 className="max-w-xl font-serif text-4xl leading-[1.05] text-ink md:text-5xl">Your Personal Destiny Blueprint <span className="italic text-primary">Includes</span></h2>
              </Reveal>
              <div className="mt-9">
                {reportFeatures.map((feature, index) => (
                  <Reveal key={feature.title} delay={index * 0.05}>
                    <div className="group grid grid-cols-[44px_1fr] gap-4 border-t border-ink/10 py-5 last:border-b">
                      <span className="font-serif text-xl italic text-gold">{String(index + 1).padStart(2, "0")}</span>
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
              <h2 className="font-serif text-4xl leading-[1.05] text-ink md:text-6xl">Palm Reading with <span className="italic text-primary">AI Precision</span></h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-ink/60">Upload clear photos of both palms for an accurate and personalized palm analysis.</p>
              <div className="mt-8 grid max-w-lg grid-cols-2 gap-4">
                <div className="border border-ink/15 bg-ivory p-5">
                  <Hand className="h-6 w-6 -scale-x-100 text-primary" strokeWidth={1.3} />
                  <p className="mt-5 font-serif text-2xl text-ink">Left Palm</p>
                  <p className="mt-1 text-xs leading-5 text-ink/50">Natural tendencies & inherited traits</p>
                </div>
                <div className="border border-ink/15 bg-ivory p-5">
                  <Hand className="h-6 w-6 text-primary" strokeWidth={1.3} />
                  <p className="mt-5 font-serif text-2xl text-ink">Right Palm</p>
                  <p className="mt-1 text-xs leading-5 text-ink/50">Choices, growth & present direction</p>
                </div>
              </div>
              <p className="mt-6 flex items-center gap-2 text-xs text-ink/50"><LockKeyhole className="h-4 w-4 text-primary" /> Photos are deleted after your reading is generated.</p>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative">
                <div className="absolute -inset-4 border border-gold/30" />
                <img
                  src="/images/palm-reading.webp"
                  alt="Left and right open palms on ivory paper with celestial details"
                  className="relative aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 bg-ink/85 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">Left Palm</div>
                <div className="absolute bottom-4 right-4 bg-ink/85 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">Right Palm</div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-background py-20 md:py-28">
          <div className="container-full">
            <Reveal className="mx-auto max-w-3xl text-center">
              <div className="flex justify-center"><SectionKicker>Your life timeline</SectionKicker></div>
              <h2 className="font-serif text-4xl text-ink md:text-5xl">Your Life Timeline & <span className="italic text-primary">Key Insights</span></h2>
              <p className="mt-5 leading-7 text-ink/55">A snapshot of the major planetary period, career windows and life themes from your Destiny Blueprint.</p>
            </Reveal>

            <Reveal className="relative mx-auto mt-14 max-w-5xl border border-gold/35 bg-ivory p-7 shadow-celestial md:p-12">
              <div className="absolute left-1/2 top-0 h-px w-24 -translate-x-1/2 bg-gold" />
              <div className="flex flex-col items-start justify-between gap-5 border-b border-ink/10 pb-8 sm:flex-row sm:items-center">
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
                    <Moon className="h-6 w-6 text-primary" strokeWidth={1.25} />
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">Major planetary period</p>
                    <h3 className="mt-1 font-serif text-3xl text-ink">Saturn Mahadasha</h3>
                  </div>
                </div>
                <span className="border border-ink/15 px-4 py-2 font-serif text-xl text-ink/70">2028 – 2047</span>
              </div>
              <p className="py-7 font-serif text-2xl italic leading-relaxed text-ink/75 md:text-3xl">“A 19-year period of major growth, responsibility and long-term stability.”</p>
              <div className="grid gap-px bg-ink/10 md:grid-cols-3">
                {[
                  ["01", "Key Career Windows", "2026 – 2028, 2031 – 2034"],
                  ["02", "Major Life Themes", "Career growth, financial stability, relationship maturity, and inner balance."],
                  ["03", "Overall Outlook", "A period of steady progress with strong potential for long-term success."],
                ].map(([number, title, text]) => (
                  <div key={number} className="bg-ivory p-6">
                    <span className="font-serif text-lg italic text-gold">{number}</span>
                    <h4 className="mt-4 font-serif text-xl font-semibold text-ink">{title}</h4>
                    <p className="mt-2 text-sm leading-6 text-ink/55">{text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="pricing" className="celestial-grid bg-ink py-20 text-ivory md:py-28">
          <div className="container-full grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <SectionKicker light>Pricing</SectionKicker>
              <h2 className="font-serif text-5xl leading-[1.02] md:text-6xl">Simple, Transparent <span className="italic text-gold">Pricing</span></h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ivory/55">A complete and premium life analysis at an affordable price.</p>
              <div className="mt-10 flex items-center gap-4 border-t border-ivory/15 pt-7 text-sm text-ivory/55">
                <ShieldCheck className="h-7 w-7 text-gold" strokeWidth={1.25} />
                <p>Not satisfied? Contact us within 7 days for a full refund.</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative bg-ivory p-7 text-ink shadow-celestial sm:p-10 md:p-12">
                <div className="absolute right-0 top-0 bg-gold px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink">Limited time</div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">Complete Destiny Blueprint</p>
                <div className="mt-5 flex items-end gap-4">
                  <span className="font-serif text-6xl leading-none">₹{offer.price}</span>
                  <span className="pb-1 text-xl text-ink/35 line-through">₹{offer.compareAtPrice}</span>
                </div>
                <div className="my-8 h-px bg-ink/10" />
                <ul className="space-y-4">
                  {pricingFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-ink/70">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={1.8} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#get-report"
                  className="group mt-9 flex items-center justify-center gap-3 bg-ink px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold hover:text-ink"
                >
                  Get My Report <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <p className="mt-4 text-center text-[10px] uppercase tracking-[0.14em] text-ink/40">Private · Personalized · Premium PDF</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="testimonials" className="bg-ivory py-20 md:py-28">
          <div className="container-full">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SectionKicker>Our Testimonials</SectionKicker>
                <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Guidance that feels <span className="italic text-primary">clear and personal.</span></h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-ink/50">See how Destiny Blueprint readings have guided clients with clear, practical Vedic insight.</p>
            </Reveal>
            <div className="mt-12 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((testimonial, index) => (
                <Reveal key={testimonial.name} delay={index * 0.07} className="h-full">
                  <figure className="flex h-full flex-col bg-background p-7">
                    <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, star) => <Star key={star} className="h-3.5 w-3.5 fill-current" />)}
                    </div>
                    <blockquote className="mt-7 flex-1 font-serif text-[22px] leading-[1.45] text-ink/75">“{testimonial.quote}”</blockquote>
                    <figcaption className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-serif text-sm text-primary">{testimonial.initials}</span>
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">{testimonial.name}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-ink/10 bg-secondary/35 py-20 md:py-28">
          <div className="container-full grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <Reveal>
              <SectionKicker>Questions</SectionKicker>
              <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Frequently Asked <span className="italic text-primary">Questions</span></h2>
              <p className="mt-5 max-w-sm leading-7 text-ink/55">Find answers about your Destiny Blueprint—birth details, palm photos, delivery, and what's inside the premium PDF.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion type="single" collapsible className="border-t border-ink/15">
                {faqs.map((faq, index) => (
                  <AccordionItem key={faq.question} value={`faq-${index}`} className="border-ink/15">
                    <AccordionTrigger className="py-6 text-left font-serif text-xl font-semibold text-ink hover:no-underline md:text-2xl">
                      <span className="pr-5">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-6 text-sm leading-7 text-ink/60 md:text-base">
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
              <div className="grid overflow-hidden border border-gold/35 bg-ivory shadow-celestial lg:grid-cols-[1.35fr_0.65fr]">
                <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                  <SectionKicker>Your path, brought into focus</SectionKicker>
                  <h2 className="max-w-2xl font-serif text-4xl leading-[1.03] text-ink md:text-6xl">Ready for Your <span className="italic text-primary">Destiny Blueprint?</span></h2>
                  <p className="mt-6 max-w-xl leading-7 text-ink/60">Vedic astrology, palmistry, and numerology—unified into one premium report with answers to your personal questions.</p>
                  <div className="mt-7 flex items-end gap-3">
                    <span className="font-serif text-4xl font-semibold text-ink">₹{offer.price}</span>
                    <span className="pb-1 text-lg text-ink/35 line-through">₹{offer.compareAtPrice}</span>
                    <span className="mb-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary">Limited time</span>
                  </div>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#how-it-works" className="group inline-flex items-center justify-center gap-3 bg-ink px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold hover:text-ink">
                      Get My Report <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                    <button type="button" onClick={() => setSampleOpen(true)} className="border border-ink/20 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold hover:bg-gold/10">
                      View Sample
                    </button>
                  </div>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-ink/40">Private · Vedic · Premium PDF</p>
                </div>
                <div className="relative min-h-80 lg:min-h-full">
                  <img src="/images/astropalm-hero.webp" alt="AstroPalm celestial palm and zodiac artwork" className="absolute inset-0 h-full w-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <Dialog open={sampleOpen} onOpenChange={setSampleOpen}>
        <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-none border-gold/30 bg-ivory p-0 text-ink">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-72 md:min-h-[650px]">
              <img src="/images/destiny-report.webp" alt="Sample premium Destiny Blueprint report" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-5 left-5 bg-ink/90 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">Illustrative sample</div>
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
                <p className="mt-4 font-serif text-xl italic leading-7 text-ink/65">A period of major growth, responsibility and long-term stability.</p>
              </div>
              <div className="mt-6 space-y-5">
                {reportFeatures.slice(0, 4).map((feature, index) => (
                  <div key={feature.title} className="grid grid-cols-[30px_1fr] gap-3">
                    <span className="font-serif text-lg italic text-gold">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h4 className="font-serif text-xl font-semibold">{feature.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-ink/50">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 bg-gold/10 p-5">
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
