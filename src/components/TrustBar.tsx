import { motion, useReducedMotion } from "framer-motion";
import { TRUST_HIGHLIGHTS } from "../data/landingData";
import { CheckIcon } from "./Icons";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

export function TrustBar() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="trust-strip">
      <div className="container trust-strip-grid">
        {TRUST_HIGHLIGHTS.map((item, idx) => (
          <motion.div
            key={item}
            className="trust-strip-item"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.06,
              ease: EASE_OUT_EXPO,
            }}
          >
            <CheckIcon size={15} />
            <span>{item}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
