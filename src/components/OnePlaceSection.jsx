import bannerDesktop from "../assets/banner.png";
import bannerMobile from "../assets/banner-mobile.png";

const OnePlaceSection = () => {
  return (
    <section className="oneplace-section fade-section fade-delay-2" id="sobre-app">
      <div className="oneplace-inner">
        <h2 className="oneplace-title">todo en un solo lugar</h2>

        <div className="oneplace-divider" />

        <p className="oneplace-text">
          Creamos <strong>orby</strong> para que puedas hacer todo desde el{" "}
          mismo espacio: descubrir servicios, mostrar lo que hacés, organizar
          turnos y seguir tus reservas sin perderte entre mil plataformas distintas.
        </p>

        {/* ✅ wrapper para centrar el botón */}
        <div className="oneplace-cta-wrap">
          <button className="btn-primary oneplace-cta" type="button">
            <span>Explorar la experiencia</span>
            <span className="btn-hero-icon" aria-hidden="true">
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

        <div className="oneplace-banner">
          <picture>
            <source srcSet={bannerMobile} media="(max-width: 768px)" />
            <img
              src={bannerDesktop}
              alt="Vista previa de la app orby"
              className="oneplace-banner-img"
            />
          </picture>
        </div>
      </div>
    </section>
  );
};

export default OnePlaceSection;