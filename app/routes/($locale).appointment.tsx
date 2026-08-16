import {type MetaFunction} from '@remix-run/react';
import {useTranslation} from 'react-i18next';
import {ImageOverlaySection} from '~/components/ImageOverlaySection';
import {NewsletterSection} from '~/components/NewsletterSection';
import {TextHeader} from '~/components/TextHeader';

export const meta: MetaFunction = () => {
  return [{title: 'Atelier Kleinod | Appointment'}];
};

export default function Appointment() {
  const {t} = useTranslation();

  return (
    <div className="bg-offwhite">
        <TextHeader
        preTitle={t('appointment.text-header.pre-title')}
        title={t('appointment.text-header.title')}
        description={t('appointment.text-header.description')}
      />
      <ImageOverlaySection
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/image_overlay_appointments.jpg?v=1786886144"
        alt="Appointments"
      />
      <ImageOverlaySection
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/overlay_image_drawings.jpg?v=1786725772"
        text={t('image-overlay-drawing.text')}
        alt={t('image-overlay-drawing.alt')}
        cta={t('image-overlay-drawing.cta')}
      />
      <NewsletterSection />
    </div>
  );
}
