import {Link} from '~/components/Link';
import {useEffect, useRef, useState} from 'react';
import {Image} from '@shopify/hydrogen';
import useMediaQuery from '../helper/matchMedia';
import ImageSwiper from './ImageSwiper';
import {banner, bannerSideImages} from '~/bannerData';
import {useTranslation} from 'react-i18next';

type BannerCollection = {
  handle: string;
  title: string;
  description?: string | null;
  descriptionHtml?: string | null;
  image?: {
    url: string;
    altText?: string | null;
    width?: number | null;
    height?: number | null;
  } | null;
} | null;

export function BannerLanding({
  bannerCollection,
  carousel = false,
}: {
  bannerCollection?: BannerCollection;
  carousel?: boolean;
}) {
  const [isClient, setIsClient] = useState(false);
  const pinRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<any>(null);
  const sceneRef = useRef<any>(null);
  const isLargeScreen = useMediaQuery('(min-width: 45em)');

  const {t} = useTranslation();

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Add fade-in effect to images after they load
  useEffect(() => {
    if (!isClient) return;

    const handleImageLoad = (e: Event) => {
      const img = e.target as HTMLImageElement;
      if (img) {
        img.classList.add('loaded');
      }
    };

    const setupImageFadeIn = () => {
      const bannerImageElements = document.querySelectorAll<HTMLImageElement>(
        '.banner-landing--products img, .banner-landing--image img',
      );

      bannerImageElements.forEach((img) => {
        if (img.complete) {
          img.classList.add('loaded');
        } else {
          img.addEventListener('load', handleImageLoad);
        }
      });
    };

    // Initial setup
    const timeoutId = setTimeout(setupImageFadeIn, 50);

    // Also set up when products load (using MutationObserver to watch for new images)
    const observer = new MutationObserver(() => {
      setupImageFadeIn();
    });

    if (productRef.current) {
      observer.observe(productRef.current, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
      const bannerImageElements = document.querySelectorAll<HTMLImageElement>(
        '.banner-landing--products img, .banner-landing--image img',
      );
      bannerImageElements.forEach((img) => {
        img.removeEventListener('load', handleImageLoad);
      });
    };
  }, [isClient]);

  useEffect(() => {
    if (!isClient || !isLargeScreen) return;

    const loadScrollMagic = async () => {
      try {
        const ScrollMagic = await import('scrollmagic');
        const controller = new ScrollMagic.Controller();
        controllerRef.current = controller;

        const updateScene = () => {
          if (sceneRef.current) {
            sceneRef.current.destroy(true); // Destroy the existing scene
          }

          const lastProduct =
            productRef.current?.children[
              productRef.current?.children.length - 1
            ];

          if (lastProduct) {
            const lastProductBottom =
              lastProduct.getBoundingClientRect().bottom;
            const scrollContainerTop =
              scrollContainerRef.current?.getBoundingClientRect().top ?? 0;
            const containerHeight =
              scrollContainerRef.current?.clientHeight ?? 0;

            const distanceToBottom = lastProductBottom - scrollContainerTop;
            const duration = Math.max(distanceToBottom - containerHeight, 0);

            sceneRef.current = new ScrollMagic.Scene({
              triggerElement: pinRef.current as HTMLElement,
              triggerHook: 0,
              duration,
            })
              .setPin(pinRef.current as HTMLElement)
              .addTo(controller);
          }
        };

        updateScene();

        const resizeObserver = new ResizeObserver(() => {
          updateScene(); // Re-run the scene update when resizing
        });

        if (scrollContainerRef.current) {
          resizeObserver.observe(scrollContainerRef.current);
        }

        return () => {
          if (sceneRef.current) {
            sceneRef.current.destroy(true);
          }
          if (controller) {
            controller.destroy(true);
          }
          resizeObserver.disconnect();
        };
      } catch (error) {
        console.error('ScrollMagic failed to load:', error);
      }
    };

    loadScrollMagic();
  }, [isClient, isLargeScreen]);

  return (
    <div ref={scrollContainerRef} className="banner-landing--wrapper">
      <div ref={pinRef} className="banner-landing--image">
        {carousel ? (
          <ImageSwiper images={banner} type="BANNER" />
        ) : (
          bannerCollection?.image && (
            <Link
              to={`/collections/${bannerCollection.handle}`}
              className="relative block h-full w-full"
            >
              <Image
                data={bannerCollection.image}
                alt={bannerCollection.image.altText || bannerCollection.title}
                aspectRatio="4/5"
                sizes="100vw"
                loading="eager"
                fetchPriority="high"
                className="relative z-0"
              />
              {(bannerCollection.descriptionHtml ||
                bannerCollection.description) && (
                <div
                  className="banner-landing--description absolute bottom-0 left-0 z-10 flex w-full flex-col items-start gap-xs px-xl py-3xl text-white max-w-[80%]"
                  dangerouslySetInnerHTML={{
                    __html:
                      bannerCollection.descriptionHtml ||
                      `<p>${bannerCollection.description}</p>`,
                  }}
                />
              )}
            </Link>
          )
        )}
      </div>

      <div ref={productRef} className="banner-landing--products">
        {bannerSideImages.map((image, index) => (
          <div key={image.id} className="product-item">
            <Link className="recommended-product" to={image.link}>
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={image.url}
                  alt={image.alt}
                  aspectRatio="4/5"
                  sizes="(min-width: 45em) 50vw, 100vw"
                  width={1500}
                  height={2000}
                  className="absolute top-0 left-0 h-full w-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'low'}
                />

                {index === 0 && image.title && (
                  <div className="cta-headers">
                    <span className="uppercase text-sm">
                      {t('general.discover')}
                    </span>
                    <p className="cta uppercase text-2xl">
                      {image.title.split(' ').map((word) => (
                        <span key={`${image.id}-${word}`}>
                          {word}
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
