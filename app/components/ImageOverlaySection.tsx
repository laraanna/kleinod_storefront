import {Image} from '@shopify/hydrogen';
import {Trans} from 'react-i18next';
import {Link} from '~/components/Link';
import ctaArrow from '~/assets/cta-arrow.svg';

export type ImageOverlayPanel = {
  src: string;
  text?: string;
  alt?: string;
  cta?: string;
  ctaTo?: string;
  /** CSS object-position value, e.g. "center 65%" */
  objectPosition?: string;
};

type ImageOverlaySectionProps =
  | (ImageOverlayPanel & {items?: never})
  | {
      items: ImageOverlayPanel[];
      src?: never;
      text?: never;
      alt?: never;
      cta?: never;
      ctaTo?: never;
      objectPosition?: never;
    };

function OverlayPanel({
  src,
  text,
  alt = '',
  cta,
  ctaTo,
  objectPosition,
  sizes,
}: ImageOverlayPanel & {sizes: string}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        width={2400}
        height={3000}
        className="h-full w-full object-cover"
        style={objectPosition ? {objectPosition} : undefined}
      />
      <div className="absolute top-0 left-0 z-[1] h-full w-full bg-bg-black/20" />
      {(text || cta) && (
        <div className="absolute left-1/2 top-1/2 z-10 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center px-m text-center text-white">
          {text && (
            <p className="font-header-2-regular">
              <Trans
                defaults={text}
                components={{italic: <em className="italic" />}}
              />
            </p>
          )}
          {cta && (
            <Link
              to={ctaTo || '/commission'}
              className="font-cta mt-l inline-flex items-center gap-2xs text-white"
            >
              {cta}
              <img
                src={ctaArrow}
                alt=""
                aria-hidden="true"
                className="brightness-0 invert w-xl"
              />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export function ImageOverlaySection(props: ImageOverlaySectionProps) {
  const panels: ImageOverlayPanel[] =
    'items' in props && props.items
      ? props.items
      : [props as ImageOverlayPanel];

  const isSplit = panels.length > 1;

  return (
    <section
      className={
        isSplit
          ? 'flex w-full flex-col overflow-hidden min-[45em]:h-screen min-[45em]:flex-row'
          : 'relative aspect-[5/4] w-full overflow-hidden min-[45em]:aspect-auto min-[45em]:h-screen'
      }
    >
      {panels.map((panel) => (
        <div
          key={`${panel.src}-${panel.text ?? panel.cta ?? panel.alt}`}
          className={
            isSplit
              ? 'relative aspect-[5/4] w-full overflow-hidden min-[45em]:aspect-auto min-[45em]:h-full min-[45em]:w-1/2'
              : 'relative h-full w-full'
          }
        >
          <OverlayPanel
            {...panel}
            sizes={isSplit ? '(min-width: 45em) 50vw, 100vw' : '100vw'}
          />
        </div>
      ))}
    </section>
  );
}
