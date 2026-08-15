import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';

const CONTACT_EMAIL = 'hello@kleinod-atelier.com';
const CONTACT_PHONE_DISPLAY = '+33 7 79 28 39 90';
const CONTACT_PHONE_TEL = '+33779283990';

export function ContactModal() {
  const {t} = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('contactModalDismissed');
    if (!dismissed) setIsOpen(true);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('contactModalDismissed', 'true');
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="contact-modal-title"
      className="fixed bottom-m right-m z-[1200] w-6xl bg-fake-black p-m text-offwhite shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
    >
      <button
        type="button"
        onClick={handleClose}
        className="absolute top-xs right-xs cursor-pointer font-body-regular leading-none"
        aria-label={t('contact-modal.close')}
      >
        &times;
      </button>
      <p id="contact-modal-title" className="font-body-serif mb-m mt-xs">
        {t('contact-modal.title')}
      </p>
      <a
        href={`tel:${CONTACT_PHONE_TEL}`}
        className="font-body-regular-small block "
      >
        {CONTACT_PHONE_DISPLAY}
      </a>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="font-body-regular-small mt-2xs block"
      >
        {CONTACT_EMAIL}
      </a>
    </div>
  );
}
