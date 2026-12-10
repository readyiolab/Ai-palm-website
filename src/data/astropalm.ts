export const offer = {
  price: 399,
  compareAtPrice: 799,
  personalQuestions: 10,
  refundDays: 7,
} as const;

export const navLinks = [
  { label: "Palm Reading", href: "/palm-reading" },
  { label: "Numerology", href: "/numerology" },
  { label: "Birth Chart", href: "/birth-chart" },
  { label: "Ask 5 Questions", href: "/ask-the-stars" },
  { label: "Pricing", href: "/pricing" },
] as const;

export const heroSlides = [
  {
    image: "/images/astropalm-hero-light.jpg",
    alt: "Golden Vedic zodiac wheel surrounding an intricately illustrated palm on a light ivory background",
    title: "Your destiny blueprint awaits.",
    subtitle: "Three ancient sciences, one deeply personal report — with clear answers to the ten questions that matter most to you.",
  },
  {
    image: "/images/palm-reading.webp",
    alt: "Left and right open palms prepared for a detailed palmistry reading",
    title: "Your palms hold a living map.",
    subtitle: "Clear photos of both hands unlock inherited traits, natural strengths, and the direction your lines are already pointing.",
  },
  {
    image: "/images/how-it-works-bg.jpg",
    alt: "Soft celestial chart atmosphere for Vedic timing and life chapters",
    title: "Timing that finally makes sense.",
    subtitle: "Vedic charts and Mahadasha windows bring career, relationships, and life chapters into one calm, practical timeline.",
  },
] as const;

export const blueprintIncludes = [
  "Kundli & Mahadasha Analysis",
  "Palm Reading",
  "Numerology",
  "10 Personalized Answers",
  "Delivered as a Premium PDF",
] as const;

export const howItWorksSteps = [
  {
    number: "01",
    title: "Share",
    description: "Upload palm photos or enter your birth date, time, and city.",
  },
  {
    number: "02",
    title: "Align",
    description: "Your chart and lines are mapped with ancient Vedic precision.",
  },
  {
    number: "03",
    title: "Understand",
    description: "Read calm, plain-English guidance built around your life now.",
  },
] as const;

export const instruments = [
  { number: "01", title: "Palm Reading", tagline: "Your hands remember.", href: "/palm-reading" },
  { number: "02", title: "Numerology", tagline: "Your name is a code.", href: "/numerology" },
  {
    number: "03",
    title: "Birth Chart",
    tagline: "The sky at your first breath.",
    note: "Includes Life Chapters & Life Insights",
    href: "/birth-chart",
  },
  { number: "04", title: "Ask 5 Questions", tagline: "Ask the stars anything.", badge: "5 free", href: "/ask-the-stars" },
] as const;

export const reportPages = [
  {
    tab: "01 · Birth Sky",
    page: "Page 01 / 03",
    title: "Vedic Birth Chart",
    meta: "Sample · Oct 14, 1993 · 06:42 AM · Chicago",
    excerpt:
      "A seventh-house Saturn placement asks for patience early in partnership, rewarding deliberate commitments made after twenty-nine. Creativity rises quietly through structured routine.",
    facts: [
      { label: "Ascendant", value: "Libra · 14°22′" },
      { label: "Moon Sign", value: "Virgo · 08°51′" },
      { label: "Current Focus", value: "Tenth House · Work" },
    ],
  },
  {
    tab: "02 · Palm Map",
    page: "Page 02 / 03",
    title: "Palm Reading",
    meta: "Sample · Dominant Right Hand",
    excerpt:
      "A long, gently curved Head Line pairs practical judgement with quiet intuition. The Fate Line deepens past the midpoint, pointing to self-directed work rather than borrowed paths.",
    facts: [
      { label: "Hand Archetype", value: "Air · Long Fingers" },
      { label: "Head Line", value: "Clear · Slight Curve" },
      { label: "Primary Mount", value: "Apollo & Mercury" },
    ],
  },
  {
    tab: "03 · Timing",
    page: "Page 03 / 03",
    title: "Life Chapters",
    meta: "Sample · 2025 – 2031 Window",
    excerpt:
      "Your six-year consolidation phase settles into clarity this autumn. Decisions around relocation, leadership, or independent craft carry the cleanest tailwind between April and November.",
    facts: [
      { label: "Current Period", value: "Jupiter · Saturn" },
      { label: "Window Tone", value: "Golden Years · Build" },
      { label: "Next Shift", value: "October 2027" },
    ],
  },
] as const;

