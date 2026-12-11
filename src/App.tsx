import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ActionModal } from "./components/ActionModal";
import { CtaSection } from "./components/CtaSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { ModalType, Navbar } from "./components/Navbar";
import { PricingSection } from "./components/PricingSection";
import { StepsSection } from "./components/StepsSection";
import { TrustBar } from "./components/TrustBar";

export function App() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [modalContext, setModalContext] = useState<string | undefined>(undefined);

  const handleOpenModal = (modal: ModalType, context?: string) => {
    setActiveModal(modal);
    setModalContext(context);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <Navbar onOpenModal={handleOpenModal} />
        <main>
          <Hero onOpenModal={handleOpenModal} />
          <TrustBar />
          <FeaturesSection />
          <StepsSection />
          <PricingSection onOpenModal={handleOpenModal} />
          <CtaSection onOpenModal={handleOpenModal} />
        </main>
        <Footer onOpenModal={handleOpenModal} />
        <ActionModal
          modalType={activeModal}
          contextLabel={modalContext}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
