export interface OverviewSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  illustrationKey: "campus" | "attendance" | "madarsah" | "fees" | "portal";
  metrics: Array<{ label: string; value: string }>;
  rows: Array<{
    initials: string;
    name: string;
    subtitle: string;
    stat: string;
  }>;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconKey: "slug" | "dashboard" | "students" | "attendance" | "fees" | "madarsah";
}

export interface StepItem {
  number: string;
  targetValue: number;
  title: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
  badge?: string;
}

export const HERO_ROTATING_MESSAGES: string[] = [
  "Manage Your School Smarter.",
  "Empowering Education Through Technology.",
  "Simplify School Management.",
  "Connect Students, Teachers and Parents.",
  "Build a Better Future Through Education.",
];

export const GROUP_OVERVIEW_SLIDES: OverviewSlide[] = [
  {
    id: "multi-campus",
    badge: "All institutions",
    title: "Multi-Campus Command",
    description:
      "Monitor enrollment, daily attendance, and tuition revenue across every school, college, and madarsah in real time.",
    illustrationKey: "campus",
    metrics: [
      { label: "Students", value: "4,820" },
      { label: "Revenue", value: "$186k" },
      { label: "Attendance", value: "96.4%" },
    ],
    rows: [
      {
        initials: "AN",
        name: "Al-Noor High School",
        subtitle: "sanad.app/al-noor",
        stat: "1,420 students",
      },
      {
        initials: "BC",
        name: "Brighton Science College",
        subtitle: "sanad.app/brighton",
        stat: "980 students",
      },
      {
        initials: "DI",
        name: "Dar-ul-Ilm Madarsah",
        subtitle: "sanad.app/dar-ul-ilm",
        stat: "1,560 students",
      },
      {
        initials: "CJ",
        name: "Crescent Junior Academy",
        subtitle: "sanad.app/crescent",
        stat: "860 students",
      },
    ],
  },
  {
    id: "attendance-exams",
    badge: "Attendance & Exams",
    title: "Smart Attendance & Grades",
    description:
      "Mark classroom attendance in seconds, publish exam timetables, and deliver digital report cards directly to parents.",
    illustrationKey: "attendance",
    metrics: [
      { label: "Present Today", value: "97.8%" },
      { label: "Exams Graded", value: "142" },
      { label: "Alerts Sent", value: "318" },
    ],
    rows: [
      {
        initials: "G8",
        name: "Grade 8 — Science Section",
        subtitle: "Morning roll call verified",
        stat: "99.1% present",
      },
      {
        initials: "F2",
        name: "Pre-Medical Year II",
        subtitle: "Midterm marks published",
        stat: "94.5% avg",
      },
      {
        initials: "HF",
        name: "Hifz Batch A",
        subtitle: "Daily attendance & review",
        stat: "100% present",
      },
      {
        initials: "G5",
        name: "Primary Wing — Grade 5",
        subtitle: "Parent SMS dispatch active",
        stat: "96.2% present",
      },
    ],
  },
  {
    id: "madarsah-hifz",
    badge: "Madarsah Tools",
    title: "Hifz, Nazra & Sabak Logs",
    description:
      "Track daily sabak, sabqi, and manzil milestones with structured Ustadh evaluations and parent progress summaries.",
    illustrationKey: "madarsah",
    metrics: [
      { label: "Active Huffaz", value: "640" },
      { label: "Sabak Logged", value: "1,290" },
      { label: "Completion", value: "94.2%" },
    ],
    rows: [
      {
        initials: "S1",
        name: "Surah Al-Baqarah Revision",
        subtitle: "Ustadh Tariq • Halqa 01",
        stat: "24/24 verified",
      },
      {
        initials: "NZ",
        name: "Nazra & Tajweed Foundation",
        subtitle: "Qari Bilal • Morning Batch",
        stat: "98% mastery",
      },
      {
        initials: "MN",
        name: "Manzil Weekly Assessment",
        subtitle: "3 Para oral evaluation",
        stat: "42 passed",
      },
      {
        initials: "AR",
        name: "Arabic Grammar Level II",
        subtitle: "Dar-ul-Ilm Madarsah",
        stat: "91% avg",
      },
    ],
  },
  {
    id: "fees-billing",
    badge: "Fees & Payments",
    title: "Automated Fee Collection",
    description:
      "Generate monthly challans, apply sibling discounts, and send automated reminders with instant digital receipts.",
    illustrationKey: "fees",
    metrics: [
      { label: "Collected", value: "$186.4k" },
      { label: "On-Time Rate", value: "93.6%" },
      { label: "Invoices", value: "4,812" },
    ],
    rows: [
      {
        initials: "TU",
        name: "Term II Tuition Invoices",
        subtitle: "Auto-reconciled via gateway",
        stat: "$94,200 paid",
      },
      {
        initials: "SD",
        name: "Sibling & Merit Waivers",
        subtitle: "Applied across 3 campuses",
        stat: "412 students",
      },
      {
        initials: "TR",
        name: "Bus & Hostel Ledger",
        subtitle: "Monthly recurring billing",
        stat: "95% settled",
      },
      {
        initials: "RM",
        name: "Smart Payment Reminders",
        subtitle: "WhatsApp & SMS alerts",
        stat: "184 cleared",
      },
    ],
  },
  {
    id: "parent-portal",
    badge: "Parent Connect",
    title: "Unified Parent & Staff Portal",
    description:
      "Give every family a single mobile-friendly portal for homework updates, announcements, fee receipts, and teacher chat.",
    illustrationKey: "portal",
    metrics: [
      { label: "Active Parents", value: "3,940" },
      { label: "Messages", value: "12.4k" },
      { label: "Satisfaction", value: "4.9/5" },
    ],
    rows: [
      {
        initials: "HW",
        name: "Daily Homework Digest",
        subtitle: "Synced from teacher planner",
        stat: "98% read rate",
      },
      {
        initials: "PT",
        name: "Parent-Teacher Meetings",
        subtitle: "Automated slot booking",
        stat: "420 booked",
      },
      {
        initials: "AN",
        name: "Campus Circulars",
        subtitle: "Instant group broadcast",
        stat: "4 campuses",
      },
      {
        initials: "RC",
        name: "Digital Report Cards",
        subtitle: "PDF & live grade history",
        stat: "100% delivered",
      },
    ],
  },
];

