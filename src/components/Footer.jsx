// src/components/Footer.jsx
import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import tiktok from "../assets/tiktok.png";

const Footer = ({ onOpenModal }) => {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (onOpenModal) {
      onOpenModal(); // abre el modal
    }

    e.target.reset();
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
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
                name="email"
                type="email"
                required
                placeholder="Ingresá tu email"
                className="footer-input"
                aria-label="Ingresá tu email para recibir el link de descarga"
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
            <h3 className="footer-column-title">Secciones</h3>

            <button
              className="footer-link"
              type="button"
              onClick={() => scrollToId("inicio")}
            >
              Inicio
            </button>

            <button
              className="footer-link"
              type="button"
              onClick={() => scrollToId("sobre-app")}
            >
              Sobre la app
            </button>

            <button
              className="footer-link"
              type="button"
              onClick={() => scrollToId("preguntas")}
            >
              Preguntas
            </button>
          </div>

          <div className="footer-column">
            <h3 className="footer-column-title">Ayuda</h3>

            <button
              className="footer-link"
              type="button"
              onClick={() => scrollToId("preguntas")}
            >
              Preguntas frecuentes
            </button>

            <button
              className="footer-link"
              type="button"
              onClick={() => scrollToId("como-funciona")}
            >
              Cómo funciona
            </button>

            {/* ✅ antes era <span>, ahora es interactivo */}
            <button className="footer-link" type="button">
              Soporte
            </button>
          </div>

          <div className="footer-column">
            <h3 className="footer-column-title">Acerca de</h3>

            {/* ✅ antes eran <span>, ahora son interactivos */}
            <button className="footer-link" type="button">
              Opiniones
            </button>
            <button className="footer-link" type="button">
              Blog
            </button>
            <button className="footer-link" type="button">
              Novedades
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">
          © 2025 orby. Todos los derechos reservados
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
