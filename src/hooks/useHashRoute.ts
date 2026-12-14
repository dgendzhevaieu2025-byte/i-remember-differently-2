import { useEffect, useState } from 'react';

/**
 * Minimal hash router. Routes:
 *   #story-<id>   a couple's interactive story
 *   #<section>    a section on the home page (stories, then-now, believe, about)
 *   (empty)       home
 */
export function useHashRoute() {
  const read = () => (typeof window === 'undefined' ? '' : window.location.hash.replace(/^#/, ''));
  const [hash, setHash] = useState(read);

  useEffect(() => {
    const on = () => setHash(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const storyId = hash.startsWith('story-') ? hash.slice(6) : null;
  return { hash, storyId };
}

export function go(hash: string) {
  if (hash === '') {
    history.pushState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = hash;
  }
}
