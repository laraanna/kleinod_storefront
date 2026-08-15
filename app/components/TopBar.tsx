import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';

export function TopBar() {
  const {t} = useTranslation();
  const [isVisible, setIsVisible] = useState(true);
  const barRef = useRef<HTMLDivElement>(null);
  const heightRef = useRef(0);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const setTopBarHeight = (height: number) => {
      heightRef.current = height;
      document.documentElement.style.setProperty(
        '--top-bar-height',
        `${height}px`,
      );
    };

    const measure = () => {
      // Measure while visible (not translated off-screen)
      const height = bar.getBoundingClientRect().height;
      if (height > 0) setTopBarHeight(height);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(bar);
    window.addEventListener('resize', measure);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      document.documentElement.style.removeProperty('--top-bar-height');
    };
  }, [t]);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = heightRef.current || 40;
      const visible = window.scrollY < threshold;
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
      ref={barRef}
      className={`fixed top-0 left-0 z-[1300] w-full bg-offwhite p-2xs text-center text-fake-black transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <a
        href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3RH8SAIC1-_oj2Q7l0J_tr8HVIrfVUWlsBPWdZ9xgILUVyWfaKZzImN9fb24ICFanXbmDEYdCP"
        target="_blank"
        rel="noopener noreferrer"
        className="font-pre-title-small inline-block text-fake-black"
      >
        {t('top-bar.text')}
      </a>
    </div>
  );
}
