// src/components/Footer.jsx
import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import tiktok from "../assets/tiktok.png";

const Footer = ({ onOpenModal }) => {
  const handleSubmit = (e) => {
    e.preventDefault();

    // acá podrías validar el email o guardarlo
    if (onOpenModal) {
      onOpenModal();       // abre el modal
    }

    e.target.reset();
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-left">
          <h2 className="footer-title">
            conectamos para
            <br />
            resolver más fácil
          </h2>
          <p className="footer-text">
            Dejanos tu correo y te mandamos el link para descargar la app.
            Sumate y descubrí una nueva forma de resolver lo cotidiano.
          </p>

          <form className="footer-form" onSubmit={handleSubmit}>
            <div className="footer-input-wrapper">
              <input
                id="registro-email"
                type="email"
                required
                placeholder="Ingresá tu email"
                className="footer-input"
              />
              <button type="submit" className="footer-submit">
                Enviar
              </button>
            </div>
          </form>
        </div>

        {/* columnas derecha */}
        <div className="footer-right">
          <div className="footer-column">
            <h4 className="footer-column-title">Secciones</h4>
            <button
              className="footer-link"
              type="button"
              onClick={() =>
                document
                  .getElementById("inicio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Inicio
            </button>
            <button
              className="footer-link"
              type="button"
              onClick={() =>
                document
                  .getElementById("sobre-app")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Sobre la app
            </button>
            <button
              className="footer-link"
              type="button"
              onClick={() =>
                document
                  .getElementById("faq")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Preguntas
            </button>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">Ayuda</h4>
            <button
              className="footer-link"
              type="button"
              onClick={() =>
                document
                  .getElementById("faq")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Preguntas frecuentes
            </button>
            <span className="footer-link">Cómo funciona</span>
            <span className="footer-link">Soporte</span>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">Acerca de</h4>
            <span className="footer-link">Opiniones</span>
            <span className="footer-link">Blog</span>
            <span className="footer-link">Novedades</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">
          © 2025 Orby. Todos los derechos reservados
        </span>

        <div className="footer-bottom-right">
          <div className="footer-legal">
            <a href="#" className="footer-legal-link">
              Términos y condiciones
            </a>
            <span className="footer-legal-sep">·</span>
            <a href="#" className="footer-legal-link">
              Política de privacidad
            </a>
          </div>

          <div className="footer-social">
            <a href="#" aria-label="Instagram" className="footer-social-btn">
              <img src={instagram} alt="" />
            </a>
            <a href="#" aria-label="Facebook" className="footer-social-btn">
              <img src={facebook} alt="" />
            </a>
            <a href="#" aria-label="TikTok" className="footer-social-btn">
              <img src={tiktok} alt="" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
