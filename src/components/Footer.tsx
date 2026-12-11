import React from "react";
import { useReducedMotion } from "framer-motion";
import { FOOTER_COLUMNS } from "../data/landingData";
import { ModalType } from "./Navbar";

interface FooterProps {
  onOpenModal: (modal: ModalType, context?: string) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const prefersReduced = useReducedMotion();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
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
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top">
          <div>
            <a
              href="#hero"
              className="brand-link"
              onClick={(e) => handleLinkClick(e, "#hero")}
            >
              <span className="brand-mark">S</span>
              <span className="brand-text-group">
                <span className="brand-name">Sanad</span>
                <span className="brand-sub">Education Cloud</span>
              </span>
            </a>
            <p className="footer-tagline">
              School, college, and madarsah management for education groups.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="footer-col-title">{col.heading}</h3>
              <ul className="footer-col-links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="footer-link"
                      onClick={(e) => handleLinkClick(e, link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sanad Education Cloud. All rights reserved.</span>
          <span>Built for Schools, Colleges &amp; Madarsahs</span>
        </div>
      </div>
    </footer>
  );
}
