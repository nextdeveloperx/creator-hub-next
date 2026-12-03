import { useEffect } from 'react';

/** Adds <meta name="robots" content="noindex"> while the page is shown (for pages that must stay out of search results). */
export function useNoindex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);
}
