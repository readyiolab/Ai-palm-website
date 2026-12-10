import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { reportKeepFeatures, reportPages } from "@/data/astropalm";
import { Reveal, SectionKicker } from "@/components/Section";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 5000;
const MAX_TILT = 6;
const total = reportPages.length;

type ReportPage = (typeof reportPages)[number];

const slotStyles = {
  center: { x: "0%", rotateY: 0, z: 0, scale: 1, opacity: 1, zIndex: 3 },
  right: { x: "34%", rotateY: -38, z: -220, scale: 0.82, opacity: 0.6, zIndex: 1 },
  left: { x: "-34%", rotateY: 38, z: -220, scale: 0.82, opacity: 0.6, zIndex: 1 },
} as const;

const slotFor = (index: number, active: number) => {
  const offset = (index - active + total) % total;
  if (offset === 0) return "center";
  return offset === 1 ? "right" : "left";
};

const Sigil = ({ index }: { index: number }) => {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1 };

  if (index === 1) {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 text-gold md:h-28 md:w-28" aria-hidden>
        <circle cx="60" cy="60" r="44" {...common} opacity="0.35" />
        <path d="M30 78 C 46 52, 74 48, 92 40" {...common} />
        <path d="M34 60 C 52 66, 72 62, 90 70" {...common} />
        <path d="M62 96 C 58 76, 60 52, 66 26" {...common} />
        <circle cx="66" cy="40" r="3" fill="currentColor" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 text-gold md:h-28 md:w-28" aria-hidden>
        <circle cx="60" cy="60" r="46" {...common} opacity="0.35" />
        <ellipse cx="60" cy="60" rx="46" ry="18" {...common} />
        <ellipse cx="60" cy="60" rx="46" ry="18" {...common} transform="rotate(60 60 60)" />
        <ellipse cx="60" cy="60" rx="46" ry="18" {...common} transform="rotate(120 60 60)" />
        <circle cx="60" cy="60" r="4" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 text-gold md:h-28 md:w-28" aria-hidden>
      <circle cx="60" cy="60" r="46" {...common} opacity="0.35" />
      <rect x="28" y="28" width="64" height="64" {...common} />
      <rect x="28" y="28" width="64" height="64" {...common} transform="rotate(45 60 60)" />
      <circle cx="60" cy="60" r="4" fill="currentColor" />
    </svg>
  );
};

const PageContent = ({ page, index }: { page: ReportPage; index: number }) => (
  <div className="grid md:grid-cols-[0.9fr_1.1fr]">
    <div className="flex flex-col p-6 md:p-8">
      <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em]">
        <span className="text-primary">Sample</span>
        <span className="text-ink/45">{page.page}</span>
      </div>
      <h3 className="mt-5 font-serif text-3xl leading-tight text-ink md:text-[2rem]">{page.title}</h3>
      <p className="mt-2 text-xs text-ink/45">{page.meta}</p>
      <div className="mt-6 flex flex-1 items-center justify-center rounded-2xl border border-ink/10 bg-ivory py-6">
        <Sigil index={index} />
      </div>
    </div>

    <div className="flex flex-col border-t border-ink/10 p-6 md:border-l md:border-t-0 md:p-8">
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/45">Reading Excerpt</p>
      <blockquote className="mt-4 text-sm leading-7 text-ink/75">“{page.excerpt}”</blockquote>
      <dl className="mt-auto pt-6">
        {page.facts.map((fact) => (
          <div key={fact.label} className="flex items-center justify-between gap-4 border-t border-ink/10 py-2.5 text-xs">
            <dt className="uppercase tracking-[0.16em] text-ink/45">{fact.label}</dt>
            <dd className="text-right text-ink/80">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

export const ReportPreview = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [canTilt, setCanTilt] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-MAX_TILT, MAX_TILT]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [MAX_TILT, -MAX_TILT]), { stiffness: 140, damping: 18 });
  const sheenX = useTransform(pointerX, (value) => `${value * 100}%`);
  const sheenY = useTransform(pointerY, (value) => `${value * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX} ${sheenY}, hsl(var(--gold) / 0.16), transparent 65%)`;

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const sync = () => setCanTilt(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % total), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  const resetPointer = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const go = (direction: 1 | -1) => setActive((current) => (current + direction + total) % total);

  return (
    <section id="blueprint" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-[30%] top-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative container-full grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal>
          <div role="tablist" aria-label="Sample report pages" className="flex flex-wrap justify-center gap-2">
            {reportPages.map((item, index) => (
              <button
                key={item.tab}
                type="button"
                role="tab"
                id={`report-tab-${index}`}
                aria-selected={index === active}
                aria-controls="report-carousel"
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-xl border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors",
                  index === active
                    ? "border-gold bg-white/70 text-primary"
                    : "border-ink/10 text-ink/50 hover:border-gold/50 hover:text-ink",
                )}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div
            ref={stageRef}
            id="report-carousel"
            aria-roledescription="carousel"
            className="relative mt-10 [perspective:1400px]"
            onPointerMove={handlePointerMove}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => {
              setPaused(false);
              resetPointer();
            }}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-[15%] -bottom-8 h-14 rounded-full bg-ink/20 blur-3xl"
            />

            <motion.div className="relative grid [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>
              {reportPages.map((page, index) => {
                const slot = slotFor(index, active);
                const isCenter = slot === "center";
                const { zIndex, ...target } = slotStyles[slot];

                return (
                  <motion.div
                    key={page.tab}
                    role="tabpanel"
                    aria-labelledby={`report-tab-${index}`}
                    aria-hidden={!isCenter}
                    initial={false}
                    animate={target}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ zIndex }}
                    onClick={isCenter ? undefined : () => setActive(index)}
                    className={cn(
                      "relative mx-auto w-[88%] overflow-hidden rounded-3xl border border-ink/10 bg-white [grid-area:1/1] [backface-visibility:hidden] md:w-[80%]",
                      isCenter
                        ? "shadow-[0_40px_80px_-30px_hsl(var(--ink)/0.35),0_0_60px_-20px_hsl(var(--gold)/0.45)]"
                        : "cursor-pointer shadow-[0_20px_50px_-30px_hsl(var(--ink)/0.3)]",
                    )}
                  >
                    {isCenter && canTilt ? (
                      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ background: sheen }} />
                    ) : null}
                    {!isCenter ? <div aria-hidden className="absolute inset-0 z-10 bg-ivory/30" /> : null}
                    <PageContent page={page} index={index} />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => go(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-gold hover:text-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2" aria-hidden>
              {reportPages.map((page, index) => (
                <span
                  key={page.tab}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === active ? "w-6 bg-gold" : "w-1.5 bg-ink/20",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next page"
              onClick={() => go(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-gold hover:text-primary"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionKicker>Built to revisit</SectionKicker>
            <h2 className="font-serif text-4xl leading-[1.05] text-ink md:text-6xl">
              A report <span className="text-shine text-primary">you'll keep.</span>
            </h2>
            <p className="mt-5 max-w-md leading-7 text-ink/55">
              Every reading is written like a quiet book chapter rather than a wall of jargon.
            </p>
          </Reveal>

          <div className="mt-9 border-t border-ink/10">
            {reportKeepFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.08}>
                <div className="border-b border-ink/10 py-5">
                  <h3 className="font-serif text-xl font-medium text-ink">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink/55">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <Link
              to="/birth-chart"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Open Birth Chart
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
