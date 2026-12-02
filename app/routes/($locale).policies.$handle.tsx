import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {Trans, useTranslation} from 'react-i18next';
import {Link} from '~/components/Link';
import {PrivacyPolicyContent} from '~/components/PrivacyPolicyContent';
import {type Shop} from '@shopify/hydrogen/storefront-api-types';

type SelectedPolicies = keyof Pick<
  Shop,
  'privacyPolicy' | 'shippingPolicy' | 'termsOfService' | 'refundPolicy'
>;

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const title =
    data?.policyName === 'refundPolicy'
      ? 'Order and Returns'
      : data?.policyName === 'termsOfService'
        ? 'Legal Notices'
        : data?.policyName === 'privacyPolicy'
          ? 'Privacy Policy'
          : data?.policy.title ?? '';
  return [{title: `Atelier Kleinod | ${title}`}];
};

export async function loader({params, context}: LoaderFunctionArgs) {
  if (!params.handle) {
    throw new Response('No handle was passed in', {status: 404});
  }

  const policyName = params.handle.replace(
    /-([a-z])/g,
    (_: unknown, m1: string) => m1.toUpperCase(),
  ) as SelectedPolicies;

  const data = await context.storefront.query(POLICY_CONTENT_QUERY, {
    variables: {
      privacyPolicy: false,
      shippingPolicy: false,
      termsOfService: false,
      refundPolicy: false,
      [policyName]: true,
      language: context.storefront.i18n?.language,
    },
  });

  const policy = data.shop?.[policyName];

  if (!policy) {
    throw new Response('Could not find the policy', {status: 404});
  }

  return json({policy, policyName});
}

function PolicyEmailLink({children}: {children?: React.ReactNode}) {
  return <a href="mailto:hello@kleinod-atelier.com">{children}</a>;
}

function PolicyPhoneLink({children}: {children?: React.ReactNode}) {
  return <a href="tel:+33779283990">{children}</a>;
}

function WithdrawalFormLink({children}: {children?: React.ReactNode}) {
  return (
    <Link to="/withdrawal" className="underline">
      {children}
    </Link>
  );
}

function LegalNoticesPolicy() {
  const {t} = useTranslation();

  return (
    <>
      <h1>{t('legal-notices.title')}</h1>
      <p>{t('legal-notices.company')}</p>
      <p>{t('legal-notices.owner')}</p>
      <p>{t('legal-notices.address')}</p>
      <p>{t('legal-notices.registry')}</p>
      <p>{t('legal-notices.siren')}</p>
      <p>{t('legal-notices.vat')}</p>
      <p>{t('legal-notices.vat-note')}</p>
      <p>
        <Trans
          i18nKey="legal-notices.contact"
          components={{
            email: <PolicyEmailLink />,
            phone: <PolicyPhoneLink />,
          }}
        />
      </p>
      <p>{t('legal-notices.director')}</p>

      <h4>{t('legal-notices.hosting.title')}</h4>
      <p>{t('legal-notices.hosting.company')}</p>
      <p>{t('legal-notices.hosting.address')}</p>
    </>
  );
}

function OrderAndReturnsPolicy() {
  const {t} = useTranslation();
  const exclusionItems = t('order-and-returns.exclusions.items', {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <h1>{t('order-and-returns.title')}</h1>

      <h4>{t('order-and-returns.shipping.title')}</h4>
      <p>{t('order-and-returns.shipping.p1')}</p>
      <p>{t('order-and-returns.shipping.p2')}</p>
      <p>
        <Trans
          i18nKey="order-and-returns.shipping.p3"
          components={{email: <PolicyEmailLink />}}
        />
      </p>

      <h4>{t('order-and-returns.withdrawal.title')}</h4>
      <p>
        <Trans
          i18nKey="order-and-returns.withdrawal.p1"
          components={{
            formLink: <WithdrawalFormLink />,
            email: <PolicyEmailLink />,
          }}
        />
      </p>
      <p>{t('order-and-returns.withdrawal.p2')}</p>
      <p>{t('order-and-returns.withdrawal.p3')}</p>
      <p>{t('order-and-returns.withdrawal.p4')}</p>

      <h4>{t('order-and-returns.exclusions.title')}</h4>
      <p>{t('order-and-returns.exclusions.intro')}</p>
      <ul className="policy-list">
        {Array.isArray(exclusionItems) &&
          exclusionItems.map((item) => <li key={item}>{item}</li>)}
      </ul>

      <h4>{t('order-and-returns.exchanges.title')}</h4>
      <p>{t('order-and-returns.exchanges.p1')}</p>

      <h4>{t('order-and-returns.damaged.title')}</h4>
      <p>{t('order-and-returns.damaged.p1')}</p>

      <h4>{t('order-and-returns.guarantees.title')}</h4>
      <p>{t('order-and-returns.guarantees.p1')}</p>

      <h4>{t('order-and-returns.questions.title')}</h4>
      <p>
        <Trans
          i18nKey="order-and-returns.questions.p1"
          components={{email: <PolicyEmailLink />}}
        />
      </p>
    </>
  );
}

export default function Policy() {
  const {policy, policyName} = useLoaderData<typeof loader>();

  return (
    <div className="policy">
      <br />
      <br />
      <br />
      {policyName === 'refundPolicy' ? (
        <OrderAndReturnsPolicy />
      ) : policyName === 'termsOfService' ? (
        <LegalNoticesPolicy />
      ) : policyName === 'privacyPolicy' ? (
        <PrivacyPolicyContent />
      ) : (
        <>
          <h1>{policy.title}</h1>
          <div dangerouslySetInnerHTML={{__html: policy.body}} />
        </>
      )}
    </div>
  );
}

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/Shop
const POLICY_CONTENT_QUERY = `#graphql
  fragment Policy on ShopPolicy {
    body
    handle
    id
    title
    url
  }
  query Policy(
    $country: CountryCode
    $language: LanguageCode
    $privacyPolicy: Boolean!
    $refundPolicy: Boolean!
    $shippingPolicy: Boolean!
    $termsOfService: Boolean!
  ) @inContext(language: $language, country: $country) {
    shop {
      privacyPolicy @include(if: $privacyPolicy) {
        ...Policy
      }
      shippingPolicy @include(if: $shippingPolicy) {
        ...Policy
      }
      termsOfService @include(if: $termsOfService) {
        ...Policy
      }
      refundPolicy @include(if: $refundPolicy) {
        ...Policy
      }
    }
  }
` as const;
