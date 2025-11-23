// src/components/EmailModal.jsx
const EmailModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    // si clickeás fuera de la tarjeta, cierra
    if (e.target.classList.contains("modal-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-card">
        {/* Botón de cierre arriba a la derecha */}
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
          Te vamos a avisar por mail cuando Orby esté lista para descargar.
        </p>
      </div>
    </div>
  );
};

export default EmailModal;
