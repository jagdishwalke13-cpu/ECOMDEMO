import { useEffect } from 'react';

export interface SEOData {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: 'website' | 'product' | 'article';
  canonicalUrl?: string;
  structuredData?: Record<string, any>;
}

export function useSEO({
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage = 'https://images.unsplash.com/photo-1595967734970-c102b713917e?q=80&w=1200',
  ogType = 'website',
  canonicalUrl,
  structuredData
}: SEOData) {
  useEffect(() => {
    // 1. Title
    const finalTitle = title ? `${title} | Aria Artisanal Heritage` : 'Aria | Premium Handcrafted Indian Heritage Wear';
    document.title = finalTitle;

    // Helper to query, create or update a tag
    const setMetaTag = (attrName: string, attrVal: string, contentVal: string) => {
      let tag = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrVal);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', contentVal);
    };

    // 2. Base Descriptions
    setMetaTag('name', 'description', description || 'Aria weaves timeless Indian legacy and modern silhouettes with premium loom crafts across Rajasthan, Madhya Pradesh, and Andhra artisans.');

    // 3. Open Graph Tags
    setMetaTag('property', 'og:title', ogTitle || title || 'Aria | Premium Artisanal Heritage Wear');
    setMetaTag('property', 'og:description', ogDescription || description || 'Handcrafted Indian premium wear tailored for your modern story.');
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:type', ogType);
    
    const finalCanonical = canonicalUrl || window.location.href;
    setMetaTag('property', 'og:url', finalCanonical);

    // 4. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', finalCanonical);

    // 5. Schema JSON-LD Structured Data
    let schemaScript = document.getElementById('aria-jsonld-structured') as HTMLScriptElement;
    if (structuredData) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'aria-jsonld-structured';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        ...structuredData
      }, null, 2);
    } else {
      if (schemaScript) {
        schemaScript.remove();
      }
    }

    // Capture dynamic meta tags for the Analytics Inspector Overlay
    const event = new CustomEvent('aria-seo-updated', {
      detail: {
        title: finalTitle,
        description,
        canonical: finalCanonical,
        structuredData: structuredData || null
      }
    });
    window.dispatchEvent(event);

    return () => {
      // Keep state clean on unmount
    };
  }, [title, description, ogTitle, ogDescription, ogImage, ogType, canonicalUrl, structuredData]);
}
