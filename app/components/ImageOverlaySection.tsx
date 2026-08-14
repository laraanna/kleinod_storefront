import {Image} from '@shopify/hydrogen';
import {Trans} from 'react-i18next';
import {Link} from '~/components/Link';
import ctaArrow from '~/assets/cta-arrow.svg';

type ImageOverlaySectionProps = {
  src: string;
  text: string;
  alt?: string;
  cta?: string;
  ctaTo?: string;
};

export function ImageOverlaySection({
  src,
  text,
  alt = '',
  cta,
  ctaTo,
}: ImageOverlaySectionProps) {
  return (
    <section className="relative aspect-[5/4] w-full overflow-hidden min-[45em]:aspect-auto min-[45em]:h-screen">
      <Image
        src={src}
        alt={alt}
        sizes="100vw"
        width={2400}
        height={3000}
        className="h-full w-full object-cover"
      />
      <div className="absolute top-0 left-0 z-[1] h-full w-full bg-bg-black/20" />
      <div className="absolute left-1/2 top-1/2 z-10 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center px-m text-center text-white">
        <p className="font-header-2-regular">
          <Trans
            defaults={text}
            components={{italic: <em className="italic" />}}
          />
        </p>
        {cta && (
          <Link
            to={ctaTo || '/commission'}
            className="font-cta mt-l inline-flex items-center gap-2xs text-white"
          >
            {cta}
            <img
              src={ctaArrow}
              alt=""
              width={23}
              height={4}
              aria-hidden="true"
              className="brightness-0 invert"
            />
          </Link>
        )}
      </div>
    </section>
  );
}
