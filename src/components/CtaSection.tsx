import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "./MotionPrimitives";
import { ModalType } from "./Navbar";

interface CtaSectionProps {
  onOpenModal: (modal: ModalType, context?: string) => void;
}

export function CtaSection({ onOpenModal }: CtaSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="cta" className="cta-section">
      <div className="container">
        <motion.div
          className="cta-banner"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <div>
            <h2 className="cta-banner-title">
              Ready to run every institution from one place?
            </h2>
            <p className="cta-banner-sub">
              Start your 14-day free trial and launch your first institution in
              minutes.
            </p>
          </div>

          <div className="cta-banner-actions">
            <motion.button
              type="button"
              className="btn btn-black"
              onClick={() => onOpenModal("trial", "14-Day Free Trial")}
              whileHover={prefersReduced ? undefined : { scale: 1.04, y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              Start free trial
            </motion.button>
            <motion.button
              type="button"
              className="btn btn-outline-cta"
              onClick={() => onOpenModal("demo", "Book a Live Demo")}
              whileHover={prefersReduced ? undefined : { scale: 1.04, y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              Book a demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
