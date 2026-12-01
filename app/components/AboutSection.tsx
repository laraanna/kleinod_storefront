import {Image} from '@shopify/hydrogen';
import {useTranslation} from 'react-i18next';
import {Link} from '~/components/Link';

const DEFAULT_IMAGE =
  'https://cdn.shopify.com/s/files/1/0808/9255/9695/files/Photo24_25.jpg?v=1796152952';

function getDescriptionParagraphs(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }
  if (typeof value === 'string') return [value];
  return [];
}

type AboutSectionProps = {
  src?: string;
  alt?: string;
  /** When false, the CTA is hidden (e.g. on the about page). Defaults to true. */
  showCta?: boolean;
  ctaTo?: string;
};

export function AboutSection({
  src = DEFAULT_IMAGE,
  alt = 'About Section Image',
  showCta = true,
  ctaTo = '/about',
}: AboutSectionProps) {
  const {t} = useTranslation();
  const description = getDescriptionParagraphs(
    t('about-section.description', {returnObjects: true}),
  );

  return (
    <section className="about-section w-full">
      <div className="flex w-full flex-col-reverse min-[45em]:flex-row">
        <div className="relative aspect-[5/4] w-full overflow-hidden min-[45em]:aspect-[4/5] min-[45em]:w-1/2">
          <Image
            src={src}
            alt={alt}
            aspectRatio="4/5"
            sizes="(min-width: 45em) 50vw, 100vw"
            className="h-full w-full object-cover object-[50%_20%] min-[45em]:object-center"
          />
          {showCta && (
            <Link
              to={ctaTo}
              className="font-cta absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 border-1 border-white p-s text-white min-[45em]:hidden"
            >
              {t('about-section.cta')}
            </Link>
          )}
        </div>
        <div className="flex w-full flex-col justify-center bg-[#F1EFEA] px-l-3xl py-3xl text-fake-black min-[45em]:aspect-[4/5] min-[45em]:w-1/2">
          <p className="font-pre-title mb-xs">{t('about-section.pre-title')}</p>
          <p className="font-header-2-regular mb-l">Lara-Anna Wagner</p>
          <p className="font-body-regular">
            {description.map((paragraph) => (
              <span
                key={paragraph}
                className="mb-xs block min-[45em]:max-w-[90%]"
              >
                {paragraph}
              </span>
            ))}
          </p>
          {showCta && (
            <Link
              to={ctaTo}
              className="font-cta mt-l hidden self-start border-1 border-fake-black p-s min-[45em]:inline-block"
            >
              {t('about-section.cta')}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
