import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HERO_ROTATING_MESSAGES } from "../data/landingData";
import { GroupOverviewSlideshow } from "./GroupOverviewSlideshow";
import { CheckIcon } from "./Icons";
import { EASE_OUT_EXPO } from "./MotionPrimitives";
import { ModalType } from "./Navbar";

interface HeroProps {
  onOpenModal: (modal: ModalType, context?: string) => void;
}

type InstitutionTerm = "school" | "college" | "madrasah";

const INSTITUTION_DETAILS: Record<
  InstitutionTerm,
  { label: string; tag: string; description: string }
> = {
  school: {
    label: "School",
    tag: "K–12 Academics",
    description:
      "Streamline daily attendance, class timetables, homework tracking, report cards, and instant parent communication.",
  },
  college: {
    label: "College",
    tag: "Higher Secondary & Campus",
    description:
      "Manage department admissions, semester grading, faculty rosters, exam schedules, and multi-campus fee ledgers.",
  },
  madrasah: {
    label: "Madrasah",
    tag: "Hifz, Nazra & Tajweed",
    description:
      "Track daily sabak, sabqi, and manzil milestones with structured Ustadh evaluations and parent progress updates.",
  },
};

const MESSAGE_ROTATION_MS = 3400;

export function Hero({ onOpenModal }: HeroProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [hoveredTerm, setHoveredTerm] = useState<InstitutionTerm | null>(null);
  const [pinnedTerm, setPinnedTerm] = useState<InstitutionTerm | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % HERO_ROTATING_MESSAGES.length);
    }, MESSAGE_ROTATION_MS);

    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  const currentMessage = HERO_ROTATING_MESSAGES[messageIndex];
  const activeTerm = hoveredTerm ?? pinnedTerm;
  const activeDetail = activeTerm ? INSTITUTION_DETAILS[activeTerm] : null;

  const handleTermTap = (term: InstitutionTerm) => {
    setPinnedTerm((prev) => (prev === term ? null : term));
  };

  const renderTermButton = (term: InstitutionTerm, label: string) => {
    const isActive = activeTerm === term;
    return (
      <button
        type="button"
        className={`hero-term-btn ${isActive ? "is-active" : ""}`}
        aria-pressed={pinnedTerm === term}
        onMouseEnter={() => setHoveredTerm(term)}
        onFocus={() => setHoveredTerm(term)}
        onBlur={() => setHoveredTerm(null)}
        onClick={() => handleTermTap(term)}
      >
        {label}
      </button>
    );
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-container hero-grid">
        <motion.div
          className="hero-left-col"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <div>
            <div className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              Built for schools, colleges &amp; madrasahs
            </div>

            <h1
              className="hero-title"
              onMouseLeave={() => setHoveredTerm(null)}
            >
              <span className="hero-title-accent">One dashboard</span> for every{" "}
              {renderTermButton("school", "School")},{" "}
              {renderTermButton("college", "College")}, and{" "}
              {renderTermButton("madrasah", "Madrasah")}.
            </h1>

            <div className="hero-term-panel" aria-live="polite">
              <AnimatePresence mode="wait">
                {activeDetail ? (
                  <motion.div
                    key={activeTerm}
                    className="hero-term-card"
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  >
                    <div className="hero-term-card-header">
                      <span className="hero-term-card-title">
                        {activeDetail.label}
                      </span>
                      <span className="hero-term-card-tag">
                        {activeDetail.tag}
                      </span>
                    </div>
                    <p className="hero-term-card-desc">
                      {activeDetail.description}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle-hint"
                    className="hero-term-hint"
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="hero-term-hint-dot" aria-hidden="true" />
                    Hover or tap <strong>School</strong>,{" "}
                    <strong>College</strong>, or <strong>Madrasah</strong> above
                    to explore tailored tools.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hero-dynamic-block">
              <h2 className="hero-static-subheading">
                Build Madarasa School and College
              </h2>
              <div className="hero-rotating-slot" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentMessage}
                    className="hero-rotating-message"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  >
                    {currentMessage}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <p className="hero-description">
              Run admissions, attendance, exams, fees, and Hifz progress for all
              your institutions. Each site gets its own slug, while owners see
              everything in a single dashboard.
            </p>

            <div className="hero-cta-row">
              <motion.button
                type="button"
                className="btn btn-orange"
                onClick={() => onOpenModal("trial", "14-Day Free Trial")}
                whileHover={prefersReduced ? undefined : { scale: 1.03, y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                Start free trial
              </motion.button>
              <motion.button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => onOpenModal("demo", "Book a Live Demo")}
                whileHover={prefersReduced ? undefined : { scale: 1.03, y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                Book a demo
              </motion.button>
            </div>

            <div className="hero-checks">
              <span className="hero-check-item">
                <CheckIcon className="check-icon-orange" />
                Free 14-day trial
              </span>
              <span className="hero-check-item">
                <CheckIcon className="check-icon-orange" />
                Setup under 10 mins
              </span>
              <span className="hero-check-item">
                <CheckIcon className="check-icon-orange" />
                Built for multi-campus
              </span>
            </div>
          </div>

          <motion.aside
            className="hero-left-corner-note"
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
            aria-label="Educational highlight"
          >
            <div className="hero-corner-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 0 2 22V6.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5A2.5 2.5 0 0 1 22 22V6.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span className="hero-corner-eyebrow">
                Inspiring Smarter Education
              </span>
              <p className="hero-corner-text">
                Empowering educators, students, and families with real-time
                academic clarity across every school, college, and madrasah.
              </p>
            </div>
          </motion.aside>
        </motion.div>

        <GroupOverviewSlideshow />
      </div>
    </section>
  );
}
