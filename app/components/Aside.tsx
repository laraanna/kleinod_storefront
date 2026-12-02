import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {useNavigation} from '@remix-run/react';
import {NavLink} from '~/components/Link';

type AsideType =
  | 'search'
  | 'cart'
  | 'mobile'
  | 'closed'
  | 'size-guide'
  | 'add-chain';
type AsideContextValue = {
  type: AsideType;
  open: (mode: AsideType) => void;
  close: () => void;
  isNavigating: boolean;
};

/**
 * A side bar component with Overlay
 * @example
 * ```jsx
 * <Aside type="search" heading="SEARCH">
 *  <input type="search" />
 *  ...
 * </Aside>
 * ```
 */
export function Aside({
  children,
  heading,
  type,
}: {
  children?: React.ReactNode;
  type: AsideType;
  heading: React.ReactNode;
}) {
  const {type: activeType, close, isNavigating} = useAside();
  const expanded = type === activeType;

  useEffect(() => {
    const abortController = new AbortController();

    if (expanded) {
      document.addEventListener(
        'keydown',
        function handler(event: KeyboardEvent) {
          if (event.key === 'Escape') {
            close();
          }
        },
        {signal: abortController.signal},
      );
    }
    return () => abortController.abort();
  }, [close, expanded]);

  return (
    <div
      aria-modal
      aria-busy={expanded && isNavigating}
      className={`overlay${expanded ? ' expanded' : ''}${
        expanded && isNavigating ? ' is-navigating' : ''
      }`}
      role="dialog"
    >
      <button className="close-outside" onClick={close} />
      <aside>
        <header>
          {type === 'mobile' ? (
            <NavLink to="/" end reloadDocument>
              <button className="header--logo">{heading}</button>
            </NavLink>
          ) : (
            <h3>{heading}</h3>
          )}
          <button className="close reset" onClick={close}>
            &times;
          </button>
        </header>
        <main>{children}</main>
      </aside>
    </div>
  );
}

const AsideContext = createContext<AsideContextValue | null>(null);

Aside.Provider = function AsideProvider({children}: {children: ReactNode}) {
  const [type, setType] = useState<AsideType>('closed');
  const navigation = useNavigation();
  const pendingClose = useRef(false);
  const isMenuOpen = type === 'mobile' || type === 'search';
  const isNavigating = isMenuOpen && navigation.state !== 'idle';

  useEffect(() => {
    if (!isMenuOpen) {
      pendingClose.current = false;
      return;
    }

    // Click started a route change — keep menu open and wait
    if (navigation.state === 'loading') {
      pendingClose.current = true;
      return;
    }

    // Page finished loading — close after the new view can paint
    if (pendingClose.current && navigation.state === 'idle') {
      pendingClose.current = false;
      const frame = requestAnimationFrame(() => {
        setType('closed');
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [navigation.state, isMenuOpen]);

  return (
    <AsideContext.Provider
      value={{
        type,
        open: setType,
        close: () => setType('closed'),
        isNavigating,
      }}
    >
      {children}
    </AsideContext.Provider>
  );
};

export function useAside() {
  const aside = useContext(AsideContext);
  if (!aside) {
    throw new Error('useAside must be used within an AsideProvider');
  }
  return aside;
}
