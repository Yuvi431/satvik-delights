import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO_PAGES, NOT_FOUND_SEO, SITE_URL, SITE_NAME } from '../data/seo-config';

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({ isNotFound = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = isNotFound ? NOT_FOUND_SEO : SEO_PAGES[pathname] || NOT_FOUND_SEO;
    const canonicalUrl = isNotFound ? `${SITE_URL}${pathname}` : `${SITE_URL}${pathname === '/' ? '/' : pathname}`;

    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', meta.robots || 'index, follow');
    setCanonical(canonicalUrl);

    // Open Graph
    setMeta('property', 'og:type', meta.type || 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', meta.image);

    // Twitter Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'twitter:image', meta.image);

    // Dynamic page-specific JSON-LD (BreadcrumbList / Service / Article)
    const dynamicId = 'satvik-dynamic-ld';
    const existing = document.getElementById(dynamicId);
    if (existing) existing.remove();

    const graph = [];
    if (meta.breadcrumb && meta.breadcrumb.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumb.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.url.startsWith('http') ? b.url : `${SITE_URL}${b.url}`,
        })),
      });
    }
    if (meta.serviceName) {
      graph.push({
        '@type': 'Service',
        name: meta.serviceName,
        serviceType: 'Pure Vegetarian Catering & Event Management',
        provider: {
          '@type': 'CateringService',
          '@id': SITE_URL,
          name: SITE_NAME,
        },
        areaServed: {
          '@type': 'City',
          name: 'Jaipur',
        },
        description: meta.description,
        url: canonicalUrl,
      });
    }
    if (meta.article) {
      graph.push({
        '@type': 'Article',
        headline: meta.article.headline,
        description: meta.description,
        image: meta.article.image,
        datePublished: meta.article.datePublished,
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/satvik-logo.png`,
          },
        },
        mainEntityOfPage: canonicalUrl,
      });
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = dynamicId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
      document.head.appendChild(script);
    }
  }, [pathname, isNotFound]);

  return null;
}
