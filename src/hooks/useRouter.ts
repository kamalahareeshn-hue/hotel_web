import { useCallback, useEffect, useState } from 'react';
import type { PageRoute } from '../types/restaurant';

const VALID_ROUTES: PageRoute[] = ['home', 'about', 'menu', 'gallery', 'contact'];

function parseRouteFromLocation(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_ROUTES.includes(path as PageRoute)) {
    return path as PageRoute;
  }
  return 'home';
}

export function useRouter() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromLocation());

  useEffect(() => {
    const onHashOrPop = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, sectionId?: string) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);

    requestAnimationFrame(() => {
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  return { route, navigate };
}
