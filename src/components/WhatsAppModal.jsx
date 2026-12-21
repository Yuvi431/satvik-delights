import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_CONTACTS } from '../utils/whatsappEnquiry';

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm5.79 14.07c-.24.68-1.42 1.31-1.95 1.39-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

export { WhatsAppIcon };

export default function WhatsAppModal({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) closeBtnRef.current.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="wa-modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="wa-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="wa-modal-header">
          <div className="wa-modal-title-wrap">
            <span className="wa-modal-icon" aria-hidden="true">
              <WhatsAppIcon size={22} />
            </span>
            <div>
              <h2 id="wa-modal-title">Choose WhatsApp Number</h2>
              <p>Select either number to start a direct chat.</p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="wa-modal-close"
            onClick={onClose}
            aria-label="Close WhatsApp popup"
          >
            <X size={20} />
          </button>
        </div>

        <div className="wa-modal-options">
          {WHATSAPP_CONTACTS.map((contact) => (
            <a
              key={contact.id}
              href={contact.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-modal-option"
              onClick={onClose}
            >
              <span className="wa-modal-option-icon" aria-hidden="true">
                <WhatsAppIcon size={24} />
              </span>
              <span className="wa-modal-option-info">
                <span className="wa-modal-option-label">{contact.optionLabel}</span>
                <span className="wa-modal-option-number">{contact.display}</span>
                <span className="wa-modal-option-owner">
                  {contact.owner} • {contact.role}
                </span>
              </span>
              <ArrowUpRight className="wa-modal-option-arrow" size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
