import {Image} from '@shopify/hydrogen';
import {Link} from '~/components/Link';
import ctaArrow from '~/assets/cta-arrow.svg';

type ImageTextCtaProps = {
  src: string;
  alt?: string;
  preTitle: string;
  title: string;
  description: string | string[];
  cta: string;
  ctaTo?: string;
};

function getDescriptionLines(value: string | string[]): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }
  return value ? [value] : [];
}

export function ImageTextCta({
  src,
  alt = '',
  preTitle,
  title,
  description,
  cta,
  ctaTo = '/',
}: ImageTextCtaProps) {
  const descriptionLines = getDescriptionLines(description);

  return (
    <section className="flex w-full flex-col items-stretch bg-offwhite px-l-4xl py-s-l text-fake-black min-[45em]:flex-row min-[45em]:items-center">
      <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden min-[45em]:w-[38%]">
        <Image
          src={src}
          alt={alt}
          aspectRatio="3/2"
          sizes="(min-width: 45em) 38vw, 100vw"
          className="absolute top-0 left-0 h-full w-full object-cover"
        />
      </div>

      <div className="flex w-full flex-col justify-center px-s-l py-l-3xl min-[45em]:min-w-0 min-[45em]:flex-1">
        <p className="font-pre-title mb-xs">{preTitle}</p>
        <p className="font-header-2-regular mb-m">{title}</p>
        <div className="font-body-regular">
          {descriptionLines.map((line) => (
            <p key={line} className="mb-2xs last:mb-0">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="flex w-full shrink-0  px-s-l pb-l min-[45em]:w-auto min-[45em]:justify-end min-[45em]:pb-0">
        <Link
          to={ctaTo}
          target="_blank"
          className="font-pre-title-small inline-flex items-center gap-xs-2xs border-1 border-fake-black p-s text-fake-black"
        >
          {cta}
          <img
            src={ctaArrow}
            alt=""
            width={23}
            height={4}
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
