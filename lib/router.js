'use client';

// Maps the React Router APIs used by the existing components onto Next.js,
// so their markup and logic stay unchanged.
import NextLink from 'next/link';
import { useParams as useNextParams, usePathname, useRouter, useSearchParams as useNextSearchParams } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const HASH_EVENT = 'nexlearn:hash';

function announceHash(to) {
  const index = to.indexOf('#');
  window.dispatchEvent(new CustomEvent(HASH_EVENT, { detail: index === -1 ? '' : to.slice(index) }));
}

// scroll={false}: React Router keeps the scroll position on navigation.
export function Link({ to, onClick, ...props }) {
  return (<NextLink href={to} scroll={false} {...props} onClick={(event) => {
    onClick?.(event);
    announceHash(to);
  }}/>);
}

export function useNavigate() {
  const router = useRouter();
  return useCallback((to, options) => {
    router[options?.replace ? 'replace' : 'push'](to, { scroll: false });
    announceHash(to);
  }, [router]);
}

export function useLocation() {
  const pathname = usePathname();
  const [hash, setHash] = useState('');

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    const onAnnounce = (event) => setHash(event.detail);
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    window.addEventListener(HASH_EVENT, onAnnounce);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      window.removeEventListener(HASH_EVENT, onAnnounce);
    };
  }, [pathname]);

  return { pathname, hash };
}

export function useParams() {
  const params = useNextParams();
  return Object.fromEntries(Object.entries(params).map(([key, value]) => [key, decodeURIComponent(value)]));
}

export function useSearchParams() {
  return [useNextSearchParams()];
}

export const OutletContext = createContext(null);

export function useOutletContext() {
  return useContext(OutletContext);
}
