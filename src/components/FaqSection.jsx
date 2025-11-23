import { useState } from "react";

const faqs = [
  {
    question: "¿Cómo me registro por primera vez?",
    answer:
      "Descargás la app, elegís tu rol y creás tu cuenta con mail y contraseña: contratar servicios u ofrecerlos. Después completás algunos datos básicos y ya podés empezar a usar la plataforma.",
  },
  {
    question: "¿Está disponible en todo el país?",
    answer:
      "Por ahora Orby funciona en Vicente López, con foco en conectar vecinos de la zona. La idea es ir sumando nuevas áreas de manera gradual a medida que la comunidad crezca.",
  },
  {
    question: "¿Cómo cancelo o modifico una solicitud?",
    answer:
      "Desde la sección de tus turnos podés ver el detalle de cada reserva y, según las condiciones del prestador, cancelarla o reprogramarla seleccionando un nuevo día y horario disponible.",
  },
  {
    question: "¿Cómo reporto un problema?",
    answer:
      "Si tuviste un inconveniente con un servicio o con la app, podés reportarlo desde el detalle del turno o desde la sección de ayuda. Nuestro equipo revisa cada caso para dar seguimiento y mejorar la experiencia.",
  },
];

const ArrowIcon = ({ open }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.2s ease",
    }}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      className="faq-section fade-section fade-delay-3"
      id="preguntas"
    >
      <div className="faq-inner">
        {/* Izquierda */}
        <div className="faq-left">
          <div className="faq-pill">
            <span className="faq-pill-icon">?</span>
            <span>Resolvemos tus dudas</span>
          </div>

          <h2 className="faq-title">
            preguntas
            <br />
            frecuentes
          </h2>

          <p className="faq-text">
            Acá respondemos las dudas más comunes sobre cómo usar{" "}
            <strong>Orby</strong>, tanto si querés contratar un servicio como si
            ofrecés lo que hacés.
          </p>
        </div>

        {/* Derecha */}
        <div className="faq-right">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={"faq-item" + (isOpen ? " faq-item--open" : "")}
              >
                <button
                  type="button"
                  className="faq-header"
                  onClick={() => handleToggle(index)}
                >
                  <div className="faq-question">{item.question}</div>
                  <div className="faq-icon-circle">
                    <ArrowIcon open={isOpen} />
                  </div>
                </button>

                <div
                  className={
                    "faq-answer-wrapper" +
                    (isOpen ? " faq-answer-wrapper--open" : "")
                  }
                >
                  <div className="faq-answer">{item.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
