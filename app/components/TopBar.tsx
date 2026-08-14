import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';

export function TopBar() {
  const {t} = useTranslation();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Hide when scrolled past the top bar height (approximately 2.5rem = 40px)
      const scrollY = window.scrollY;
      const visible = scrollY < 40;
      setIsVisible(visible);

      if (visible) {
        document.body.classList.remove('top-bar-hidden');
      } else {
        document.body.classList.add('top-bar-hidden');
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.classList.remove('top-bar-hidden');
    };
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 z-[1300] w-full bg-offwhite p-2xs text-center text-fake-black tracking-[0.1em] transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <p className="font-pre-title-small">{t('top-bar.text')}</p>
    </div>
  );
}
