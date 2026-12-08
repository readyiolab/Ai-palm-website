export const offer = {
  price: 399,
  compareAtPrice: 799,
  personalQuestions: 10,
  refundDays: 7,
} as const;

export const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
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

export const testimonials = [
  {
    initials: "PS",
    name: "Priya S.",
    quote: "My Destiny Blueprint confirmed what I felt about my career path. The Mahadasha timing helped me make a clear decision.",
  },
  {
    initials: "RM",
    name: "Rahul M.",
    quote: "The Vedic chart and palm insights together felt remarkably accurate. Practical answers I could actually use.",
  },
  {
    initials: "AK",
    name: "Ananya K.",
    quote: "Clear, respectful guidance. The personalized Q&A in the PDF addressed every question I asked.",
  },
  {
    initials: "DL",
    name: "David L.",
    quote: "Beautifully presented report. Astrology, palmistry, and numerology woven into one coherent blueprint.",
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
