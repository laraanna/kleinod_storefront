import {type MetaFunction} from '@remix-run/react';
import {useTranslation} from 'react-i18next';
import {ImageOverlaySection} from '~/components/ImageOverlaySection';
import {NewsletterSection} from '~/components/NewsletterSection';
import {TextHeader} from '~/components/TextHeader';
import {ImageTextCta} from '~/components/ImageTextCta';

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
      <div className="py-l-3xl">
      <ImageTextCta
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/appointment_online.jpg?v=1786903982"
        alt={t('appointment.online.alt')}
        preTitle={t('appointment.online.pre-title')}
        title={t('appointment.online.title')}
        description={t('appointment.online.description')}
        cta={t('appointment.online.cta')}
        ctaTo="https://calendly.com/hello-kleinod-atelier/30min"
      />
      <ImageTextCta
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/appointment_vienna.jpg?v=1786903982"
        alt={t('appointment.vienna.alt')}
        preTitle={t('appointment.vienna.pre-title')}
        title={t('appointment.vienna.title')}
        description={
          t('appointment.vienna.description', {returnObjects: true}) as
            | string
            | string[]
        }
        cta={t('appointment.vienna.cta')}
        ctaTo="https://calendly.com/hello-kleinod-atelier/vienna"
      />
      <ImageTextCta
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/appointment_paris.jpg?v=1786903981"
        alt={t('appointment.paris.alt')}
        preTitle={t('appointment.paris.pre-title')}
        title={t('appointment.paris.title')}
        description={
          t('appointment.paris.description', {returnObjects: true}) as
            | string
            | string[]
        }
        cta={t('appointment.paris.cta')}
        ctaTo="https://calendly.com/hello-kleinod-atelier/paris"
      />
            <p className="font-body-serif px-l-4xl text-bg-black">Appointments typically run 30–45 minutes, are free of charge and a confirmation with all details follows by email.</p>

      </div>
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
