import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

const SEO = ({
  title,
  description = 'La Mesa — Restaurante. Disfruta de los mejores platos con reservas fáciles y rápidas.',
  ogTitle,
  ogDescription,
  ogImage = '/og-image.jpg',
}: SEOProps) => {
  useEffect(() => {
    document.title = `${title} | La Mesa`;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('og:title', ogTitle || title, true);
    setMeta('og:description', ogDescription || description, true);
    setMeta('og:image', ogImage, true);
    setMeta('og:type', 'website', true);
  }, [title, description, ogTitle, ogDescription, ogImage]);

  return null;
};

export default SEO;
