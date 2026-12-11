import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

export type ModalType = "trial" | "demo" | "login" | "faq" | null;

interface NavbarProps {
  onOpenModal: (modal: ModalType, context?: string) => void;
}

const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (href === "#faq") {
      onOpenModal("faq");
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <motion.header
      className="navbar-wrapper"
      initial={prefersReduced ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
    >
      <div className="container navbar-inner">
        <a
          href="#hero"
          className="brand-link"
          onClick={(e) => handleNavClick(e, "#hero")}
        >
          <motion.span
            className="brand-mark"
            whileHover={prefersReduced ? undefined : { scale: 1.06, rotate: -3 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
          >
            S
          </motion.span>
          <span className="brand-text-group">
            <span className="brand-name">Sanad</span>
            <span className="brand-sub">Education Cloud</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              className="nav-link"
              onClick={(e) => handleNavClick(e, item.href)}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              transition={{ duration: 0.18 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="nav-actions">
          <motion.button
            type="button"
            className="btn btn-outline-dark"
            onClick={() => onOpenModal("login")}
            whileHover={prefersReduced ? undefined : { y: -1 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          >
            Login
          </motion.button>
          <motion.button
            type="button"
            className="btn btn-orange"
            onClick={() => onOpenModal("trial", "14-Day Free Trial")}
            whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          >
            Get started
          </motion.button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="mobile-drawer-link"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mobile-drawer-actions">
              <button
                type="button"
                className="btn btn-outline-dark"
                style={{ flex: 1 }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("login");
                }}
              >
                Login
              </button>
              <button
                type="button"
                className="btn btn-orange"
                style={{ flex: 1 }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("trial", "14-Day Free Trial");
                }}
              >
                Get started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
