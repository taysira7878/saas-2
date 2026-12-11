import { motion, useReducedMotion } from "framer-motion";
import { PRICING_PLANS } from "../data/landingData";
import { CheckIcon } from "./Icons";
import {
  cardItemVariants,
  EASE_OUT_EXPO,
  SectionReveal,
  StaggerGrid,
} from "./MotionPrimitives";
import { ModalType } from "./Navbar";

interface PricingSectionProps {
  onOpenModal: (modal: ModalType, context?: string) => void;
}

export function PricingSection({ onOpenModal }: PricingSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="section-eyebrow">Pricing</span>
          <h2 className="section-title">
            Simple plans that grow with your group
          </h2>
          <p className="section-subtitle">
            Start with one institution and add more whenever you&apos;re ready.
          </p>
        </SectionReveal>

        <StaggerGrid className="pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const isHighlighted = Boolean(plan.highlighted);

            const cardContent = (
              <>
                <div>
                  <div className="pricing-card-top">
                    <span className="pricing-plan-name">{plan.name}</span>
                    {plan.badge && (
                      <span className="pricing-badge">{plan.badge}</span>
                    )}
                  </div>

                  <div className="pricing-price-row">
                    <span className="pricing-price">{plan.price}</span>
                    {plan.period && (
                      <span className="pricing-period">{plan.period}</span>
                    )}
                  </div>

                  <p className="pricing-desc">{plan.description}</p>

                  <ul className="pricing-features">
                    {plan.features.map((feat) => (
                      <li key={feat} className="pricing-feature-item">
                        <CheckIcon className="check-icon-orange" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  className={`btn pricing-cta-btn ${
                    isHighlighted ? "btn-orange" : "btn-outline-light"
                  }`}
                  onClick={() =>
                    onOpenModal(
                      plan.id === "enterprise" ? "demo" : "trial",
                      `${plan.name} Plan (${plan.price}${plan.period ?? ""})`
                    )
                  }
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  {plan.ctaLabel}
                </motion.button>
              </>
            );

            if (isHighlighted && !prefersReduced) {
              return (
                <motion.div key={plan.id} variants={cardItemVariants} style={{ display: "flex" }}>
                  <motion.article
                    className="pricing-card pricing-card--highlighted"
                    style={{ width: "100%" }}
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{
                      y: -10,
                      transition: { duration: 0.25, ease: EASE_OUT_EXPO },
                    }}
                  >
                    {cardContent}
                  </motion.article>
                </motion.div>
              );
            }

            return (
              <motion.article
                key={plan.id}
                className={`pricing-card ${
                  isHighlighted ? "pricing-card--highlighted" : ""
                }`}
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
                {cardContent}
              </motion.article>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
