import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "./MotionPrimitives";
import { ModalType } from "./Navbar";

interface ActionModalProps {
  modalType: ModalType;
  contextLabel?: string;
  onClose: () => void;
}

const FAQ_ITEMS = [
  {
    q: "Can we manage schools, colleges, and madarsahs in one group?",
    a: "Yes. Every institution gets its own dedicated URL slug and branding while rolling up enrollment, fees, and attendance into one owner dashboard.",
  },
  {
    q: "Are Hifz and Nazra tracking tools included?",
    a: "Yes. Madarsah tools include daily sabak, sabqi, and manzil logs, Ustadh evaluations, and parent progress alerts.",
  },
  {
    q: "How long does setup take?",
    a: "Most education groups launch their first campus in under 10 minutes with our guided CSV student import.",
  },
];

export function ActionModal({
  modalType,
  contextLabel,
  onClose,
}: ActionModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [groupName, setGroupName] = useState("");
  const prefersReduced = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setEmail("");
    setGroupName("");
    onClose();
  };

  const title =
    modalType === "login"
      ? "Sign in to Sanad Education Cloud"
      : modalType === "demo"
      ? "Book a live demo"
      : modalType === "faq"
      ? "Frequently asked questions"
      : "Start your 14-day free trial";

  return (
    <AnimatePresence>
      {modalType && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="modal-card"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2 className="modal-title">{title}</h2>
                {contextLabel && modalType !== "faq" && (
                  <p style={{ fontSize: 12, color: "#ff6a13", fontWeight: 600, marginTop: 4 }}>
                    {contextLabel}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close dialog"
                onClick={handleClose}
              >
                ✕
              </button>
            </div>

            {modalType === "faq" ? (
              <div className="faq-list">
                {FAQ_ITEMS.map((item) => (
                  <div key={item.q} className="faq-item">
                    <div className="faq-q">{item.q}</div>
                    <div className="faq-a">{item.a}</div>
                  </div>
                ))}
              </div>
            ) : submitted ? (
              <div>
                <p className="modal-sub">
                  Request received for <strong>{email}</strong>. Our onboarding
                  team has prepared your workspace details.
                </p>
                <button
                  type="button"
                  className="btn btn-orange"
                  style={{ width: "100%" }}
                  onClick={handleClose}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleSubmit}>
                <p className="modal-sub" style={{ marginBottom: 4 }}>
                  {modalType === "login"
                    ? "Enter your administrator email to receive a magic sign-in link."
                    : "No credit card required. Launch your school, college, or madarsah workspace in minutes."}
                </p>
                {modalType !== "login" && (
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Education group or institution name"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                  />
                )}
                <input
                  type="email"
                  required
                  className="modal-input"
                  placeholder="Work email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-orange" style={{ width: "100%", marginTop: 4 }}>
                  {modalType === "login"
                    ? "Send sign-in link"
                    : modalType === "demo"
                    ? "Schedule demo"
                    : "Create free workspace"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
