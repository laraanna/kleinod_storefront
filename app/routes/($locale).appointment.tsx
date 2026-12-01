import {type MetaFunction} from '@remix-run/react';
import {useTranslation} from 'react-i18next';
import {ImageOverlaySection} from '~/components/ImageOverlaySection';
import {NewsletterSection} from '~/components/NewsletterSection';
import {TextHeader} from '~/components/TextHeader';
import {ImageTextCta} from '~/components/ImageTextCta';
import {ImageCardGrid} from '~/components/ImageCardGrid';
import {ImageAccordionSplit} from '~/components/ImageAccordionSplit';
import ctaArrow from '~/assets/cta-arrow.svg';

export const meta: MetaFunction = () => {
  return [{title: 'Atelier Kleinod | Appointment'}];
};

export default function Appointment() {
  const {t} = useTranslation();
  const faqItems = t('appointment.faq.items', {returnObjects: true}) as Array<{
    'pre-title': string;
    description: string;
  }>;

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
          id="showroom-vienna"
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
        <p className="font-body-serif px-l-4xl text-bg-black">
          {t('appointment.includes.note')}
        </p>
      </div>
      <div className="pb-4xl px-xl-2xl">
        <h2 className="font-header-2-regular mb-xl text-fake-black">
          {t('appointment.includes.title')}
        </h2>
        <ImageCardGrid
          items={[
            {
              src: 'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/overlay_image_showroom.jpg?v=1786799007',
              alt: t('appointment.includes.items.collection.alt'),
              title: t('appointment.includes.items.collection.title'),
              description: t('appointment.includes.items.collection.description'),
            },
            {
              src: 'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/appointment_drawer_detail.jpg?v=1786905757',
              alt: t('appointment.includes.items.guidance.alt'),
              title: t('appointment.includes.items.guidance.title'),
              description: t('appointment.includes.items.guidance.description'),
            },
            {
              src: 'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/overlay_image_custom_work.jpg?v=1786799006',
              alt: t('appointment.includes.items.bespoke.alt'),
              title: t('appointment.includes.items.bespoke.title'),
              description: t('appointment.includes.items.bespoke.description'),
            },
          ]}
        />
        <div className="mt-3xl flex justify-center">
          <a
            href="https://calendly.com/hello-kleinod-atelier"
            target="_blank"
            rel="noopener noreferrer"
            className="font-pre-title-small inline-flex items-center gap-xs-2xs border-1 border-fake-black p-s text-fake-black"
          >
            {t('appointment.book-cta')}
            <img
              src={ctaArrow}
              alt=""
              width={23}
              height={4}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
      <ImageAccordionSplit
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/analog_atelier.jpg?v=1786906862"
        alt={t('appointment.faq.alt')}
        title={t('appointment.faq.title')}
        items={
          Array.isArray(faqItems)
            ? faqItems.map((item) => ({
                preTitle: item['pre-title'],
                description: item.description,
              }))
            : []
        }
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
