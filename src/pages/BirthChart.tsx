import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FieldLabel,
  ResultHeading,
  StudioCard,
  StudioShell,
  inputClass,
  primaryButtonClass,
} from "@/components/studio/StudioShell";
import { chartDemo, studioPages } from "@/data/astropalm";
import { siderealSunSign } from "@/lib/astro";

const SUNRISE_BASELINE = "06:00";

const chartLines = [
  "M10 10 H290 V290 H10 Z",
  "M10 10 L290 290",
  "M290 10 L10 290",
  "M150 10 L290 150 L150 290 L10 150 Z",
];

const demoPlacements = [
  { label: "As", x: 150, y: 80 },
  { label: "Ju", x: 80, y: 36 },
  { label: "Ma", x: 36, y: 80 },
  { label: "Ra", x: 80, y: 150 },
  { label: "Sa", x: 150, y: 220 },
  { label: "Ke", x: 220, y: 150 },
  { label: "Mo", x: 264, y: 80 },
  { label: "Ve", x: 220, y: 36 },
];

const ChartDiagram = ({ sunLabel }: { sunLabel: string }) => (
  <svg viewBox="0 0 300 300" className="h-auto w-full max-w-[340px]" role="img" aria-label="Demo North Indian birth chart">
    {chartLines.map((d, index) => (
      <motion.path
        key={d}
        d={d}
        fill="none"
        stroke="hsl(var(--gold))"
        strokeWidth={1.4}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay: index * 0.25, ease: "easeInOut" }}
      />
    ))}
    {[...demoPlacements, { label: `Su · ${sunLabel}`, x: 264, y: 220 }].map((placement, index) => (
      <motion.text
        key={placement.label}
        x={placement.x}
        y={placement.y}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-ink font-serif"
        fontSize={placement.label.startsWith("Su") ? 10 : 13}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 + index * 0.08 }}
      >
        {placement.label}
      </motion.text>
    ))}
  </svg>
);

type ChartResult = { name: string; dob: string; time: string; city: string; unsure: boolean };

const BirthChart = () => {
  const page = studioPages.birthChart;
  const [form, setForm] = useState({ name: "", gender: "Prefer not to say", dob: "", time: "", city: "" });
  const [unsure, setUnsure] = useState(false);
  const [result, setResult] = useState<ChartResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const update = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.dob || !form.city.trim()) return;
    setResult({
      name: form.name.trim(),
      dob: form.dob,
      time: unsure ? SUNRISE_BASELINE : form.time || SUNRISE_BASELINE,
      city: form.city.trim(),
      unsure: unsure || !form.time,
    });
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const sun = result ? siderealSunSign(result.dob) : null;

  return (
    <StudioShell kicker={page.kicker} headline={page.headline} accent={page.accent} subtitle={page.subtitle}>
      <StudioCard className="mx-auto max-w-3xl">
        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="chart-name">Full name</FieldLabel>
              <input id="chart-name" required autoComplete="name" placeholder="Maya Lin" value={form.name} onChange={update("name")} className={inputClass} />
            </div>
            <div>
              <FieldLabel htmlFor="chart-gender">Gender (optional)</FieldLabel>
              <select id="chart-gender" value={form.gender} onChange={update("gender")} className={inputClass}>
                <option>Prefer not to say</option>
                <option>Female</option>
                <option>Male</option>
                <option>Non-binary</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="chart-dob">Date of birth</FieldLabel>
              <input id="chart-dob" type="date" required value={form.dob} onChange={update("dob")} className={inputClass} />
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <FieldLabel htmlFor="chart-time">Exact time of birth</FieldLabel>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-ink/55">
                  <input
                    type="checkbox"
                    checked={unsure}
                    onChange={(event) => setUnsure(event.target.checked)}
                    className="h-4 w-4 accent-[hsl(var(--gold))]"
                  />
                  I'm not sure
                </label>
              </div>
              <input
                id="chart-time"
                type="time"
                disabled={unsure}
                value={unsure ? "" : form.time}
                onChange={update("time")}
                className={inputClass}
              />
            </div>
          </div>
          <p className="-mt-2 text-xs leading-5 text-ink/45">
            Birth time sets your rising sign and house edges; if unsure, we use sunrise as a gentle baseline.
          </p>

          <div>
            <FieldLabel htmlFor="chart-city">City of birth</FieldLabel>
            <input
              id="chart-city"
              required
              placeholder="Chicago, IL, United States"
              value={form.city}
              onChange={update("city")}
              className={inputClass}
            />
          </div>

          <button type="submit" className={`${primaryButtonClass} w-full sm:w-auto sm:justify-self-center`}>
            Draw My Chart
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </StudioCard>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key={JSON.stringify(result)}
            ref={resultRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 scroll-mt-28"
          >
            <StudioCard>
              <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
                <div className="mx-auto rounded-2xl border border-ink/10 bg-ivory/70 p-5">
                  <ChartDiagram sunLabel={sun?.sanskrit ?? ""} />
                </div>
                <div>
                  <ResultHeading>Demo chart · {result.name}</ResultHeading>
                  <h2 className="mt-3 font-serif text-3xl text-ink md:text-4xl">Vedic Birth Chart</h2>
                  <p className="mt-2 text-xs text-ink/45">
                    {result.dob} · {result.time}
                    {result.unsure ? " (sunrise baseline)" : ""} · {result.city}
                  </p>
                  <blockquote className="mt-5 text-[15px] leading-7 text-ink/70">“{chartDemo.excerpt}”</blockquote>
                  <dl className="mt-6">
                    {[
                      { label: "Sun Sign (sidereal)", value: sun ? `${sun.sign} · ${sun.sanskrit}` : "—" },
                      { label: "Ascendant (demo)", value: chartDemo.ascendant },
                      { label: "Moon Sign (demo)", value: chartDemo.moon },
                      { label: "Mahadasha (demo)", value: chartDemo.mahadasha },
                    ].map((fact) => (
                      <div key={fact.label} className="flex items-center justify-between gap-4 border-t border-ink/10 py-3 text-sm">
                        <dt className="text-xs uppercase tracking-[0.14em] text-ink/45">{fact.label}</dt>
                        <dd className="text-right text-ink/80">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink/55">Your full report calculates every house, Life Chapters and Life Insights.</p>
                <Link to="/pricing" className={primaryButtonClass}>
                  Get Full Birth Chart
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </StudioCard>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </StudioShell>
  );
};

export default BirthChart;
