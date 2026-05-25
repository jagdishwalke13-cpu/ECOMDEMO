import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { analytics } from '../lib/analytics';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Lazy initialize standard trackers on first navigation
    analytics.init();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Track pageview on every location change
    analytics.trackPageView(pathname);
  }, [pathname]);

  return null;
}

