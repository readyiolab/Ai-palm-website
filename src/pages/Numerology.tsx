import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import {
  FieldLabel,
  ResultHeading,
  StudioCard,
  StudioShell,
  inputClass,
  primaryButtonClass,
} from "@/components/studio/StudioShell";
import { numberMeanings, studioPages } from "@/data/astropalm";
import {
  birthNumber,
  compatibilityScore,
  lifePathNumber,
  nameNumber,
  numberMeaningKey,
} from "@/lib/numerology";

type NumberCard = { label: string; value: number; detail: string };

type Result = {
  name: string;
  cards: NumberCard[];
  compatibility: { partner: string; score: number } | null;
};

const Numerology = () => {
  const page = studioPages.numerology;
  const [form, setForm] = useState({ name: "", birthName: "", dob: "", partnerName: "", partnerDob: "" });
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const update = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const name = form.name.trim();
    const daily = nameNumber(name);
    const birth = birthNumber(form.dob);
    const lifePath = lifePathNumber(form.dob);
    if (!name || birth === null || lifePath === null) return;

    const cards: NumberCard[] = [
      { label: "Name Number", value: daily.reduced, detail: `Compound ${daily.compound}` },
      { label: "Birth Number", value: birth, detail: "From your day of birth" },
      { label: "Life Path", value: lifePath, detail: "From your full birth date" },
    ];

    if (form.birthName.trim()) {
      const original = nameNumber(form.birthName.trim());
      cards.push({ label: "Birth Name Number", value: original.reduced, detail: `Compound ${original.compound}` });
    }

    let compatibility: Result["compatibility"] = null;
    if (form.partnerName.trim()) {
      const partnerName = nameNumber(form.partnerName.trim()).reduced;
      const partnerPath = lifePathNumber(form.partnerDob);
      const nameScore = compatibilityScore(daily.reduced, partnerName);
      const score = partnerPath === null ? nameScore : Math.round((nameScore + compatibilityScore(lifePath, partnerPath)) / 2);
      compatibility = { partner: form.partnerName.trim(), score };
    }

    setResult({ name, cards, compatibility });
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <StudioShell kicker={page.kicker} headline={page.headline} accent={page.accent} subtitle={page.subtitle}>
      <StudioCard className="mx-auto max-w-3xl">
        <form onSubmit={handleSubmit} className="grid gap-6">
          <div>
            <FieldLabel htmlFor="num-name">Full name as you use it daily</FieldLabel>
            <input
              id="num-name"
              required
              autoComplete="name"
              placeholder="Maya Lin"
              value={form.name}
              onChange={update("name")}
              className={inputClass}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="num-birth-name" hint="If different from daily name">
                Birth name (optional)
              </FieldLabel>
              <input id="num-birth-name" placeholder="Optional" value={form.birthName} onChange={update("birthName")} className={inputClass} />
            </div>
            <div>
              <FieldLabel htmlFor="num-dob" hint="Day, month and year">
                Date of birth
              </FieldLabel>
              <input id="num-dob" type="date" required value={form.dob} onChange={update("dob")} className={inputClass} />
            </div>
          </div>

          <fieldset className="rounded-2xl border border-dashed border-gold/40 bg-ivory/50 p-5">
            <legend className="flex items-center gap-2 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              <Heart className="h-3.5 w-3.5" />
              Optional partner compatibility
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="num-partner">Partner's name (optional)</FieldLabel>
                <input id="num-partner" placeholder="Optional" value={form.partnerName} onChange={update("partnerName")} className={inputClass} />
              </div>
              <div>
                <FieldLabel htmlFor="num-partner-dob">Partner's birth date (optional)</FieldLabel>
                <input id="num-partner-dob" type="date" value={form.partnerDob} onChange={update("partnerDob")} className={inputClass} />
              </div>
            </div>
          </fieldset>

          <button type="submit" className={`${primaryButtonClass} w-full sm:w-auto sm:justify-self-center`}>
            Reveal My Numbers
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
              <ResultHeading>Chaldean numbers for {result.name}</ResultHeading>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {result.cards.map((card, index) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.08 }}
                    className="glow-card flex flex-col rounded-2xl border border-ink/10 bg-ivory/70 p-5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">{card.label}</p>
                    <p className="mt-3 font-serif text-6xl leading-none text-primary">{card.value}</p>
                    <p className="mt-1 text-xs text-ink/40">{card.detail}</p>
                    <p className="mt-4 text-sm leading-6 text-ink/65">{numberMeanings[numberMeaningKey(card.value)]}</p>
                  </motion.div>
                ))}
              </div>

              {result.compatibility ? (
                <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-gold/30 bg-gold/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Compatibility with {result.compatibility.partner}</p>
                    <p className="mt-1 text-sm text-ink/60">Based on your name and life path numbers.</p>
                  </div>
                  <p className="font-serif text-5xl text-ink">{result.compatibility.score}%</p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink/55">Your full report adds lucky days, name corrections and yearly cycles.</p>
                <Link to="/pricing" className={primaryButtonClass}>
                  Get Full Numerology Report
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

export default Numerology;
