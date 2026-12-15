import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageFor, SITE } from '../seo';

/* Keeps title, description, canonical and social tags in step with the
   route during client-side navigation. The first load already has them
   from the prerendered HTML. */
function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const p = pageFor(pathname);
    const url = `${SITE.url}${p.path}`;
    document.title = p.title;
    setMeta('name', 'description', p.description);
    setMeta('property', 'og:title', p.title);
    setMeta('property', 'og:description', p.description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', p.title);
    setMeta('name', 'twitter:description', p.description);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
  }, [pathname]);
  return null;
}
