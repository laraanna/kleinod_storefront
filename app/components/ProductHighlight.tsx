import {useEffect, useRef} from 'react';
import {Image} from '@shopify/hydrogen';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';
import {Link} from '~/components/Link';
import ctaArrow from '~/assets/cta-arrow.svg';

type HighlightProduct = {
  id: string;
  title: string;
  handle: string;
  priceRange: {
    minVariantPrice: MoneyV2;
  };
  images: {
    nodes: Array<{
      id?: string | null;
      url: string;
      altText?: string | null;
      width?: number | null;
      height?: number | null;
    }>;
  };
};

export function ProductHighlight({
  products,
}: {
  products: HighlightProduct[] | null | undefined;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const images = root.querySelectorAll<HTMLImageElement>(
      '.related-product > a img',
    );
    const handleLoad = (event: Event) => {
      (event.target as HTMLImageElement).classList.add('loaded');
    };

    images.forEach((img) => {
      if (img.complete) img.classList.add('loaded');
      else img.addEventListener('load', handleLoad);
    });

    return () => {
      images.forEach((img) => img.removeEventListener('load', handleLoad));
    };
  }, [products]);

  if (!products?.length) return null;

  return (
    <section ref={sectionRef} className="product-highlight">
      <div className="product--relatedProducts-container">
        {products.map((product) => {
          const image = product.images.nodes[0];
          if (!image) return null;

          return (
            <div key={product.id} className="related-product">
              <Link to={`/products/${product.handle}`}>
                <Image
                  data={image}
                  crop="center"
                  aspectRatio="4/5"
                  alt={image.altText || product.title}
                  sizes="(min-width: 45em) 33vw, 55vw"
                  loading="lazy"
                />
              </Link>
              <div className="absolute bottom-[5px] left-0 flex w-full flex-row items-center justify-between px-[25px] py-[15px] text-left text-white">
                <p className="font-pre-title-small">{product.title}</p>
                <img
                  src={ctaArrow}
                  alt=""
                  aria-hidden="true"
                  className="w-xl brightness-0 invert"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export const HIGHLIGHT_COLLECTION_QUERY = `#graphql
  query HighlightCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collection(handle: "highlight") {
      id
      handle
      title
      products(first: 250) {
        nodes {
          id
          title
          handle
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            nodes {
              id
              url
              altText
              width
              height
            }
          }
        }
      }
    }
  }
` as const;
