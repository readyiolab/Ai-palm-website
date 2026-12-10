import { type ReactNode } from "react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Section";
import { studioDisclaimer } from "@/data/astropalm";
import { cn } from "@/lib/utils";

type StudioShellProps = {
  kicker: string;
  headline: string;
  accent: string;
  subtitle?: string;
  children: ReactNode;
  after?: ReactNode;
};

export const StudioShell = ({ kicker, headline, accent, subtitle, children, after }: StudioShellProps) => (
  <Layout>
    <div className="overflow-x-clip">
      <section className="relative bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-24 h-72 w-[min(90vw,720px)] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative container-full">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-gold/40 bg-white/60 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              {kicker}
            </span>
            <h1 className="mt-6 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-ink text-balance md:text-6xl">
              {headline} <span className="text-shine text-primary">{accent}</span>
            </h1>
            {subtitle ? <p className="mx-auto mt-5 max-w-xl leading-7 text-ink/55">{subtitle}</p> : null}
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 max-w-5xl">
            {children}
          </Reveal>

          <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-5 text-ink/40">{studioDisclaimer}</p>
        </div>
      </section>
      {after}
    </div>
  </Layout>
);

export const StudioCard = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("rounded-3xl border border-ink/10 bg-white/85 p-6 shadow-celestial backdrop-blur-sm md:p-8", className)}>
    {children}
  </div>
);

export const FieldLabel = ({ htmlFor, children, hint }: { htmlFor: string; children: ReactNode; hint?: string }) => (
  <label htmlFor={htmlFor} className="block">
    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70">{children}</span>
    {hint ? <span className="mt-0.5 block text-xs text-ink/40">{hint}</span> : null}
  </label>
);

export const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-ink/15 bg-ivory/60 px-4 text-sm text-ink placeholder:text-ink/35 outline-none transition-colors focus:border-gold focus:bg-white disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButtonClass =
  "group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-gold px-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-gold disabled:hover:text-ink";

export const ResultHeading = ({ children }: { children: ReactNode }) => (
  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">{children}</p>
);
