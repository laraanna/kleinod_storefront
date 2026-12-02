import {useTranslation} from 'react-i18next';
import {privacyPolicyEn, type PrivacyPolicyContent} from '~/content/privacy-policy.en';
import {privacyPolicyDe} from '~/content/privacy-policy.de';
import {privacyPolicyFr} from '~/content/privacy-policy.fr';

const CONTENT_BY_LANG: Record<string, PrivacyPolicyContent> = {
  en: privacyPolicyEn,
  de: privacyPolicyDe,
  fr: privacyPolicyFr,
};

function EmailLink({children}: {children?: React.ReactNode}) {
  return <a href="mailto:hello@kleinod-atelier.com">{children}</a>;
}

function PhoneLink({children}: {children?: React.ReactNode}) {
  return <a href="tel:+33779283990">{children}</a>;
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children?: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const TAG_RENDERERS: Record<
  string,
  (children: string) => React.ReactNode
> = {
  email: (children) => <EmailLink>{children}</EmailLink>,
  phone: (children) => <PhoneLink>{children}</PhoneLink>,
  cookies: (children) => (
    <ExternalLink href="https://www.shopify.com/legal/cookies">
      {children}
    </ExternalLink>
  ),
  privacy: (children) => (
    <ExternalLink href="https://www.shopify.com/legal/privacy">
      {children}
    </ExternalLink>
  ),
  consumer: (children) => (
    <ExternalLink href="https://www.shopify.com/legal/privacy/customers">
      {children}
    </ExternalLink>
  ),
  cnil: (children) => (
    <ExternalLink href="https://www.cnil.fr">{children}</ExternalLink>
  ),
};

function RichText({text}: {text: string}) {
  const parts: React.ReactNode[] = [];
  const regex = /<(\w+)>(.*?)<\/\1>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, tag, children] = match;
    const render = TAG_RENDERERS[tag];
    parts.push(
      render ? (
        <span key={key++}>{render(children)}</span>
      ) : (
        children
      ),
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

function RichParagraphs({text}: {text: string}) {
  return (
    <>
      {text.split('\n').map((line) => (
        <p key={line}>
          <RichText text={line} />
        </p>
      ))}
    </>
  );
}

function NamedSection({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <p>
      <strong>{title}</strong> <RichText text={body} />
    </p>
  );
}

export function PrivacyPolicyContent() {
  const {i18n} = useTranslation();
  const lang = (i18n.language || 'en').split('-')[0];
  const c = CONTENT_BY_LANG[lang] ?? privacyPolicyEn;

  return (
    <>
      <h1>{c.title}</h1>
      <p>
        <em>{c.updated}</em>
      </p>
      <p>{c.intro}</p>

      <h4>{c.controller.title}</h4>
      <p>{c.controller.company}</p>
      <p>{c.controller.owner}</p>
      <p>{c.controller.address}</p>
      <RichParagraphs text={c.controller.contact} />

      <h4>{c.changes.title}</h4>
      <p>{c.changes.p1}</p>

      <h4>{c.collectUse.title}</h4>
      <p>{c.collectUse.p1}</p>
      <p>{c.collectUse.p2}</p>

      <h4>{c.direct.title}</h4>
      <p>{c.direct.intro}</p>
      <ul className="policy-list">
        {c.direct.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h4>{c.usage.title}</h4>
      <p>{c.usage.p1}</p>

      <h4>{c.thirdParties.title}</h4>
      <p>{c.thirdParties.intro}</p>
      <ul className="policy-list">
        {c.thirdParties.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>{c.thirdParties.closing}</p>

      <h4>{c.howWeUse.title}</h4>
      <NamedSection
        title={c.howWeUse.products.title}
        body={c.howWeUse.products.body}
      />
      <NamedSection
        title={c.howWeUse.withdrawal.title}
        body={c.howWeUse.withdrawal.body}
      />
      <NamedSection
        title={c.howWeUse.marketing.title}
        body={c.howWeUse.marketing.body}
      />
      <NamedSection
        title={c.howWeUse.security.title}
        body={c.howWeUse.security.body}
      />
      <NamedSection
        title={c.howWeUse.communicating.title}
        body={c.howWeUse.communicating.body}
      />

      <h4>{c.cookies.title}</h4>
      <p>
        <RichText text={c.cookies.p1} />
      </p>

      <h4>{c.disclose.title}</h4>
      <p>{c.disclose.intro}</p>
      <ul className="policy-list">
        {c.disclose.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h4>{c.thirdPartySites.title}</h4>
      <p>{c.thirdPartySites.p1}</p>

      <h4>{c.securityRetention.title}</h4>
      <p>{c.securityRetention.p1}</p>
      <p>{c.securityRetention.p2}</p>

      <h4>{c.rights.title}</h4>
      <p>{c.rights.intro}</p>
      {c.rights.items.map((item) => (
        <NamedSection key={item.title} title={item.title} body={item.body} />
      ))}
      <p>
        <RichText text={c.rights.exercise} />
      </p>
      <p>{c.rights.closing}</p>

      <h4>{c.complaints.title}</h4>
      <p>
        <RichText text={c.complaints.p1} />
      </p>

      <h4>{c.international.title}</h4>
      <p>{c.international.p1}</p>
      <p>{c.international.p2}</p>

      <h4>{c.contact.title}</h4>
      <p>
        <RichText text={c.contact.p1} />
      </p>
      <p>{c.contact.p2}</p>
    </>
  );
}
