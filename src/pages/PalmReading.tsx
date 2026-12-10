import { useEffect, useRef, useState, type DragEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Camera, Hand, Loader2, Lock, Upload, X } from "lucide-react";
import {
  FieldLabel,
  ResultHeading,
  StudioCard,
  StudioShell,
  inputClass,
  primaryButtonClass,
} from "@/components/studio/StudioShell";
import { palmAgeRanges, palmDemoReading, palmPhotoGuide, studioPages } from "@/data/astropalm";
import { cn } from "@/lib/utils";

type Side = "left" | "right";

const sides: { side: Side; title: string; caption: string; sample: string }[] = [
  { side: "left", title: "Left Hand", caption: "What you were born with", sample: "/images/palm-sample-left.svg" },
  { side: "right", title: "Right Hand", caption: "What you have built", sample: "/images/palm-sample-right.svg" },
];

const HandUpload = ({
  title,
  caption,
  side,
  image,
  onSelect,
  onClear,
}: {
  title: string;
  caption: string;
  side: Side;
  image: string | null;
  onSelect: (file: File) => void;
  onClear: () => void;
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) onSelect(file);
  };

  const pick = (input: HTMLInputElement | null) => {
    const file = input?.files?.[0];
    if (file) onSelect(file);
    if (input) input.value = "";
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between">
        <h2 className="font-serif text-2xl text-ink">{title}</h2>
        <span className="text-xs text-ink/45">{caption}</span>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "relative mt-4 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed transition-colors",
          dragging ? "border-gold bg-gold/10" : "border-ink/15 bg-ivory/70",
        )}
      >
        {image ? (
          <>
            <img src={image} alt={`${title} preview`} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={onClear}
              aria-label={`Remove ${title.toLowerCase()} photo`}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition-colors hover:bg-ink hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-4 text-ink/55 transition-colors hover:text-primary"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-white">
              <Hand className={cn("h-7 w-7 text-gold", side === "left" && "-scale-x-100")} strokeWidth={1.3} />
            </span>
            <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
              <Upload className="h-4 w-4" />
              Upload or drop
            </span>
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => cameraRef.current?.click()}
        className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:border-gold hover:text-primary"
      >
        <Camera className="h-4 w-4" />
        Camera
      </button>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => pick(e.currentTarget)}
      />
      <input
        ref={cameraRef}
        aria-hidden
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => pick(e.currentTarget)}
      />
    </div>
  );
};

const PalmReading = () => {
  const page = studioPages.palmReading;
  const [images, setImages] = useState<Record<Side, string | null>>({ left: null, right: null });
  const [dominant, setDominant] = useState("Right");
  const [age, setAge] = useState<string>("26–35");
  const [status, setStatus] = useState<"idle" | "reading" | "done">("idle");
  const resultRef = useRef<HTMLDivElement>(null);
  const objectUrls = useRef<string[]>([]);

  useEffect(() => () => objectUrls.current.forEach((url) => URL.revokeObjectURL(url)), []);

  const setImage = (side: Side, value: string | null) => {
    setImages((current) => ({ ...current, [side]: value }));
    setStatus("idle");
  };

  const handleFile = (side: Side, file: File) => {
    const url = URL.createObjectURL(file);
    objectUrls.current.push(url);
    setImage(side, url);
  };

  const loadSamples = () => {
    setImages({ left: sides[0].sample, right: sides[1].sample });
    setStatus("idle");
  };

  const ready = Boolean(images.left && images.right);

  const readPalm = () => {
    setStatus("reading");
    window.setTimeout(() => {
      setStatus("done");
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }, 1800);
  };

  return (
    <StudioShell kicker={page.kicker} headline={page.headline} accent={page.accent} subtitle={page.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <StudioCard>
          <div className="grid gap-6 sm:grid-cols-2">
            {sides.map((item) => (
              <HandUpload
                key={item.side}
                {...item}
                image={images[item.side]}
                onSelect={(file) => handleFile(item.side, file)}
                onClear={() => setImage(item.side, null)}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink/55">
              No photo handy?{" "}
              <button type="button" onClick={loadSamples} className="font-medium text-primary underline-offset-4 hover:underline">
                Load sample palm outlines
              </button>
            </p>
            <p className="flex items-center gap-2 text-xs text-ink/45">
              <Lock className="h-3.5 w-3.5" />
              Your photos stay private.
            </p>
          </div>
        </StudioCard>

        <StudioCard className="flex flex-col">
          <h2 className="font-serif text-2xl text-ink">Photo guide</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/60">
            {palmPhotoGuide.map((tip) => (
              <li key={tip} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {tip}
              </li>
            ))}
          </ul>

          <div className="mt-7 grid gap-5 border-t border-ink/10 pt-6">
            <div>
              <FieldLabel htmlFor="dominant-hand">Dominant Hand</FieldLabel>
              <select id="dominant-hand" value={dominant} onChange={(e) => setDominant(e.target.value)} className={inputClass}>
                <option>Right</option>
                <option>Left</option>
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="age-range">Age Range</FieldLabel>
              <select id="age-range" value={age} onChange={(e) => setAge(e.target.value)} className={inputClass}>
                {palmAgeRanges.map((range) => (
                  <option key={range}>{range}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={readPalm}
            disabled={!ready || status === "reading"}
            className={cn(primaryButtonClass, "mt-7 w-full")}
          >
            {status === "reading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Reading your lines…
              </>
            ) : (
              <>
                Read My Palm
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
          {!ready ? <p className="mt-3 text-center text-xs text-ink/40">Add both hands to begin.</p> : null}
        </StudioCard>
      </div>

      <AnimatePresence>
        {status === "done" ? (
          <motion.div
            ref={resultRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 scroll-mt-28"
          >
            <StudioCard>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <ResultHeading>Demo reading · {dominant} hand dominant · {age}</ResultHeading>
                  <h2 className="mt-3 font-serif text-3xl text-ink md:text-4xl">{palmDemoReading.archetype}</h2>
                </div>
              </div>
              <p className="mt-4 max-w-2xl leading-7 text-ink/65">{palmDemoReading.summary}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {palmDemoReading.lines.map((line, index) => (
                  <motion.div
                    key={line.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + index * 0.1 }}
                    className="glow-card rounded-2xl border border-ink/10 bg-ivory/70 p-5"
                  >
                    <h3 className="font-serif text-xl text-ink">{line.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/60">{line.note}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink/55">This is a demo preview. Your full report reads every line, mount and marking.</p>
                <Link to="/pricing" className={primaryButtonClass}>
                  Get Full Palm Report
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

export default PalmReading;
