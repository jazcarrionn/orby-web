// src/App.jsx
import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import FlipCards from "./components/FlipCards.jsx";
import OnePlaceSection from "./components/OnePlaceSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import Footer from "./components/Footer.jsx";
import BackToTopButton from "./components/BackToTopButton.jsx";
import EmailModal from "./components/EmailModal.jsx";

function App() {
  // === Estado para el modal de email ===
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const openEmailModal = () => setIsEmailModalOpen(true);
  const closeEmailModal = () => setIsEmailModalOpen(false);

  // === Animaciones de aparición al hacer scroll ===
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-section");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Header />

      <main>
        <Hero />
        <FlipCards />
        <OnePlaceSection />
        <FaqSection />
      </main>

      {/* Footer recibe la función para abrir el modal */}
      <Footer onOpenModal={openEmailModal} />

      {/* Modal de confirmación de registro */}
      <EmailModal isOpen={isEmailModalOpen} onClose={closeEmailModal} />

      <BackToTopButton />
    </div>
  );
}

export default App;
