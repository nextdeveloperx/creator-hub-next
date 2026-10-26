import { useEffect } from 'react';

/** Keeps the browser tab title correct on client-side route changes (no full reload). */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