export const reportKeepFeatures = [
  {
    title: "Plain English, ancient roots",
    description: "Vedic astronomical depth translated into clear everyday choices.",
  },
  {
    title: "Charts beside plain timelines",
    description: "See exact planetary windows alongside love, career, and money notes.",
  },
  {
    title: "Print-ready PDF export",
    description: "Download your booklet anytime and keep it in your personal archive.",
  },
] as const;

export const reportFeatures = [
  {
    title: "D1 & D9 Kundli Charts",
    description: "Complete birth chart & Navamsa (D9) for deeper insights.",
  },
  {
    title: "Mahadasha Timeline",
    description: "Full planetary periods with key life phases and their impact.",
  },
  {
    title: "Life Insights",
    description: "Personality, strengths, challenges & overall life path.",
  },
  {
    title: "Wealth & Career Analysis",
    description: "Career direction, growth periods, financial potential & success factors.",
  },
  {
    title: "Personalized Q&A",
    description: "Clear, practical answers to your 10 specific questions.",
  },
] as const;

export const membershipPlans = [
  {
    id: "curious",
    name: "Curious",
    price: "Free",
    cadence: "Always free",
    badge: null,
    description: "A quiet introduction across every instrument.",
    features: [
      "5 free questions",
      "A short preview of every reading",
      "Shareable report card",
    ],
    cta: "Start free",
    href: "/#get-report",
    highlighted: false,
  },
  {
    id: "seeker",
    name: "Seeker",
    price: "$19",
    cadence: "one time",
    badge: "Most Loved",
    description: "Complete written reports you can keep and revisit.",
    features: [
      "Full Palm Reading report",
      "Full Numerology report",
      "Full Vedic Birth Chart report",
      "25 additional questions",
      "PDF download of each report",
    ],
    cta: "Get Seeker",
    href: "/#get-report",
    highlighted: true,
  },
  {
    id: "sage",
    name: "Sage",
    price: "$14.99",
    cadence: "per month",
    badge: null,
    description: "Ongoing timing, deeper chapters, and unlimited space to ask.",
    features: [
      "Everything in Seeker",
      "Unlimited questions",
      "Life Chapters deep dive with yearly updates",
      "Monthly sky forecast for you",
      "Priority support",
    ],
    cta: "Become a Sage",
    href: "/#get-report",
    highlighted: false,
  },
] as const;

export const planCompareRows = [
  { label: "Free starter questions", curious: "5 questions", seeker: "25 additional", sage: "Unlimited" },
  { label: "Palm Reading", curious: "Preview", seeker: "Full report", sage: "Full report" },
  { label: "Chaldean Numerology", curious: "Core numbers", seeker: "Full report", sage: "Full report" },
  { label: "Vedic Birth Chart", curious: "Overview", seeker: "Full report", sage: "Full report" },
  { label: "Life Chapters deep dive", curious: "Teaser", seeker: "Summary", sage: "Full + yearly updates" },
  { label: "Monthly personal sky forecast", curious: "—", seeker: "—", sage: "Included" },
  { label: "PDF download", curious: "—", seeker: "Included", sage: "Included" },
  { label: "Shareable story card", curious: "Included", seeker: "Included", sage: "Included" },
] as const;

export const questionPacks = [
  {
    id: "five",
    name: "Five more",
    price: "$2.99",
    detail: "5 questions",
    badge: null,
    cta: "Add 5 questions",
    href: "/#get-report",
  },
  {
    id: "fifteen",
    name: "Fifteen more",
    price: "$6.99",
    detail: "15 questions",
    badge: "Best value",
    cta: "Add 15 questions",
    href: "/#get-report",
  },
  {
    id: "unlimited",
    name: "Unlimited",
    price: "$14.99 / mo",
    detail: "Included with Sage plan",
    badge: null,
    cta: "Choose Sage",
    href: "/pricing#plans",
  },
] as const;

