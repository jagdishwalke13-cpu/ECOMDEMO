import React from 'react';
import { useLocation } from 'react-router-dom';
import PrefetchLink from './PrefetchLink';

interface BreadcrumbsProps {
  productName?: string;
  categoryName?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ productName, categoryName }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // If we are on Home page, don't show breadcrumbs
  if (pathnames.length === 0) return null;

  // Generate BreadcrumbList Schema JSON-LD on-the-fly
  const buildBreadcrumbSchema = () => {
    const items = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://aria-artisanal.in/'
      }
    ];

    let currentUrl = 'https://aria-artisanal.in/';
    pathnames.forEach((segment, idx) => {
      currentUrl += `${segment}/`;
      let segmentName = segment.charAt(0).toUpperCase() + segment.slice(1);
      
      if (segment === 'shop') segmentName = 'Heritage Collections';
      if (segment === 'product' && productName) return; // skip middle segment for display/names cohesion
      if (idx === pathnames.length - 1 && productName) segmentName = productName;
      if (segment === 'faq') segmentName = 'Help & FAQ';
      if (segment === 'size-guide') segmentName = 'Size Fitting Guide';

      items.push({
        '@type': 'ListItem',
        position: items.length + 1,
        name: segmentName,
        item: currentUrl
      });
    });

    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': items
    };
  };

  const schemaData = buildBreadcrumbSchema();

  return (
    <nav aria-label="Breadcrumb" className="py-4 mt-1 border-b border-secondary/10 bg-surface">
      {/* Schema Injection in Breadcrumbs */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400">
        {/* Home */}
        <PrefetchLink to="/" className="hover:text-primary transition-colors cursor-pointer">
          Home
        </PrefetchLink>

        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          
          let displayName = value.charAt(0).toUpperCase() + value.slice(1);
          if (value === 'shop') displayName = 'Heritage Collection';
          if (value === 'size-guide') displayName = 'Size Guide';
          if (value === 'faq') displayName = 'FAQ';
          if (value === 'new-arrivals') displayName = 'New Arrivals';

          // Skip routing helpers like /product/
          if (value === 'product') return null;

          // If last and productName is available, show actual product name
          if (last && productName) {
            displayName = productName;
          }

          return (
            <React.Fragment key={to}>
              <span className="text-secondary/30 select-none">&bull;</span>
              {last ? (
                <span className="text-primary font-black md:max-w-xs truncate" aria-current="page">
                  {displayName}
                </span>
              ) : (
                <PrefetchLink to={to} className="hover:text-primary transition-colors cursor-pointer">
                  {displayName}
                </PrefetchLink>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumbs;
