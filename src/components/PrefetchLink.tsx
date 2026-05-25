import React, { useRef } from 'react';
import { Link, LinkProps } from 'react-router-dom';

interface PrefetchLinkProps extends LinkProps {
  to: string;
}

// Map endpoints to prefetch bundle functions
const prefetchRouteMap: Record<string, () => Promise<any>> = {
  '/': () => import('../pages/Home'),
  '/shop': () => import('../pages/Shop'),
  '/cart': () => import('../pages/Cart'),
  '/checkout': () => import('../pages/Checkout'),
  '/about': () => import('../pages/About'),
  '/contact': () => import('../pages/Contact'),
  '/account': () => import('../pages/Account'),
  '/sale': () => import('../pages/Sale'),
  '/offers': () => import('../pages/Sale'),
  '/new-arrivals': () => import('../pages/Sale'),
  '/faq': () => import('../pages/FAQPage'),
  '/size-guide': () => import('../pages/SizeGuidePage')
};

export const PrefetchLink: React.FC<PrefetchLinkProps> = ({ to, children, ...rest }) => {
  const prefetchTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    // Fire dynamic import prefetching after 80ms of continuous hover
    prefetchTimerRef.current = setTimeout(() => {
      // 1. Resolve general page bundle
      const routePrefetch = prefetchRouteMap[to];
      if (routePrefetch) {
        routePrefetch().catch(() => {});
      }
      
      // 2. Resolve subproduct dynamic routes (e.g. products)
      if (to.includes('/shop/product/')) {
        import('../pages/ProductDetail').catch(() => {});
      }
    }, 80);
  };

  const handleMouseLeave = () => {
    if (prefetchTimerRef.current) {
      clearTimeout(prefetchTimerRef.current);
    }
  };

  return (
    <Link 
      to={to} 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave} 
      {...rest}
    >
      {children}
    </Link>
  );
};

export default PrefetchLink;
