import {Image} from '@shopify/hydrogen';
import {type MetaFunction} from '@remix-run/react';
import {useTranslation} from 'react-i18next';
import {AboutSection} from '~/components/AboutSection';
import {ImageOverlaySection} from '~/components/ImageOverlaySection';
import {ImageTextZigzag} from '~/components/ImageTextZigzag';
import {InsigniaSection} from '~/components/InsigniaSection';
import {NewsletterSection} from '~/components/NewsletterSection';
import {TextHeader} from '~/components/TextHeader';

export const meta: MetaFunction = () => {
  return [{title: `Atelier Kleinod | About`}];
};

const MAIN_IMAGES = [
  {
    src: 'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/image_177.jpg?v=1796153159',
    alt: 'Atelier Kleinod workshop',
  },
  {
    src: 'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/overlay_image_custom_work.jpg?v=1786799006',
    alt: 'Atelier Kleinod workbench',
  },
  {
    src: 'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/IMG_0965-2.jpg?v=1796153120',
    alt: 'Atelier Kleinod process',
  },
];

const ZIGZAG_IMAGES = [
  'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/overlay_image_custom_work.jpg?v=1786799006',
  'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/image_177.jpg?v=1796153159',
  'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/appointment_online.jpg?v=1786903982',
];

function getZigzagItems(value: unknown): Array<{
  title: string;
  description: string;
  alt?: string;
}> {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is {title: string; description: string; alt?: string} =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as {title?: unknown}).title === 'string' &&
      typeof (item as {description?: unknown}).description === 'string',
  );
}

export default function About() {
  const {t} = useTranslation();
  const zigzagCopy = getZigzagItems(
    t('about.zigzag.items', {returnObjects: true}),
  );

  return (
    <div className="bg-offwhite">
      <TextHeader
        preTitle={t('about.text-header.pre-title')}
        title={t('about.text-header.title')}
        description={t('about.text-header.description')}
      />
      <section className="grid w-full grid-cols-1 gap-s px-l-3xl min-[45em]:grid-cols-3">
        {MAIN_IMAGES.map((image) => (
          <div
            key={image.src}
            className="relative aspect-[5/4] w-full overflow-hidden min-[45em]:aspect-[4/5]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              aspectRatio="4/5"
              sizes="(min-width: 45em) 33vw, 100vw"
              className="absolute top-0 left-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </section>
      <section className="px-l-3xl py-3xl text-fake-black">
        <div className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
          <h2 className="font-header-2-regular mb-m">{t('about.title')}</h2>
          <div className="font-body-regular flex flex-col gap-m">
            <p>{t('about.paragraph-1')}</p>
            <p>{t('about.paragraph-2')}</p>
            <p>{t('about.paragraph-3')}</p>
          </div>
        </div>
      </section>
      <AboutSection showCta={false} />
      <div className="mt-4xl">
        <ImageTextZigzag
          items={zigzagCopy.map((item, index) => ({
            ...item,
            src: ZIGZAG_IMAGES[index] || ZIGZAG_IMAGES[0],
          }))}
        />
      </div>
      <InsigniaSection
        title={t('about.insignia.title')}
        description={t('about.insignia.description')}
      />
      <ImageOverlaySection
        src="https://cdn.shopify.com/s/files/1/0808/9255/9695/files/analog_atelier.jpg?v=1786906862"
        alt="Appointments"
        objectPosition="center 70%"
      />
      <NewsletterSection />
    </div>
  );
}
