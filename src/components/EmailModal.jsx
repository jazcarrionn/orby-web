// src/components/EmailModal.jsx
const APP_URL = "https://orbyapp.vercel.app";

const EmailModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("modal-backdrop")) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label="Registro exitoso"
      >
        <button
          type="button"
          className="modal-close-circle"
          onClick={onClose}
          aria-label="Cerrar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1E2F5D"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
          </svg>
        </button>

        <h3 className="modal-title">¡Gracias por registrarte!</h3>

        <p className="modal-text">
          Guardamos tu correo para avisarte novedades y actualizaciones. Si
          querés, ya podés abrir <strong>orby</strong> desde la web.
        </p>

        {/* CTA centrado */}
        <div className="modal-actions">
          <a
            className="btn-primary modal-cta"
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir orby en una nueva pestaña"
          >
            <span>Abrir orby ahora</span>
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
          </a>
        </div>
      </div>
    </div>
  );
};

export default EmailModal;