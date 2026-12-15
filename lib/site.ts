export type NavItem = {
  label: string;
  href: string;
};

export type Plan = {
  name: string;
  duration: string;
  price: string;
  cadence: string;
  perMonth: string;
  featured?: boolean;
  note?: string;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  format: string;
  forWhom: string;
  image: string;
  alt: string;
};

export type Coach = {
  name: string;
  role: string;
  bio: string;
  image: string;
  alt: string;
};

export type Hour = {
  days: string;
  time: string;
};

export const site = {
  name: "FitCore Gym",
  shortName: "FitCore",
  location: "F-7, Islamabad",
  address: "Sector F-7, Islamabad, Pakistan",
  phone: "+92 51 000 0000",
  phoneHref: "tel:+92510000000",
  email: "hello@fitcore.example",
  mapsUrl: "https://maps.google.com/?q=FitCore+Gym+Islamabad",
  hours: [
    { days: "Mon — Fri", time: "6:00 — 23:00" },
    { days: "Saturday", time: "8:00 — 22:00" },
    { days: "Sunday", time: "8:00 — 20:00" },
  ] satisfies Hour[],
  principles: [
    "Coach-led, not screen-led.",
    "Clear prices, no sales scripts.",
    "Small groups, real attention.",
    "Progress you can measure.",
  ],
} as const;

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Plans", href: "/membership-plans" },
  { label: "Coaches", href: "/trainers" },
  { label: "Contact", href: "/contact" },
];

export const plans: Plan[] = [
  {
    name: "Monthly",
    duration: "1 month",
    price: "5,000",
    cadence: "per month",
    perMonth: "5,000",
    note: "Start here.",
  },
  {
    name: "Quarterly",
    duration: "3 months",
    price: "13,000",
    cadence: "per quarter",
    perMonth: "4,333",
    featured: true,
    note: "Most chosen.",
  },
  {
    name: "Half-yearly",
    duration: "6 months",
    price: "24,000",
    cadence: "per half-year",
    perMonth: "4,000",
  },
  {
    name: "Yearly",
    duration: "12 months",
    price: "42,000",
    cadence: "per year",
    perMonth: "3,500",
    note: "Best value.",
  },
];

export const planIncludes = [
  "Full floor access during opening hours",
  "A starting movement assessment",
  "Locker and changing room",
  "Group classes included",
  "One membership freeze per year, on request",
];

export const services: Service[] = [
  {
    slug: "strength-conditioning",
    name: "Strength & conditioning",
    summary:
      "Squat, hinge, push, pull, carry. Build the base that makes everything else possible.",
    format: "Coach-led · 60 min",
    forWhom: "Anyone who wants to get stronger without guesswork.",
    image: "/images/deadlift.jpg",
    alt: "A lifter setting up for a deadlift with chalk on the bar.",
  },
  {
    slug: "personal-training",
    name: "Personal training",
    summary:
      "One coach, one plan, your schedule. Focused work for a specific goal.",
    format: "1:1 · 60 min",
    forWhom: "A clear goal, a short runway, or a technique reset.",
    image: "/images/coach-hamza.jpg",
    alt: "A coach working through a dumbbell curl in the gym.",
  },
  {
    slug: "group-classes",
    name: "Group classes",
    summary:
      "Small-group sessions with a coach on the floor, not a screen on the wall.",
    format: "Small group · 45 min",
    forWhom: "People who train better with a room around them.",
    image: "/images/battle-ropes.jpg",
    alt: "An athlete driving battle ropes across the gym floor.",
  },
  {
    slug: "mobility-recovery",
    name: "Mobility & recovery",
    summary:
      "Hips, shoulders, breath. Move better so you can train longer.",
    format: "Group · 40 min",
    forWhom: "Tight desks, old injuries, and hard training days.",
    image: "/images/coach-sana.jpg",
    alt: "A gym member holding a controlled floor exercise.",
  },
  {
    slug: "boxing-fundamentals",
    name: "Boxing fundamentals",
    summary:
      "Stance, footwork, and the basics of hitting without hurting yourself.",
    format: "Small group · 45 min",
    forWhom: "Conditioning with a skill attached.",
    image: "/images/boxing-gloves.jpg",
    alt: "A pair of boxing gloves resting on the gym floor.",
  },
  {
    slug: "open-floor",
    name: "Open floor",
    summary:
      "Come in, warm up, and train on your own terms.",
    format: "Member access · all hours",
    forWhom: "Experienced lifters who already know their plan.",
    image: "/images/dumbbells.jpg",
    alt: "Rows of dumbbells on a rack in the training floor.",
  },
];

export const coaches: Coach[] = [
  {
    name: "Ayesha Khan",
    role: "Strength & conditioning",
    bio: "Ayesha coaches the barbell basics with a patient eye for positions. Her sessions are quiet, precise, and deceptively hard.",
    image: "/images/coach-ayesha.jpg",
    alt: "A strength coach mid-set on the gym floor.",
  },
  {
    name: "Hamza Raza",
    role: "Personal training",
    bio: "Hamza builds short, focused blocks for people with a goal and a calendar. Expect clear numbers and no wasted sets.",
    image: "/images/coach-hamza.jpg",
    alt: "A personal trainer working through a dumbbell set.",
  },
  {
    name: "Sana Malik",
    role: "Mobility & recovery",
    bio: "Sana works on the parts that keep you training: hips, shoulders, breath, and the courage to slow down.",
    image: "/images/coach-sana.jpg",
    alt: "A mobility coach holding a floor-based position.",
  },
  {
    name: "Bilal Ahmed",
    role: "Conditioning & boxing",
    bio: "Bilal brings a boxer's rhythm to conditioning: footwork first, power later, and a lot of repeats.",
    image: "/images/coach-bilal.jpg",
    alt: "A conditioning coach in a push-up position.",
  },
];

export const faqs = [
  {
    question: "Can I freeze or cancel my membership?",
    answer:
      "Yes. Freezes and cancellations are handled at the front desk so we can check your dates and balance. Ask before you commit and we will explain the options.",
  },
  {
    question: "Is personal training included?",
    answer:
      "No. Every plan includes group classes and the starting assessment. Personal training is a separate add-on, booked directly with a coach.",
  },
  {
    question: "How does the free trial work?",
    answer:
      "Send the trial form and we will call to confirm a time. You get one coached session, a look around the floor, and a clear answer on what to do next.",
  },
  {
    question: "What should I bring?",
    answer:
      "Training shoes, water, and a towel. Wear something you can move in. We will show you where everything lives when you arrive.",
  },
];

export const goals = [
  { value: "strength", label: "Get stronger" },
  { value: "conditioning", label: "Improve conditioning" },
  { value: "personal-training", label: "Personal training" },
  { value: "group-classes", label: "Group classes" },
  { value: "mobility", label: "Mobility & recovery" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const preferredTimes = [
  { value: "morning", label: "Morning (6–10)" },
  { value: "afternoon", label: "Afternoon (12–16)" },
  { value: "evening", label: "Evening (17–22)" },
  { value: "weekend", label: "Weekend" },
  { value: "any", label: "Any time" },
] as const;
