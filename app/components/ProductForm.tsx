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

export type ProductAddon = {
  variantId: string;
  price: MoneyV2;
  availableForSale: boolean;
  title: string;
  image: {url: string; altText?: string | null} | null;
} | null;

/** @deprecated Use ProductAddon */
export type SilverChainAddon = ProductAddon;

export function ProductForm({
  product,
  selectedVariant,
  variants,
  silverChain,
  loversBracelet,
}: {
  product: ProductFragment;
  selectedVariant: ProductFragment['selectedVariant'];
  variants: Array<ProductVariantFragment>;
  silverChain?: ProductAddon;
  loversBracelet?: ProductAddon;
}) {
  const {open} = useAside();
  const [wantsCustom, setWantsCustom] = useState(false);
  const [customDescription, setCustomDescription] = useState('');
  const [wantsSilverChain, setWantsSilverChain] = useState(false);
  const [wantsLoversBracelet, setWantsLoversBracelet] = useState(false);
  const {t} = useTranslation();

  const isLittleLuck = product.handle === littleLuckHandle;
  const showSilverChain = isLittleLuck && !!silverChain?.variantId;
  const showLoversBracelet = isLittleLuck && !!loversBracelet?.variantId;
  const chainAvailable = !!silverChain?.availableForSale;
  const braceletAvailable = !!loversBracelet?.availableForSale;
  const showProductionDelay =
    product.productType?.toLowerCase() !== 'wedding' &&
    !product.tags?.includes('ready-to-ship');

  const addonTotal =
    (wantsSilverChain && chainAvailable && silverChain?.price
      ? parseFloat(silverChain.price.amount)
      : 0) +
    (wantsLoversBracelet && braceletAvailable && loversBracelet?.price
      ? parseFloat(loversBracelet.price.amount)
      : 0);

  const displayPrice =
    selectedVariant?.price && addonTotal > 0
      ? {
          ...selectedVariant.price,
          amount: (
            parseFloat(selectedVariant.price.amount) + addonTotal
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
        ...(wantsLoversBracelet &&
        braceletAvailable &&
        loversBracelet?.variantId
          ? [
              {
                merchandiseId: loversBracelet.variantId,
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
        <ProductAddonButton
          addon={silverChain}
          selected={wantsSilverChain && chainAvailable}
          available={chainAvailable}
          label={t('product.add-silver-chain')}
          priceLabel={
            chainAvailable
              ? t('product.add-silver-chain-price')
              : t('product.sold-out')
          }
          onToggle={() => setWantsSilverChain((prev) => !prev)}
        />
      )}

      {showLoversBracelet && loversBracelet && (
        <ProductAddonButton
          addon={loversBracelet}
          selected={wantsLoversBracelet && braceletAvailable}
          available={braceletAvailable}
          label={t('product.add-lovers-bracelet')}
          priceLabel={
            braceletAvailable
              ? t('product.add-lovers-bracelet-price', {
                  price: formatEuro(loversBracelet.price.amount),
                })
              : t('product.sold-out')
          }
          onToggle={() => setWantsLoversBracelet((prev) => !prev)}
        />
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
                  ...(wantsLoversBracelet && loversBracelet
                    ? [
                        {
                          id: loversBracelet.variantId,
                          name: 'Lovers Bracelet',
                          quantity: 1,
                          price: loversBracelet.price.amount,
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

      <details className="product-maker">
        <summary className="product-maker__summary">
          {t('product.made-by.title')}
        </summary>
        <div className="product-maker__content">
          <p>{t('product.made-by.name')}</p>
          <p>{t('product.made-by.address')}</p>
          <a href="mailto:hello@kleinod-atelier.com">
            {t('product.made-by.email')}
          </a>
        </div>
      </details>
    </div>
  );
}

function formatEuro(amount: string) {
  const value = Number.parseFloat(amount);
  if (Number.isNaN(value)) return amount;
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function ProductAddonButton({
  addon,
  selected,
  available,
  label,
  priceLabel,
  onToggle,
}: {
  addon: NonNullable<ProductAddon>;
  selected: boolean;
  available: boolean;
  label: string;
  priceLabel: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={`product-addon${selected ? ' product-addon--selected' : ''}${
        !available ? ' product-addon--disabled' : ''
      }`}
      disabled={!available}
      aria-pressed={selected}
      onClick={() => {
        if (!available) return;
        onToggle();
      }}
    >
      {addon.image?.url && (
        <span className="product-addon__image">
          <Image
            src={addon.image.url}
            alt={addon.image.altText || addon.title}
            width={72}
            height={72}
            crop="center"
            className="h-full w-full object-cover"
          />
        </span>
      )}
      <span className="product-addon__text">
        <span className="product-addon__label">{label}</span>
        <span className="product-addon__price">{priceLabel}</span>
      </span>
    </button>
  );
}

function isCircularOption(name: string) {
  const normalized = name.toLowerCase();
  return normalized === 'ring size' || normalized === 'nugget no.';
}

function ProductOptions({option}: {option: VariantOption}) {
  const {open} = useAside();
  return (
    <div className="product-options" key={option.name}>
      <h5 className="uppercase">{option.name}</h5>
      <div className="product-options-grid">
        {option.values.map(({value, isAvailable, isActive, to}) => {
          const circular = isCircularOption(option.name);
          return (
            <Link
              className={`product-options-item${
                circular ? ' product-options-item--circle' : ''
              }`}
              key={option.name + value}
              prefetch="intent"
              preventScrollReset
              replace
              to={to}
              style={{
                borderRadius: circular ? '50%' : '5px',
                padding: circular ? 0 : '3px 6px',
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
    </div>
  );
}
