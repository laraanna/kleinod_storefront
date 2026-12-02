import {useEffect, useState} from 'react';
import {
  Form,
  useActionData,
  useNavigation,
  type MetaFunction,
} from '@remix-run/react';
import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';
import {useTranslation} from 'react-i18next';
import {Link} from '~/components/Link';
import {TextHeader} from '~/components/TextHeader';

type ActionData = {
  ok?: boolean;
  formError?: string;
  reference?: string;
};

type WithdrawalDraft = {
  name: string;
  email: string;
  orderNumber: string;
  details: string;
};

const MERCHANT_EMAIL = 'hello@kleinod-atelier.com';

export const meta: MetaFunction = () => {
  return [{title: 'Atelier Kleinod | Withdrawal'}];
};

export async function action({request, context}: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = String(formData.get('intent') || '');

  if (intent !== 'submit') {
    return json<ActionData>(
      {formError: 'Invalid submission.'},
      {status: 400},
    );
  }

  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const orderNumber = String(formData.get('orderNumber') || '').trim();
  const details = String(formData.get('details') || '').trim();
  const confirmed = formData.get('confirmed') === 'on';

  if (!name || !email || !orderNumber) {
    return json<ActionData>(
      {formError: 'Please fill in all required fields.'},
      {status: 400},
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json<ActionData>(
      {formError: 'Please provide a valid email address.'},
      {status: 400},
    );
  }

  if (!confirmed) {
    return json<ActionData>(
      {formError: 'Please confirm your withdrawal request.'},
      {status: 400},
    );
  }

  const reference = `WD-${Date.now().toString(36).toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const merchantBody = [
    'A customer submitted an electronic withdrawal request.',
    '',
    `Reference: ${reference}`,
    `Received at (UTC): ${receivedAt}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Order number: ${orderNumber}`,
    `Details: ${details || '—'}`,
  ].join('\n');

  const customerBody = [
    'We confirm receipt of your withdrawal request.',
    '',
    `Reference: ${reference}`,
    `Received at (UTC): ${receivedAt}`,
    `Name: ${name}`,
    `Order number: ${orderNumber}`,
    `Details: ${details || '—'}`,
    '',
    'This email confirms that we have received your declaration of withdrawal.',
    'It does not by itself confirm that the withdrawal is legally effective for every item (for example made-to-order or personalized pieces may be excluded).',
    '',
    'We will review your request and contact you shortly.',
    '',
    'Atelier Kleinod',
    'Lara-Anna Wagner EI',
    '122 Rue Amelot, 75011 Paris, France',
    MERCHANT_EMAIL,
  ].join('\n');

  try {
    await sendWithdrawalEmails(context.env, {
      name,
      email,
      orderNumber,
      reference,
      merchantBody,
      customerBody,
    });
  } catch (error) {
    console.error('Withdrawal email failed:', error);
    return json<ActionData>(
      {
        formError:
          'We could not send the confirmation email. Please try again or email hello@kleinod-atelier.com directly.',
      },
      {status: 500},
    );
  }

  return json<ActionData>({ok: true, reference});
}

async function sendWithdrawalEmails(
  env: Env,
  payload: {
    name: string;
    email: string;
    orderNumber: string;
    reference: string;
    merchantBody: string;
    customerBody: string;
  },
) {
  const resendKey = env.RESEND_API_KEY;
  const from =
    env.RESEND_FROM_EMAIL || 'Atelier Kleinod <hello@kleinod-atelier.com>';
  const notifyTo = env.WITHDRAWAL_NOTIFY_EMAIL || MERCHANT_EMAIL;

  if (resendKey) {
    const send = async (to: string, subject: string, text: string) => {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({from, to: [to], subject, text}),
      });
      if (!res.ok) {
        const body = await res.text();
        throw new Error(`Resend failed (${res.status}): ${body}`);
      }
    };

    await Promise.all([
      send(
        notifyTo,
        `Withdrawal request ${payload.reference} — ${payload.orderNumber}`,
        payload.merchantBody,
      ),
      send(
        payload.email,
        `Withdrawal confirmation ${payload.reference} — Atelier Kleinod`,
        payload.customerBody,
      ),
    ]);
    return;
  }

  // Fallback without Resend: FormSubmit delivers merchant mail + customer autoresponse
  const res = await fetch(`https://formsubmit.co/ajax/${notifyTo}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      orderNumber: payload.orderNumber,
      reference: payload.reference,
      message: payload.merchantBody,
      _subject: `Withdrawal request ${payload.reference} — ${payload.orderNumber}`,
      _template: 'table',
      _replyto: payload.email,
      _autoresponse: payload.customerBody,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`FormSubmit failed (${res.status}): ${body}`);
  }
}