export const pricingFaqs = [
  {
    question: "How do the free questions work?",
    answer: "Every visitor begins with five free questions in Ask the Stars, with no card required. Your count is saved gently so you can take your time.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes. Sage membership can be cancelled anytime from your account. You keep access through the end of the billing period.",
  },
  {
    question: "Are payments secure?",
    answer: "Payments are processed through a secure card checkout. This marketing site shows demo pricing only — no live charge is made here.",
  },
  {
    question: "Can I get a refund?",
    answer: `If you are not happy with a paid report, contact us within ${offer.refundDays} days and we will refund you in full.`,
  },
] as const;

export type NightQuestion = {
  question: string;
  answer: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export const nightQuestions: readonly NightQuestion[] = [
  {
    question: "Why does love keep ending the same way?",
    answer: "Your birth chart shows your patterns in love.",
  },
  {
    question: "Is this really the work I was meant to do?",
    answer: "Your hands and your chart both speak about direction.",
    cta: { label: "Open Palm Reading", href: "/palm-reading" },
  },
  {
    question: "Why does money slip through my fingers?",
    answer: "Numbers can show where your energy leaks.",
  },
  {
    question: "Why can't I stop overthinking everything?",
    answer: "Your palm shows how your mind works.",
  },
  {
    question: "When will things finally get better?",
    answer: "Your life chapters show when the tide turns.",
  },
  {
    question: "Am I too late?",
    answer: "Timing is not what you think.",
    cta: { label: "See Life Chapters", href: "/birth-chart" },
  },
  {
    question: "Do I stay, or do I go?",
    answer: "Ask the stars. Five questions, free.",
    cta: { label: "Ask 5 Questions", href: "/ask-the-stars" },
  },
  {
    question: "What am I even here to do?",
    answer: "Start with your name and your birth date.",
    cta: { label: "Open Numerology", href: "/numerology" },
  },
  {
    question: "The sky has been listening. Ask it.",
    answer: "Your chart, your palms and your numbers, read together.",
    cta: { label: "Begin Your Reading", href: "/#get-report" },
    secondaryCta: { label: "Open Birth Chart", href: "/birth-chart" },
  },
];

export const testimonials = [
  {
    initials: "HN",
    name: "Hannah",
    city: "Denver",
    quote: "Seeing my palm lines mapped beside my chart changed how I viewed my work.",
  },
  {
    initials: "MB",
    name: "Maya",
    city: "Seattle",
    quote: "Calm, specific, and nothing like the usual horoscope filler.",
  },
  {
    initials: "DK",
    name: "Daniel",
    city: "Austin",
    quote: "The Life Chapters timeline gave me words for a career shift I had been putting off.",
  },
  {
    initials: "PS",
    name: "Priya",
    city: "Mumbai",
    quote: "The Mahadasha timing helped me make a decision I had been circling for months.",
  },
  {
    initials: "RM",
    name: "Rahul",
    city: "Bengaluru",
    quote: "Practical answers I could actually use, not vague predictions.",
  },
  {
    initials: "SM",
    name: "Sofia",
    city: "Miami",
    quote: "Feels like sitting in a quiet observatory with someone who listens.",
  },
  {
    initials: "JH",
    name: "Julian",
    city: "Minneapolis",
    quote: "The five questions feature helped me frame a move I had circled for two years.",
  },
  {
    initials: "LP",
    name: "Lucas",
    city: "San Francisco",
    quote: "No drama, no fear tactics. Just clear timing and a steady perspective.",
  },
  {
    initials: "AK",
    name: "Ananya",
    city: "Delhi",
    quote: "Every one of my questions was answered with care and real detail.",
  },
  {
    initials: "EW",
    name: "Emma",
    city: "Chicago",
    quote: "Beautifully presented. Three sciences that finally read like one story.",
  },
] as const;

export const faqs = [
  {
    question: "How accurate is the Destiny Blueprint?",
    answer: "We combine Vedic birth-chart calculation, palm-line analysis, and numerology into one unified reading. Insights are grounded in classical principles and presented as clear, practical guidance—not vague guesses.",
  },
  {
    question: "Is my palm photo safe?",
    answer: "Yes. Palm photos are used only to generate your reading and are deleted afterward. Your privacy is protected throughout the process.",
  },
  {
    question: "How long does delivery take?",
    answer: "Your complete Destiny Blueprint is prepared as a premium PDF after you submit birth details, palm photos, and questions. Most reports are ready shortly after submission.",
  },
  {
    question: "What do I need to provide?",
    answer: "Your date, time, and place of birth; clear photos of both palms; and up to 10 personal questions you want answered.",
  },
  {
    question: "What if I am not satisfied?",
    answer: "If you are not happy with your reading, contact us within 7 days and we will refund you in full.",
  },
  {
    question: "What is inside the full report?",
    answer: "Kundli charts (D1 & D9), Mahadasha timeline, palmistry, numerology, combined destiny analysis, and answers to your 10 personal questions—delivered as a premium PDF.",
  },
] as const;

export const siteName = "AstroPalm";
export const studioDisclaimer =
  "For guidance and self-reflection, not a substitute for medical, legal or financial advice.";

export type SeoEntry = {
  path: string;
  title: string;
  description: string;
  keywords: string;
  breadcrumb: string;
};

export const seoPages = {
  home: {
    path: "/",
    title: "AstroPalm — Your Complete Vedic Destiny Blueprint",
    description:
      "A personalized Destiny Blueprint combining Vedic astrology, palmistry, numerology, and answers to your personal questions, delivered as a premium PDF.",
    keywords: "vedic astrology, palm reading, numerology, birth chart, destiny blueprint",
    breadcrumb: "Home",
  },
  pricing: {
    path: "/pricing",
    title: "Pricing — Plans & Question Packs | AstroPalm",
    description:
      "Compare AstroPalm plans: start free with five questions, keep complete written reports with Seeker, or go unlimited with Sage.",
    keywords: "astrology report pricing, palm reading price, numerology report, ask astrologer",
    breadcrumb: "Pricing",
  },
  palmReading: {
    path: "/palm-reading",
    title: "Online Palm Reading — Upload Your Palms | AstroPalm",
    description:
      "Upload photos of your left and right hands for a calm, plain-English palm reading of your heart, head, life and fate lines.",
    keywords: "online palm reading, palmistry, hand reading, heart line, life line, fate line",
    breadcrumb: "Palm Reading",
  },
  numerology: {
    path: "/numerology",
    title: "Chaldean Numerology Calculator — Name & Birth Numbers | AstroPalm",
    description:
      "Find your Chaldean name number, birth number and life path from your name and date of birth, with optional partner compatibility.",
    keywords: "chaldean numerology, name number calculator, life path number, numerology compatibility",
    breadcrumb: "Numerology",
  },
  birthChart: {
    path: "/birth-chart",
    title: "Free Vedic Birth Chart (Kundli) — The Sky at Your First Breath | AstroPalm",
    description:
      "Enter your birth date, time and city to draw your Vedic birth chart with rising sign, Moon sign and current Mahadasha in plain English.",
    keywords: "vedic birth chart, kundli, janam kundli, rising sign, moon sign, mahadasha",
    breadcrumb: "Birth Chart",
  },
  askTheStars: {
    path: "/ask-the-stars",
    title: "Ask the Stars — Five Free Astrology Questions | AstroPalm",
    description:
      "Ask about love, work, money or timing in plain words. Your first five astrology questions are free.",
    keywords: "ask an astrologer, free astrology question, love astrology, career astrology",
    breadcrumb: "Ask the Stars",
  },
} as const satisfies Record<string, SeoEntry>;

export const seoByPath: Record<string, SeoEntry> = Object.fromEntries(
  Object.values(seoPages).map((entry) => [entry.path, entry]),
);

export const studioPages = {
  palmReading: {
    kicker: "01 · Palm Reading · Demo Studio",
    headline: "Show us your",
    accent: "hands.",
    subtitle: "Your left shows what you were born with. Your right shows what you've built.",
  },
  numerology: {
    kicker: "02 · Chaldean Numerology · Demo Studio",
    headline: "Your name has a number.",
    accent: "Your number has a story.",
    subtitle: "Chaldean numerology reads the sound of your name and the day you arrived.",
  },
  birthChart: {
    kicker: "03 · Vedic Birth Chart · Demo Studio",
    headline: "The sky at your",
    accent: "first breath.",
    subtitle: "Your date, time and place of birth set the houses and planets of your Vedic chart.",
  },
  askTheStars: {
    kicker: "04 · Ask the Stars · Demo Chat",
    headline: "Ask the stars.",
    accent: "Five questions. Free.",
    subtitle: "Ask about love, work, money, or timing in plain words.",
  },
} as const;

export const studioLinks = [
  { label: "Palm Reading", href: "/palm-reading" },
  { label: "Numerology", href: "/numerology" },
  { label: "Birth Chart", href: "/birth-chart" },
  { label: "Ask the Stars", href: "/ask-the-stars" },
] as const;

export const palmPhotoGuide = [
  "Open palm, fingers slightly apart",
  "Bright, even daylight",
  "Remove rings over major lines",
  "Hold camera straight above",
] as const;

export const palmAgeRanges = ["18–25", "26–35", "36–45", "46–55", "56+"] as const;

export const palmDemoReading = {
  archetype: "Air · Long Fingers",
  summary:
    "A thoughtful, communicative hand. Your lines favour careful choices that compound slowly into something entirely your own.",
  lines: [
    {
      name: "Heart Line",
      note: "Curves gently toward the index finger: warm, loyal, and slow to give trust, but steady once you do.",
    },
    {
      name: "Head Line",
      note: "Long with a slight downward curve: practical judgement paired with quiet intuition and imagination.",
    },
    {
      name: "Life Line",
      note: "Wide arc around the thumb mount: resilient energy, with a fresh chapter marked in your early thirties.",
    },
    {
      name: "Fate Line",
      note: "Deepens past the midpoint: self-directed work grows stronger than paths borrowed from others.",
    },
  ],
} as const;

export const numberMeanings: Record<number, string> = {
  1: "Leadership and independence. You start things and others follow your lead.",
  2: "Harmony and sensitivity. You read people well and build quiet partnerships.",
  3: "Expression and optimism. Words, ideas and teaching come naturally to you.",
  4: "Structure and persistence. You build carefully and question easy answers.",
  5: "Movement and curiosity. Change, travel and communication keep you alive.",
  6: "Care and responsibility. Home, beauty and service sit at your centre.",
  7: "Reflection and insight. You search beneath the surface for real meaning.",
  8: "Ambition and endurance. Slow, serious effort turns into lasting results.",
  9: "Compassion and completion. You carry wisdom from many experiences.",
  11: "Master intuition. Heightened sensitivity and a gift for inspiring others.",
  22: "Master builder. Large visions made real through patient, practical work.",
  33: "Master teacher. Deep compassion expressed through guidance and care.",
};

export const chartDemo = {
  ascendant: "Libra · 14°22′",
  moon: "Virgo · 08°51′",
  mahadasha: "Jupiter · Saturn (2025 – 2031)",
  focus: "Tenth House · Work",
  excerpt:
    "A seventh-house Saturn placement asks for patience early in partnership, rewarding deliberate commitments. Creativity rises quietly through structured routine.",
} as const;

export const askSuggestions = [
  "Will I find love?",
  "Is it time to change jobs?",
  "Why do I feel stuck?",
  "When will money improve?",
  "Should I move?",
] as const;

export const askIntro =
  "You have five free questions. Ask about love, work, money, or timing in plain words.";

export const askReplies = [
  {
    keywords: ["love", "partner", "relationship", "marriage", "marry", "romance"],
    reply:
      "Venus is moving into a softer angle for you. The coming months favour honest conversations over grand gestures. Love that arrives slowly is more likely to stay.",
  },
  {
    keywords: ["job", "work", "career", "boss", "business", "promotion"],
    reply:
      "Saturn rewards preparation. If you are thinking of changing jobs, use the next few weeks to build skills and quietly line things up. The cleaner window opens after that.",
  },
  {
    keywords: ["stuck", "lost", "confused", "tired", "purpose"],
    reply:
      "Feeling stuck often marks the end of a chapter, not a failure. Your chart points to a slow turn: small daily routines now will become momentum in a few months.",
  },
  {
    keywords: ["money", "finance", "wealth", "debt", "salary", "rich"],
    reply:
      "Jupiter favours steady, patient growth for you rather than fast wins. Tighten one leak this month and the improvement will feel noticeable by the next season.",
  },
  {
    keywords: ["move", "relocate", "city", "country", "abroad", "travel", "home"],
    reply:
      "Your fourth house is active, which often stirs thoughts of home and place. A move made with a clear reason tends to settle well; a move made to escape tends to follow you.",
  },
] as const;

export const askFallbackReply =
  "The sky suggests patience paired with one clear step. Name what you want plainly, take the smallest real action this week, and watch what responds.";
