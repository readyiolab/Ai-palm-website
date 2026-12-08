export const HeroPoster = ({ label = "Palmistry" }: { label?: string }) => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-paper">
    <img
      src="/images/astropalm-hero-light.jpg"
      alt="Golden Vedic zodiac wheel surrounding an intricately illustrated palm on a light ivory background"
      className="absolute inset-0 h-full w-full object-cover opacity-80"
      loading="eager"
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
    <svg
      viewBox="0 0 400 480"
      className="relative z-10 h-[70%] max-h-[480px] w-auto text-gold"
      aria-hidden="true"
    >
      <circle cx="200" cy="230" r="150" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
      <circle cx="200" cy="230" r="118" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 6" />
      {Array.from({ length: 12 }).map((_, index) => {
        const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
        const x1 = 200 + Math.cos(angle) * 140;
        const y1 = 230 + Math.sin(angle) * 140;
        const x2 = 200 + Math.cos(angle) * 150;
        const y2 = 230 + Math.sin(angle) * 150;
        return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />;
      })}
      <path
        d="M168 290V210c0-8 6-14 13-14s13 6 13 14v-38c0-8 6-14 13-14s13 6 13 14v34-42c0-8 6-14 13-14s13 6 13 14v42-28c0-8 6-14 13-14s13 6 13 14v68l14-15c6-6 15-6 20 0s6 14 0 19l-40 50c-8 11-21 17-34 17h-15c-18 0-34-12-39-30Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.9"
      />
      <path d="M188 250c18-8 42-6 62 8" fill="none" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.55" />
      <path d="M186 268c22-4 48 2 70 14" fill="none" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
      <path d="M200 232c2 28 4 52 2 78" fill="none" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.5" />
      <circle cx="200" cy="80" r="4" fill="currentColor" fillOpacity="0.85" />
    </svg>
    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ivory via-ivory/70 to-transparent px-6 pb-6 pt-16">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">{label}</p>
      <p className="mt-1 text-sm text-ink/60">Interactive reading instrument</p>
    </div>
  </div>
);
