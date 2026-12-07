import { useEffect, useSyncExternalStore } from 'react';
import { ExperienceDetails } from './Experience';

const detailPages = new Set(['facilitator', 'bengaluru-meetup', 'workshops']);
function subscribe(callback) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}
const getHash = () => window.location.hash;
const getServerHash = () => '';

export default function PortfolioRouter({ children }) {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const match = hash.match(/^#\/experience\/([^/]+)$/);
  const page = match && detailPages.has(match[1]) ? match[1] : null;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (page) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash && !hash.startsWith('#/')) {
        const target = document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash, page]);

  return page ? <ExperienceDetails page={page} /> : children;
}