export default function Withdrawal() {
  const {t} = useTranslation();
  const actionData = useActionData<ActionData>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const [step, setStep] = useState<'form' | 'confirm'>('form');
  const [draft, setDraft] = useState<WithdrawalDraft>({
    name: '',
    email: '',
    orderNumber: '',
    details: '',
  });

  useEffect(() => {
    if (actionData?.ok) {
      setStep('form');
      setDraft({name: '', email: '', orderNumber: '', details: ''});
    }
  }, [actionData?.ok]);

  return (
    <div className="bg-offwhite text-fake-black">
      <TextHeader
        preTitle={t('withdrawal.pre-title')}
        title={t('withdrawal.title')}
        description={t('withdrawal.description')}
      />

      <section className="mx-auto max-w-[40rem] px-l-3xl pb-3xl">
        {actionData?.ok ? (
          <div className="withdrawal-success" role="status">
            <h3 className="font-header-2-regular mb-m">
              {t('withdrawal.success.title')}
            </h3>
            <p className="font-body-regular mb-m">
              {t('withdrawal.success.body', {reference: actionData.reference})}
            </p>
            <Link to="/" className="font-cta underline">
              {t('withdrawal.success.home')}
            </Link>
          </div>
        ) : step === 'form' ? (
          <form
            className="withdrawal-form"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              setDraft({
                name: String(data.get('name') || '').trim(),
                email: String(data.get('email') || '').trim(),
                orderNumber: String(data.get('orderNumber') || '').trim(),
                details: String(data.get('details') || '').trim(),
              });
              setStep('confirm');
            }}
          >
            <p className="font-body-regular mb-l text-[#807F7F]">
              {t('withdrawal.intro')}
            </p>

            <label className="withdrawal-field">
              <span>{t('withdrawal.fields.name')}</span>
              <input
                name="name"
                type="text"
                required
                defaultValue={draft.name}
                autoComplete="name"
              />
            </label>

            <label className="withdrawal-field">
              <span>{t('withdrawal.fields.email')}</span>
              <input
                name="email"
                type="email"
                required
                defaultValue={draft.email}
                autoComplete="email"
              />
            </label>

            <label className="withdrawal-field">
              <span>{t('withdrawal.fields.order-number')}</span>
              <input
                name="orderNumber"
                type="text"
                required
                defaultValue={draft.orderNumber}
                placeholder={t('withdrawal.fields.order-number-placeholder')}
              />
            </label>

            <label className="withdrawal-field">
              <span>{t('withdrawal.fields.details')}</span>
              <textarea
                name="details"
                rows={4}
                defaultValue={draft.details}
                placeholder={t('withdrawal.fields.details-placeholder')}
              />
            </label>

            <p className="font-body-regular mb-l text-sm text-[#807F7F]">
              {t('withdrawal.disclaimer')}{' '}
              <Link to="/policies/refund-policy" className="underline">
                {t('withdrawal.refund-policy-link')}
              </Link>
              .
            </p>

            <button type="submit" className="withdrawal-submit">
              {t('withdrawal.continue')}
            </button>
          </form>
        ) : (
          <Form method="post" className="withdrawal-form">
            <input type="hidden" name="intent" value="submit" />
            <input type="hidden" name="name" value={draft.name} />
            <input type="hidden" name="email" value={draft.email} />
            <input
              type="hidden"
              name="orderNumber"
              value={draft.orderNumber}
            />
            <input type="hidden" name="details" value={draft.details} />

            <h3 className="font-header-2-regular mb-m">
              {t('withdrawal.confirm.title')}
            </h3>
            <p className="font-body-regular mb-l">
              {t('withdrawal.confirm.body')}
            </p>

            <dl className="withdrawal-summary mb-l">
              <div>
                <dt>{t('withdrawal.fields.name')}</dt>
                <dd>{draft.name}</dd>
              </div>
              <div>
                <dt>{t('withdrawal.fields.email')}</dt>
                <dd>{draft.email}</dd>
              </div>
              <div>
                <dt>{t('withdrawal.fields.order-number')}</dt>
                <dd>{draft.orderNumber}</dd>
              </div>
              {draft.details ? (
                <div>
                  <dt>{t('withdrawal.fields.details')}</dt>
                  <dd>{draft.details}</dd>
                </div>
              ) : null}
            </dl>

            <label className="withdrawal-confirm-check mb-l">
              <input type="checkbox" name="confirmed" required />
              <span>{t('withdrawal.confirm.checkbox')}</span>
            </label>

            {actionData?.formError ? (
              <p className="withdrawal-error mb-m" role="alert">
                {actionData.formError}
              </p>
            ) : null}

            <div className="withdrawal-actions">
              <button
                type="button"
                className="withdrawal-back"
                onClick={() => setStep('form')}
                disabled={isSubmitting}
              >
                {t('withdrawal.confirm.back')}
              </button>
              <button
                type="submit"
                className="withdrawal-submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? t('withdrawal.confirm.submitting')
                  : t('withdrawal.confirm.submit')}
              </button>
            </div>
          </Form>
        )}
      </section>
    </div>
  );
}
