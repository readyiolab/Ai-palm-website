import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, FileText } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { heroSlides } from "@/data/astropalm";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5500;
const PAUSE_AFTER_INTERACT_MS = 9000;

type HeroCarouselProps = {
  onViewSample: () => void;
};

export const HeroCarousel = ({ onViewSample }: HeroCarouselProps) => {
  const reduceMotion = useReducedMotion();
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const brandRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const imageSpotRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const pauseUntilRef = useRef(0);
  const hasAnimatedCopyRef = useRef(false);
  const slide = heroSlides[index] ?? heroSlides[0];

  const animateCopy = useCallback(
    (nextIndex: number, animate: boolean) => {
      const next = heroSlides[nextIndex];
      if (!next || !titleRef.current || !subtitleRef.current) return;

      if (reduceMotion || !animate) {
        titleRef.current.textContent = next.title;
        subtitleRef.current.textContent = next.subtitle;
        gsap.set([titleRef.current, subtitleRef.current], { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.to([titleRef.current, subtitleRef.current], {
        opacity: 0,
        y: 18,
        duration: 0.28,
        stagger: 0.04,
        onComplete: () => {
          if (titleRef.current) titleRef.current.textContent = next.title;
          if (subtitleRef.current) subtitleRef.current.textContent = next.subtitle;
        },
      }).to([titleRef.current, subtitleRef.current], {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.06,
      });
    },
    [reduceMotion],
  );

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      const selected = api.selectedScrollSnap();
      setIndex(selected);
      const shouldAnimate = hasAnimatedCopyRef.current;
      hasAnimatedCopyRef.current = true;
      animateCopy(selected, shouldAnimate);
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, animateCopy]);

  useEffect(() => {
    if (!api || reduceMotion) return;

    const tick = () => {
      if (document.hidden) return;
      if (Date.now() < pauseUntilRef.current) return;
      api.scrollNext();
    };

    const id = window.setInterval(tick, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [api, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;

    const brand = brandRef.current;
    const cta = ctaRef.current;
    if (!brand || !cta) return;

    gsap.fromTo(
      [brand, cta],
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.08,
      },
    );
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;

    const wash = washRef.current;
    const spot = imageSpotRef.current;
    const section = sectionRef.current;
    if (!wash || !spot || !section) return;

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;

      spot.style.setProperty("--hero-spot-x", `${x}px`);
      spot.style.setProperty("--hero-spot-y", `${y}px`);
      spot.style.opacity = "0.95";

      gsap.to(wash, {
        x: nx * 28,
        y: ny * 18,
        duration: 0.65,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      spot.style.opacity = "0.55";
      spot.style.setProperty("--hero-spot-x", "72%");
      spot.style.setProperty("--hero-spot-y", "42%");
      gsap.to(wash, { x: 0, y: 0, duration: 0.9, ease: "power2.out" });
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion]);

  const goTo = (target: number) => {
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACT_MS;
    api?.scrollTo(target);
  };

  return (
    <section ref={sectionRef} id="top" className="relative min-h-[100svh] overflow-hidden bg-ink/5">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, duration: 28 }}
        className="absolute inset-0 h-full [&>div]:h-full"
        aria-label="AstroPalm hero highlights"
      >
        <CarouselContent className="-ml-0 h-full">
          {heroSlides.map((item, i) => (
            <CarouselItem key={item.title} className="relative h-full min-w-0 basis-full overflow-hidden pl-0">
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className={cn(
                  "h-full w-full scale-105 object-cover object-[center_35%]",
                  !reduceMotion && i === index && "hero-kenburns",
                )}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Ambient + cursor-driven gold highlight over the hero image */}
      <div
        ref={washRef}
        aria-hidden
        className="pointer-events-none absolute inset-[-8%] z-[1] will-change-transform"
        style={{
          background:
            "radial-gradient(42% 38% at 72% 42%, hsl(var(--gold) / 0.32), transparent 70%)",
        }}
      />
      <div
        ref={imageSpotRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen transition-opacity duration-300"
        style={{
          opacity: 0.55,
          background:
            "radial-gradient(460px circle at var(--hero-spot-x, 72%) var(--hero-spot-y, 42%), hsl(var(--gold-light) / 0.7), hsl(var(--gold) / 0.28) 32%, transparent 68%)",
        }}
      />

      {/* Soft wash on small screens so the photo stays visible under the copy */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-ivory/92 via-ivory/55 to-ivory/15 md:hidden" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-ivory/40 via-transparent to-ivory/70 md:hidden" />

      {/* Desktop: left-only scrim — right side keeps the hero image fully lit */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] hidden w-[min(48%,34rem)] bg-gradient-to-r from-ivory via-ivory/88 to-transparent md:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] hidden h-36 bg-gradient-to-t from-ivory/65 to-transparent md:block" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] hidden h-24 bg-gradient-to-b from-ivory/45 to-transparent md:block" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[8%] top-[22%] z-[2] hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block"
      />

      <div className="relative z-10 container-full flex min-h-[100svh] flex-col justify-center pt-28 pb-16">
        <div className="max-w-2xl text-left text-ink">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
            Destiny Blueprint
          </p>
          <h1
            ref={brandRef}
            lang="hi"
            className="text-shine mt-5 font-hindi text-[clamp(2.75rem,8vw,5.25rem)] font-semibold leading-[1.05] tracking-normal text-primary"
          >
            एस्ट्रोपाम
          </h1>
          <h2
            ref={titleRef}
            className="text-shine mt-7 max-w-xl font-serif text-[clamp(1.45rem,3.4vw,2.35rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ink"
          >
            {slide.title}
          </h2>
          <p
            ref={subtitleRef}
            className="mt-5 max-w-lg text-base leading-7 text-ink/70 sm:text-lg sm:leading-8"
          >
            {slide.subtitle}
          </p>

          <div ref={ctaRef} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              to="/pricing"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Get My Report
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={onViewSample}
              className="inline-flex items-center gap-2 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/65 transition-colors hover:text-primary"
            >
              <FileText className="h-3.5 w-3.5" />
              View Sample
            </button>
          </div>

          <div className="mt-12 flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
            {heroSlides.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}: ${item.title}`}
                onClick={() => goTo(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === index ? "w-9 bg-gold" : "w-2.5 bg-ink/20 hover:bg-ink/35",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