export const TRUST_HIGHLIGHTS: string[] = [
  "Built for all group institutions",
  "Shared & individual institution themes",
  "14-day free trial with no card",
  "99.9% uptime & dedicated support",
];

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: "slug",
    title: "One slug per institution",
    description:
      "Every school, college, or madarsah gets a clean URL slug to keep a distinct portal for its own parents, staff, and brand.",
    iconKey: "slug",
  },
  {
    id: "dashboard",
    title: "Owner dashboard",
    description:
      "See enrollment, fees, and attendance across all institutions in one dashboard, or switch into any single site.",
    iconKey: "dashboard",
  },
  {
    id: "students",
    title: "Students and admissions",
    description:
      "Track applications, enrollments, transfers, and complete student records across every branch from one place.",
    iconKey: "students",
  },
  {
    id: "attendance",
    title: "Attendance and exams",
    description:
      "Daily attendance, gradebooks, report cards, and exam schedules with instant parent notifications.",
    iconKey: "attendance",
  },
  {
    id: "fees",
    title: "Fees and payments",
    description:
      "Fee structures, invoices, receipts, sibling discounts, and reminders—with automated reconciliation.",
    iconKey: "fees",
  },
  {
    id: "madarsah",
    title: "Madarsah tools",
    description:
      "Dedicated Hifz, Nazra, and Tajweed progress logs, daily sabak tracking, and teacher-parent updates.",
    iconKey: "madarsah",
  },
];

export const STEPS_LIST: StepItem[] = [
  {
    number: "01",
    targetValue: 1,
    title: "Create your group",
    description:
      "Sign up in 60 seconds and set up your umbrella organization profile for all your campuses.",
  },
  {
    number: "02",
    targetValue: 2,
    title: "Add institutions",
    description:
      "Add your schools, colleges, or madarsahs with custom slugs, themes, grading scales, and staff roles.",
  },
  {
    number: "03",
    targetValue: 3,
    title: "Invite and enroll",
    description:
      "Import student rosters, invite teachers and parents, and start managing classes right away.",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "For a single school or madarsah.",
    features: [
      "1 institution",
      "Up to 500 students",
      "Attendance & exam tools",
      "Fees and digital receipts",
      "Email support",
    ],
    ctaLabel: "Choose Starter",
  },
  {
    id: "growth",
    name: "Growth",
    price: "$79",
    period: "/month",
    description: "For growing groups with multiple institutions.",
    badge: "Most popular",
    highlighted: true,
    features: [
      "Up to 5 institutions",
      "Up to 2,500 students",
      "Unified group dashboard",
      "All madarsah & school tools",
      "Priority chat & onboarding",
    ],
    ctaLabel: "Choose Growth",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    description: "For large networks & education trusts.",
    features: [
      "Unlimited institutions",
      "Custom domains & branding",
      "Dedicated data migration",
      "SLA & priority support",
      "Custom API integrations",
    ],
    ctaLabel: "Contact sales",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#hero" },
      { label: "Contact", href: "#cta" },
      { label: "Madarsah", href: "#features" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help center", href: "#cta" },
      { label: "FAQ", href: "#faq" },
      { label: "Status", href: "#hero" },
    ],
  },
];
