import {useFetcher, useLocation} from '@remix-run/react';
import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import ctaArrow from '~/assets/cta-arrow.svg';

type NewsletterActionData = {
  successMessage?: string;
  formError?: string;
  res?: {ok?: boolean};
};

export function NewsletterSection() {
  const fetcher = useFetcher<NewsletterActionData>();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const isSubmitting = fetcher.state === 'submitting';
  const {t} = useTranslation();

  const localeMatch = /(\/[a-zA-Z]{2}-[a-zA-Z]{2}\/)/.exec(location.pathname);
  const localePrefix = localeMatch ? localeMatch[0] : '';
  const actionPath = `${localePrefix}newsletter/subscribe`;

  useEffect(() => {
    if (fetcher.data?.successMessage && fetcher.data?.res?.ok) {
      setEmail(t('newsletter.thanks-for-subscribing'));
    }
  }, [fetcher.data, t]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData();
    formData.set('email', email);
    fetcher.submit(formData, {method: 'POST', action: actionPath});
  };

  return (
    <section className="newsletter-section bg-bg-black py-3xl-4xl">
      <div className="mx-m-6xl">
        <div className="flex flex-col items-center text-center gap-m-l">
          <p className="font-pre-title text-lightgrey">
            {t('newsletter-section.title')}
          </p>
          <p className="font-header-2-regular-large">
            {t('newsletter-section.description')}
          </p>
          <p className="font-body-regular text-lightgrey">
            {t('newsletter-section.sub-description')}{' '}
          </p>
        </div>
        <fetcher.Form onSubmit={handleSubmit} className="w-full">
          <div className="flex w-full items-center border-b border-lightgrey font-body-regular text-lightgrey p-xs mt-2xl-3xl">
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletter-section.placeholder')}
              required
              disabled={isSubmitting}
              className="min-w-0 flex-1 border-none"
              aria-label="Email address"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="ml-auto shrink-0 font-cta inline-flex items-center gap-2xs"
            >
              {isSubmitting ? t('newsletter.subscribing') : t('newsletter.cta')}
              <img
                src={ctaArrow}
                alt=""
                width={23}
                height={4}
                aria-hidden="true"
              />
            </button>
          </div>
          {fetcher.data?.formError && (
            <p className="newsletter-section__error" role="alert">
              {fetcher.data.formError}
            </p>
          )}
        </fetcher.Form>
      </div>
    </section>
  );
}
