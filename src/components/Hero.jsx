// src/components/Hero.jsx
import bolt from "../assets/hero-bolt.png";   // icono rayo
import smile from "../assets/hero-smile.png"; // icono carita

const Hero = () => {
  const handleScrollToDownload = () => {
    const target = document.getElementById("registro-email");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-inner">
        <div className="hero-title-wrapper">
          <div className="hero-icon-left">
            <img src={bolt} alt="" />
          </div>
          <div className="hero-icon-right">
            <img src={smile} alt="" />
          </div>

          <h1 className="hero-title">
            conectá
            <br />
            y descubrí
          </h1>
        </div>

        <p className="hero-subtitle">
          Una plataforma que te conecta con prestadores de servicios cerca tuyo,
          para que puedas buscar, comparar y reservar turnos de forma simple,
          rápida y confiable.
        </p>

        <div className="hero-cta">
          <button className="btn-primary" onClick={handleScrollToDownload}>
            <span>Registrate para descargar</span>
            <span className="btn-hero-icon">
              {/* flecha derecha */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
