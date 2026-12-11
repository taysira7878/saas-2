import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GROUP_OVERVIEW_SLIDES } from "../data/landingData";
import { SlideIllustration } from "./Icons";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

const SLIDE_INTERVAL_MS = 4000;

export function GroupOverviewSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || isPaused) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % GROUP_OVERVIEW_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused]);

  const currentSlide = GROUP_OVERVIEW_SLIDES[activeIndex];

  const handleSelectSlide = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const handleStep = (delta: number) => {
    setDirection(delta);
    setActiveIndex(
      (prev) =>
        (prev + delta + GROUP_OVERVIEW_SLIDES.length) %
        GROUP_OVERVIEW_SLIDES.length
    );
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReduced
        ? { opacity: 1, x: 0 }
        : { opacity: 0, x: dir > 0 ? 22 : -22 },
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.42, ease: EASE_OUT_EXPO },
    },
    exit: (dir: number) =>
      prefersReduced
        ? { opacity: 1, x: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? -22 : 22,
            transition: { duration: 0.28, ease: EASE_OUT_EXPO },
          },
  };

  return (
    <motion.div
      className="overview-card overview-card--extended"
      initial={prefersReduced ? false : { opacity: 0, x: 44, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-label="Group overview interactive feature slideshow"
    >
      <div className="overview-card-header">
        <div>
          <div className="overview-card-eyebrow">Group overview</div>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.h2
              key={currentSlide.id + "-title"}
              className="overview-card-feature-title"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {currentSlide.title}
            </motion.h2>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={currentSlide.id + "-badge"}
            className="overview-pill-badge"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25 }}
          >
            {currentSlide.badge}
          </motion.span>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide.id}
          className="overview-slide-body"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <div className="overview-illustration-strip">
            <div className="overview-illustration-box">
              <SlideIllustration type={currentSlide.illustrationKey} />
            </div>
            <p className="overview-slide-desc">{currentSlide.description}</p>
          </div>

          <div className="overview-metrics-grid">
            {currentSlide.metrics.map((metric) => (
              <div key={metric.label} className="overview-metric-box">
                <div className="overview-metric-label">{metric.label}</div>
                <div className="overview-metric-value">{metric.value}</div>
              </div>
            ))}
          </div>

          <div className="overview-rows">
            {currentSlide.rows.map((row) => (
              <div key={row.name} className="overview-row">
                <div className="overview-row-left">
                  <span className="overview-row-avatar">{row.initials}</span>
                  <div style={{ minWidth: 0 }}>
                    <div className="overview-row-name">{row.name}</div>
                    <div className="overview-row-sub">{row.subtitle}</div>
                  </div>
                </div>
                <span className="overview-row-stat">{row.stat}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="overview-card-footer">
        <div className="overview-dots" role="tablist" aria-label="Feature slides">
          {GROUP_OVERVIEW_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show ${slide.title}`}
              className={`overview-dot-btn ${idx === activeIndex ? "active" : ""}`}
              onClick={() => handleSelectSlide(idx)}
            />
          ))}
        </div>

        <div className="overview-slide-controls">
          <button
            type="button"
            className="overview-arrow-btn"
            aria-label="Previous overview slide"
            onClick={() => handleStep(-1)}
          >
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12.5 5L7.5 10L12.5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="overview-arrow-btn"
            aria-label="Next overview slide"
            onClick={() => handleStep(1)}
          >
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M7.5 5L12.5 10L7.5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
