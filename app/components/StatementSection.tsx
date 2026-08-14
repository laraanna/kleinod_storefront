import {Image} from '@shopify/hydrogen';
import {Trans, useTranslation} from 'react-i18next';
import logoIcon from '~/assets/logo-icon.svg';

export function StatementSection() {
  const {t} = useTranslation();

  return (
    <section className="flex w-full flex-col items-center justify-center bg-bg-black px-m py-3xl-5xl text-center text-white">
      <Image
        src={logoIcon}
        alt="Kleinod"
        width={72}
        height={72}
        className="mb-m h-2xl w-2xl brightness-0 invert"
      />
      <p className="font-header-regular mb-xs">{t('statement-section.name')}</p>
      <p className="font-header-2-regular">
        <Trans
          i18nKey="statement-section.line-1"
          components={{italic: <em className="italic" />}}
        />
      </p>
      <p className="font-header-2-regular">
        <Trans
          i18nKey="statement-section.line-2"
          components={{italic: <em className="italic" />}}
        />
      </p>
    </section>
  );
}
