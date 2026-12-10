import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Moon, Send } from "lucide-react";
import { StudioCard, StudioShell, inputClass } from "@/components/studio/StudioShell";
import {
  askFallbackReply,
  askIntro,
  askReplies,
  askSuggestions,
  questionPacks,
  studioPages,
} from "@/data/astropalm";
import { cn } from "@/lib/utils";

const FREE_QUESTIONS = 5;
const STORAGE_KEY = "astropalm-free-questions-used";

type Message = { id: number; from: "you" | "stars"; text: string };

const replyFor = (question: string, dob: string) => {
  const lower = question.toLowerCase();
  const match = askReplies.find((entry) => entry.keywords.some((keyword) => lower.includes(keyword)));
  const base = match?.reply ?? askFallbackReply;
  return dob ? `For a chart born on ${dob}: ${base}` : base;
};

const AskTheStars = () => {
  const page = studioPages.askTheStars;
  const [used, setUsed] = useState(0);
  const [details, setDetails] = useState({ dob: "", time: "", city: "" });
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "stars", text: askIntro }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = Number(window.localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(stored)) setUsed(Math.min(FREE_QUESTIONS, Math.max(0, stored)));
  }, []);

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const remaining = FREE_QUESTIONS - used;
  const locked = remaining <= 0;

  const ask = (question: string) => {
    const text = question.trim();
    if (!text || locked || typing) return;

    const nextUsed = used + 1;
    setUsed(nextUsed);
    window.localStorage.setItem(STORAGE_KEY, String(nextUsed));
    setMessages((current) => [...current, { id: Date.now(), from: "you", text }]);
    setDraft("");
    setTyping(true);

    window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [...current, { id: Date.now() + 1, from: "stars", text: replyFor(text, details.dob) }]);
    }, 1400);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(draft);
  };

  return (
    <StudioShell
      kicker={page.kicker}
      headline={page.headline}
      accent={page.accent}
      subtitle={page.subtitle}
      after={
        <section className="border-t border-ink/10 bg-secondary/35 py-16 md:py-20">
          <div className="container-full">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
                Need more <span className="text-shine text-primary">answers?</span>
              </h2>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {questionPacks.map((pack) => (
                  <article
                    key={pack.id}
                    className={cn(
                      "glow-card relative flex flex-col overflow-hidden rounded-3xl border bg-ivory p-7",
                      pack.badge ? "border-gold/50 ring-1 ring-gold/30" : "border-ink/10",
                    )}
                  >
                    {pack.badge ? (
                      <span className="absolute right-0 top-0 rounded-bl-2xl bg-gold px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
                        {pack.badge}
                      </span>
                    ) : null}
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">{pack.name}</p>
                    <p className="mt-4 font-serif text-4xl text-ink">{pack.price}</p>
                    <p className="mt-1 text-sm text-ink/50">{pack.detail}</p>
                    <Link
                      to="/pricing#plans"
                      className="mt-8 inline-flex h-11 items-center justify-center rounded-full border border-ink/15 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold hover:bg-gold"
                    >
                      {pack.cta}
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      }
    >
      <StudioCard className="mx-auto max-w-3xl p-0 md:p-0">
        <details className="group border-b border-ink/10 px-6 py-4 md:px-8">
          <summary className="cursor-pointer list-none text-xs text-ink/55 marker:hidden">
            <span className="font-semibold uppercase tracking-[0.14em] text-primary">Optional</span> · Add birth details to
            personalise demo replies
          </summary>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <input
              type="date"
              aria-label="Date of birth"
              value={details.dob}
              onChange={(e) => setDetails((d) => ({ ...d, dob: e.target.value }))}
              className={cn(inputClass, "mt-0")}
            />
            <input
              type="time"
              aria-label="Time of birth"
              value={details.time}
              onChange={(e) => setDetails((d) => ({ ...d, time: e.target.value }))}
              className={cn(inputClass, "mt-0")}
            />
            <input
              aria-label="City of birth"
              placeholder="City of birth (optional)"
              value={details.city}
              onChange={(e) => setDetails((d) => ({ ...d, city: e.target.value }))}
              className={cn(inputClass, "mt-0")}
            />
          </div>
        </details>

        <div className="flex items-center justify-between px-6 pt-5 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/60">
            <span className="text-primary">{remaining}</span> of {FREE_QUESTIONS} free remaining
          </p>
          <div className="flex gap-1.5" aria-hidden>
            {Array.from({ length: FREE_QUESTIONS }).map((_, index) => (
              <span key={index} className={cn("h-1.5 w-5 rounded-full", index < remaining ? "bg-gold" : "bg-ink/15")} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 px-6 pt-4 md:px-8">
          {askSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={locked || typing}
              onClick={() => ask(suggestion)}
              className="rounded-full border border-ink/15 bg-ivory/70 px-4 py-2 text-xs text-ink/70 transition-colors hover:border-gold hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div ref={threadRef} aria-live="polite" className="mt-5 h-[340px] space-y-4 overflow-y-auto border-y border-ink/10 bg-ivory/40 px-6 py-6 md:px-8">
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex", message.from === "you" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6",
                    message.from === "you" ? "rounded-br-md bg-ink text-ivory" : "rounded-bl-md border border-gold/25 bg-white text-ink/80",
                  )}
                >
                  {message.from === "stars" ? (
                    <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                      <Moon className="h-3 w-3" />
                      The stars
                    </span>
                  ) : null}
                  {message.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {typing ? (
            <div className="flex gap-1.5 px-2" aria-label="The stars are typing">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  className="h-2 w-2 rounded-full bg-gold"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: dot * 0.2 }}
                />
              ))}
            </div>
          ) : null}
        </div>

        {locked ? (
          <div className="flex flex-col items-center gap-3 px-6 py-6 text-center md:px-8">
            <p className="text-sm text-ink/60">You have used your five free questions.</p>
            <Link
              to="/pricing#plans"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Get more questions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-center gap-3 px-6 py-5 md:px-8">
            <label htmlFor="ask-input" className="sr-only">
              Your question
            </label>
            <input
              id="ask-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask your question clearly…"
              maxLength={240}
              className={cn(inputClass, "mt-0 flex-1")}
            />
            <button
              type="submit"
              disabled={!draft.trim() || typing}
              aria-label="Send question"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        )}
      </StudioCard>
    </StudioShell>
  );
};

export default AskTheStars;
