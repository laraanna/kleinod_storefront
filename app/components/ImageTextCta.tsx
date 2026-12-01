import {Image} from '@shopify/hydrogen';
import {Link} from '~/components/Link';
import ctaArrow from '~/assets/cta-arrow.svg';

type ImageTextCtaProps = {
  id?: string;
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
  id,
  src,
  alt = '',
  preTitle,
  title,
  description,
  cta,
  ctaTo = '/',
}: ImageTextCtaProps) {
  const descriptionLines = getDescriptionLines(description);

  const ctaLink = (className: string) => (
    <Link
      to={ctaTo}
      target="_blank"
      className={`font-pre-title-small inline-flex items-center gap-xs-2xs border-1 p-s ${className}`}
    >
      {cta}
      <img src={ctaArrow} alt="" width={23} height={4} aria-hidden="true" />
    </Link>
  );

  return (
    <section
      id={id}
      className="flex w-full scroll-mt-[calc(var(--header-height)+var(--top-bar-height))] flex-col-reverse items-stretch bg-offwhite py-s-l text-fake-black min-[45em]:flex-row min-[45em]:items-center min-[45em]:px-l-4xl"
    >
      <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden min-[45em]:w-[38%]">
        <Image
          src={src}
          alt={alt}
          aspectRatio="3/2"
          sizes="(min-width: 45em) 38vw, 100vw"
          className="absolute top-0 left-0 h-full w-full object-cover brightness-[0.8] min-[45em]:brightness-100"
        />
        {ctaLink(
          'absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 border-offwhite text-offwhite min-[45em]:hidden',
        )}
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

      <div className="hidden shrink-0 px-s-l min-[45em]:flex min-[45em]:w-auto min-[45em]:justify-end">
        {ctaLink('border-fake-black text-fake-black')}
      </div>
    </section>
  );
}
