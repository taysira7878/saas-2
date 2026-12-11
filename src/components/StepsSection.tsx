import { motion, useReducedMotion } from "framer-motion";
import { STEPS_LIST } from "../data/landingData";
import {
  AnimatedStepNumber,
  cardItemVariants,
  EASE_OUT_EXPO,
  SectionReveal,
  StaggerGrid,
} from "./MotionPrimitives";

export function StepsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="how-it-works" className="steps-section">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="section-eyebrow">How it works</span>
          <h2 className="section-title">Up and running in three steps</h2>
          <p className="section-subtitle">
            No complex migration setup. Create your group, add institutions, and
            launch in minutes.
          </p>
        </SectionReveal>

        <StaggerGrid className="steps-grid">
          {STEPS_LIST.map((step) => (
            <motion.article
              key={step.number}
              className="step-card"
              variants={cardItemVariants}
              whileHover={
                prefersReduced
                  ? undefined
                  : {
                      y: -5,
                      transition: { duration: 0.25, ease: EASE_OUT_EXPO },
                    }
              }
            >
              <AnimatedStepNumber
                target={step.targetValue}
                className="step-number"
              />
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </motion.article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
