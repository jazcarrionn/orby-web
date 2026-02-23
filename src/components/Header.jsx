// src/components/Header.jsx
import { useEffect, useState } from "react";
import logo from "../assets/orby-logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="header-shell">
        <div className="header">
          {/* Logo */}
          <button
            type="button"
            className="header-logo"
            onClick={(e) => handleNavClick(e, "inicio")}
            aria-label="Ir al inicio"
          >
            <img src={logo} alt="orby" />
          </button>

          {/* NAV DESKTOP */}
          <nav className="header-nav" aria-label="Navegación principal">
            <a
              href="#inicio"
              className="nav-link"
              onClick={(e) => handleNavClick(e, "inicio")}
            >
              Inicio
            </a>
            <a
              href="#sobre-app"
              className="nav-link"
              onClick={(e) => handleNavClick(e, "sobre-app")}
            >
              Sobre la app
            </a>
            <a
              href="#preguntas"
              className="nav-link"
              onClick={(e) => handleNavClick(e, "preguntas")}
            >
              Preguntas frecuentes
            </a>
          </nav>

          {/* CTA DESKTOP */}
          <a
            className="header-cta"
            href="https://orbyapp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir orby en una nueva pestaña"
          >
            Descargar
          </a>

          {/* BURGER MOBILE */}
          <button
            type="button"
            className={`burger ${menuOpen ? "burger--open" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* ===== DRAWER LATERAL MOBILE ===== */}
      <div
        className={`mobile-drawer-overlay ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
          <nav className="mobile-drawer-links" aria-label="Menú móvil">
            {/* Inicio */}
            <button
              type="button"
              className="mobile-link"
              onClick={(e) => handleNavClick(e, "inicio")}
            >
              <span className="mobile-link-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 11l9-7 9 7" />
                  <path d="M5 12v8h14v-8" />
                </svg>
              </span>
              <span className="mobile-link-label">Inicio</span>
            </button>

            {/* Sobre la app */}
            <button
              type="button"
              className="mobile-link"
              onClick={(e) => handleNavClick(e, "sobre-app")}
            >
              <span className="mobile-link-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <line x1="12" y1="8" x2="12" y2="8" />
                  <line x1="12" y1="11" x2="12" y2="16" />
                </svg>
              </span>
              <span className="mobile-link-label">Sobre la app</span>
            </button>

            {/* Preguntas frecuentes */}
            <button
              type="button"
              className="mobile-link"
              onClick={(e) => handleNavClick(e, "preguntas")}
            >
              <span className="mobile-link-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 9a2.5 2.5 0 0 1 4.5 1.5c0 1.5-1.5 2-2.1 2.3" />
                  <line x1="12" y1="16" x2="12" y2="16" />
                </svg>
              </span>
              <span className="mobile-link-label">Preguntas frecuentes</span>
            </button>
          </nav>

          <a
            className="mobile-cta"
            href="https://orbyapp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir orby en una nueva pestaña"
          >
            Descargar
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
