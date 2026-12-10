import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { nightQuestions, type NightQuestion } from "@/data/astropalm";
import { cn } from "@/lib/utils";

const total = nightQuestions.length;
const pad = (value: number) => String(value).padStart(2, "0");

const QuestionActions = ({ item }: { item: NightQuestion }) => {
  if (!item.cta && !item.secondaryCta) return null;

  return (
    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      {item.cta ? (
        <Link
          to={item.cta.href}
          className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          {item.cta.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      ) : null}
      {item.secondaryCta ? (
        <Link
          to={item.secondaryCta.href}
          className="rounded-full border border-ink/20 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold hover:bg-gold/10"
        >
          {item.secondaryCta.label}
        </Link>
      ) : null}
    </div>
  );
};

const Kicker = () => (
  <div className="flex items-center justify-center gap-3 text-primary">
    <span className="h-px w-8 bg-current" />
    <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">At 2 a.m. everyone asks</span>
    <span className="h-px w-8 bg-current" />
  </div>
);

export const NightQuestions = () => {
  const wrapperRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.min(total - 1, Math.max(0, Math.floor(progress * total)));
    setActiveIndex((current) => (current === next ? current : next));
  });

  const item = nightQuestions[activeIndex];

  return (
    <section
      ref={wrapperRef}
      aria-label="Questions people ask at 2 a.m."
      className="relative bg-ivory"
      style={{ height: `${total * 70}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70vw,640px)] w-[min(70vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(80vw,720px)] w-[min(80vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15"
        />

        <div className="relative container-full flex w-full flex-col items-center pt-16 text-center">
          <Kicker />

          <div className="mt-8 flex w-full max-w-xs flex-col items-center gap-3">
            <p className="font-serif text-sm font-medium tracking-[0.2em] text-ink/50">
              <span className="text-primary">{pad(activeIndex + 1)}</span> / {pad(total)}
            </p>
            <div className="h-px w-full overflow-hidden bg-ink/10">
              <motion.div
                className="h-full origin-left bg-gold"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </div>

          <div aria-live="polite" className="relative mt-10 flex min-h-[18rem] w-full max-w-4xl items-start justify-center md:min-h-[20rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <h3 className="text-shine font-serif text-[clamp(2rem,5.5vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink text-balance">
                  {item.question}
                </h3>
                <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-ink/60 md:text-lg">{item.answer}</p>
                <QuestionActions item={item} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2" aria-hidden>
              {nightQuestions.map((question, index) => (
                <span
                  key={question.question}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === activeIndex ? "w-6 bg-gold" : "w-1.5 bg-ink/20",
                  )}
                />
              ))}
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">
              Scroll through all nine questions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
