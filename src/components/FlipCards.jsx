import { useState } from "react";

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 12H5" />
    <path d="M11 6L5 12l6 6" />
  </svg>
);

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#A0B8E1"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

const FlipCards = () => {
  const [userFlipped, setUserFlipped] = useState(false);
  const [providerFlipped, setProviderFlipped] = useState(false);

  return (
    <section className="cards-section fade-section fade-delay-1" id="como-funciona">
      {/* ✅ h2 para jerarquía semántica (sin tocar diseño) */}
      <h2 className="sr-only">Cómo funciona orby</h2>

      <div className="cards-grid">
        {/* TARJETA USUARIO */}
        <div className="flip-card">
          <div className={"flip-card-inner " + (userFlipped ? "is-flipped" : "")}>
            {/* Frente */}
            <div className="flip-face card-front">
              <div>
                <h3 className="card-front-title">
                  quiero <span>contratar</span>
                  <br />
                  un servicio
                </h3>
              </div>

              <div className="card-front-bottom">
                <p className="card-front-text">
                  Encontrá prestadores cerca tuyo y resolvé lo que necesitás sin
                  vueltas.
                </p>
                <button
                  type="button"
                  className="card-circle-btn"
                  onClick={() => setUserFlipped(true)}
                  aria-label="Ver más sobre cómo funciona para usuarios"
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            {/* Dorso */}
            <div className="flip-face card-back">
              <div className="card-back-content">
                <h3 className="card-back-title">
                  ¿qué puedo hacer
                  <br />
                  como usuario?
                </h3>

                <ul className="card-back-list">
                  <li>
                    <CheckIcon />
                    <span>Buscar servicios por categoría y zona.</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Comparar por reseñas y experiencia.</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Reservar día y horario desde la app.</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Guardar tus prestadores de confianza.</span>
                  </li>
                </ul>
              </div>

              <div className="card-back-bottom">
                <button
                  type="button"
                  className="card-circle-btn"
                  onClick={() => setUserFlipped(false)}
                  aria-label="Volver a la vista principal de la tarjeta de usuario"
                >
                  <ArrowLeftIcon />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* TARJETA PRESTADOR */}
        <div className="flip-card">
          <div
            className={"flip-card-inner " + (providerFlipped ? "is-flipped" : "")}
          >
            {/* Frente */}
            <div className="flip-face card-front">
              <div>
                <h3 className="card-front-title">
                  quiero <span>ofrecer</span>
                  <br />
                  mis servicios
                </h3>
              </div>

              <div className="card-front-bottom">
                <p className="card-front-text">
                  Mostrá lo que hacés y llegá a más clientes de tu zona.
                </p>
                <button
                  type="button"
                  className="card-circle-btn"
                  onClick={() => setProviderFlipped(true)}
                  aria-label="Ver más sobre cómo funciona para prestadores"
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            {/* Dorso */}
            <div className="flip-face card-back">
              <div className="card-back-content">
                <h3 className="card-back-title">
                  ¿qué puedo hacer
                  <br />
                  como prestador?
                </h3>

                <ul className="card-back-list">
                  <li>
                    <CheckIcon />
                    <span>Crear tu perfil profesional.</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Mostrar tus servicios, zona y precios.</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Gestionar tu agenda y reservas.</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Sumar reseñas y ganar visibilidad.</span>
                  </li>
                </ul>
              </div>

              <div className="card-back-bottom">
                <button
                  type="button"
                  className="card-circle-btn"
                  onClick={() => setProviderFlipped(false)}
                  aria-label="Volver a la vista principal de la tarjeta de prestador"
                >
                  <ArrowLeftIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlipCards;
