import { motion, useReducedMotion } from "framer-motion";
import { FEATURES_LIST } from "../data/landingData";
import { FeatureIcon } from "./Icons";
import {
  cardItemVariants,
  EASE_OUT_EXPO,
  SectionReveal,
  StaggerGrid,
} from "./MotionPrimitives";

export function FeaturesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="features" className="features-section">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="section-eyebrow">Features</span>
          <h2 className="section-title">
            Everything an education group needs, in one place
          </h2>
          <p className="section-subtitle">
            Run multiple schools, colleges, and madarsahs from one unified
            workspace—without losing each institution&apos;s identity.
          </p>
        </SectionReveal>

        <StaggerGrid className="features-grid">
          {FEATURES_LIST.map((feature) => (
            <motion.article
              key={feature.id}
              className="feature-card"
              variants={cardItemVariants}
              whileHover={
                prefersReduced
                  ? undefined
                  : {
                      y: -6,
                      transition: { duration: 0.25, ease: EASE_OUT_EXPO },
                    }
              }
            >
              <motion.div
                className="feature-icon-badge"
                whileHover={
                  prefersReduced
                    ? undefined
                    : { scale: 1.1, rotate: 6 }
                }
                transition={{ type: "spring", stiffness: 360, damping: 18 }}
              >
                <FeatureIcon type={feature.iconKey} />
              </motion.div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-desc">{feature.description}</p>
            </motion.article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
