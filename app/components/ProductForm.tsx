// import {Link} from '@remix-run/react';
import {Link} from '~/components/Link';
import {Image, type VariantOption, VariantSelector} from '@shopify/hydrogen';
import type {
  ProductFragment,
  ProductVariantFragment,
} from 'storefrontapi.generated';
import {AddToCartButton} from '~/components/AddToCartButton';
import {useAside} from '~/components/Aside';
import {ProductPrice} from '~/components/ProductPrice';
import {useState} from 'react';
import {littleLuckHandle} from '~/specialProductFeatures';
import {useTranslation} from 'react-i18next';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';

export type SilverChainAddon = {
  variantId: string;
  price: MoneyV2;
  availableForSale: boolean;
  title: string;
  image: {url: string; altText?: string | null} | null;
} | null;

export function ProductForm({
  product,
  selectedVariant,
  variants,
  silverChain,
}: {
  product: ProductFragment;
  selectedVariant: ProductFragment['selectedVariant'];
  variants: Array<ProductVariantFragment>;
  silverChain?: SilverChainAddon;
}) {
  const {open} = useAside();
  const [wantsCustom, setWantsCustom] = useState(false);
  const [customDescription, setCustomDescription] = useState('');
  const [wantsSilverChain, setWantsSilverChain] = useState(false);
  const {t} = useTranslation();

  const showSilverChain =
    product.handle === littleLuckHandle && !!silverChain?.variantId;
  const chainAvailable = !!silverChain?.availableForSale;
  const showProductionDelay =
    product.productType?.toLowerCase() !== 'wedding' &&
    !product.tags?.includes('ready-to-ship');

  const displayPrice =
    selectedVariant?.price &&
    wantsSilverChain &&
    chainAvailable &&
    silverChain?.price
      ? {
          ...selectedVariant.price,
          amount: (
            parseFloat(selectedVariant.price.amount) +
            parseFloat(silverChain.price.amount)
          ).toFixed(2),
        }
      : selectedVariant?.price;

  const cartLines = selectedVariant
    ? [
        {
          merchandiseId: selectedVariant.id,
          quantity: 1,
          attributes:
            wantsCustom && customDescription
              ? [
                  {
                    key: 'Custom Description',
                    value: customDescription,
                  },
                ]
              : [],
        },
        ...(wantsSilverChain && chainAvailable && silverChain?.variantId
          ? [
              {
                merchandiseId: silverChain.variantId,
                quantity: 1,
                attributes: [
                  {
                    key: 'Added with',
                    value: product.title,
                  },
                ],
              },
            ]
          : []),
      ]
    : [];

  return (
    <div className="product-form">
      <VariantSelector
        handle={product.handle}
        options={product.options.filter((option) => option.values.length > 1)}
        variants={variants}
      >
        {({option}) => <ProductOptions key={option.name} option={option} />}
      </VariantSelector>

      {showSilverChain && silverChain && (
        <button
          type="button"
          className={`product-addon${
            wantsSilverChain && chainAvailable ? ' product-addon--selected' : ''
          }${!chainAvailable ? ' product-addon--disabled' : ''}`}
          disabled={!chainAvailable}
          aria-pressed={wantsSilverChain && chainAvailable}
          onClick={() => {
            if (!chainAvailable) return;
            setWantsSilverChain((prev) => !prev);
          }}
        >
          {silverChain.image?.url && (
            <span className="product-addon__image">
              <Image
                src={silverChain.image.url}
                alt={silverChain.image.altText || silverChain.title}
                width={72}
                height={72}
                crop="center"
                className="h-full w-full object-cover"
              />
            </span>
          )}
          <span className="product-addon__text">
            <span className="product-addon__label">
              {t('product.add-silver-chain')}
            </span>
            <span className="product-addon__price">
              {chainAvailable
                ? t('product.add-silver-chain-price')
                : t('product.sold-out')}
            </span>
          </span>
        </button>
      )}

      {parseFloat(selectedVariant?.price?.amount ?? '0') === 0 ? (
        <a
          href={`mailto:hello@kleinod-atelier.com?subject=${encodeURIComponent(
            'your bespoke kleinod',
          )}`}
          className="btn-add-to-cart"
        >
          <div>Commission your Kleinod</div>
          {showProductionDelay && (
            <div className="product--description-info">
              <p>{t('product.production-delay')}</p>
            </div>
          )}
        </a>
      ) : (
        <AddToCartButton
          disabled={!selectedVariant || !selectedVariant.availableForSale}
          onClick={() => {
            if (typeof window !== 'undefined' && 'gtag' in window) {
              (window as any).gtag('event', 'add_to_cart', {
                currency: 'EUR',
                value: displayPrice?.amount || 0,
                items: [
                  {
                    id: selectedVariant?.id,
                    name: selectedVariant?.product?.title || 'Unknown Product',
                    quantity: 1,
                    price: selectedVariant?.price?.amount || 0,
                  },
                  ...(wantsSilverChain && silverChain
                    ? [
                        {
                          id: silverChain.variantId,
                          name: 'Silver Chain',
                          quantity: 1,
                          price: silverChain.price.amount,
                        },
                      ]
                    : []),
                ],
              });
            }

            open('cart');
          }}
          lines={cartLines}
        >
          <div className="btn-add-to-cart">
            <div>
              {selectedVariant?.availableForSale
                ? t('product.add-to-cart')
                : t('product.sold-out')}
            </div>
            <ProductPrice
              price={displayPrice}
              compareAtPrice={selectedVariant?.compareAtPrice}
            />
          </div>
          {showProductionDelay && (
            <div className="product--description-info">
              <p>{t('product.production-delay')}</p>
            </div>
          )}
        </AddToCartButton>
      )}
    </div>
  );
}

function ProductOptions({option}: {option: VariantOption}) {
  const {open} = useAside();
  return (
    <div className="product-options" key={option.name}>
      <h5 className="uppercase">{option.name}</h5>
      <div className="product-options-grid">
        {option.values.map(({value, isAvailable, isActive, to}) => {
          return (
            <Link
              className="product-options-item"
              key={option.name + value}
              prefetch="intent"
              preventScrollReset
              replace
              to={to}
              style={{
                borderRadius:
                  option.name.toLowerCase() == 'ring size' ? '50%' : '5px',
                padding: '3px 6px',
                border: isActive
                  ? '1px solid var(--product-option-border, white)'
                  : '1px solid transparent',
                opacity: isAvailable ? 1 : 0.3,
              }}
            >
              {value}
            </Link>
          );
        })}
      </div>
      {/* Show size guide if option name is "Size" */}
      {option.name === 'Ring size' && (
        <button
          onClick={() => open('size-guide')}
          className="btn-size-guide"
          tabIndex={0}
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              open('size-guide');
            }
          }}
        >
          <h5 className="uppercase">+ Size Guide</h5>
        </button>
      )}
      <br />
    </div>
  );
}
