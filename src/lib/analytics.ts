// Analytics Utility for GA4, Meta Pixel and Hotjar

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
    hj?: (...args: any[]) => void;
    _hjSettings?: { hjid: number; hjsv: number };
    dataLayer?: any[];
  }
}

export interface AnalyticsProduct {
  id: string | number;
  name: string;
  price: number;
  category?: string;
  size?: string;
  quantity?: number;
}

// Track historical events in-memory to expose on the diagnostic dashboard overlay
export interface LoggedEvent {
  id: string;
  timestamp: string;
  type: 'GA4' | 'Meta Pixel' | 'System';
  eventName: string;
  payload: Record<string, any>;
}

export const eventLogs: LoggedEvent[] = [];

function appendLog(type: 'GA4' | 'Meta Pixel' | 'System', eventName: string, payload: Record<string, any>) {
  const log: LoggedEvent = {
    id: Math.random().toString(36).substring(7),
    timestamp: new Date().toLocaleTimeString(),
    type,
    eventName,
    payload
  };
  eventLogs.unshift(log); // newest first
  if (eventLogs.length > 50) eventLogs.pop(); // keep top 50
  
  // Custom event to trigger overlay updates
  window.dispatchEvent(new CustomEvent('aria-analytics-logged', { detail: log }));
}

export const analytics = {
  /**
   * Initializes GA4, Meta Pixel, and Hotjar dynamically.
   * Uses low-priority timeout/deferral to avoid blocking critical rendering.
   */
  init() {
    if (typeof window === 'undefined') return;

    // Postpone the inject by 2.5 seconds to ensure stellar Lighthouse Scores
    setTimeout(() => {
      // 1. Google Analytics 4 (GA4) - Simulated Global Hook & Script
      if (!window.dataLayer) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() {
          // eslint-disable-next-line prefer-rest-params
          window.dataLayer?.push(arguments);
        };
        window.gtag('js', new Date());
        window.gtag('config', 'G-ARIA123456');

        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-ARIA123456';
        document.head.appendChild(gaScript);
        appendLog('System', 'GA4 Script Injected', { trackingId: 'G-ARIA123456' });
      }

      // 2. Meta Pixel Setup
      if (!window.fbq) {
        window.fbq = function fbq() {
          // eslint-disable-next-line prefer-rest-params
          const args = Array.from(arguments);
          appendLog('Meta Pixel', args[0], args[1] || {});
        };
        const fbScript = document.createElement('script');
        fbScript.async = true;
        fbScript.textContent = `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window,document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '9876543210');
        `;
        document.head.appendChild(fbScript);
        appendLog('System', 'Meta Pixel Script Injected', { pixelId: '9876543210' });
      }

      // 3. Hotjar Setup
      if (!window.hj) {
        window._hjSettings = { hjid: 456789, hjsv: 6 };
        window.hj = function hj() {
          // eslint-disable-next-line prefer-rest-params
          const args = Array.from(arguments);
          appendLog('System', 'Hotjar Trigger', { details: args });
        };
        const hjScript = document.createElement('script');
        hjScript.async = true;
        hjScript.src = `https://static.hotjar.com/c/hotjar-${window._hjSettings.hjid}.js?sv=${window._hjSettings.hjsv}`;
        document.head.appendChild(hjScript);
        appendLog('System', 'Hotjar Script Injected', { hjid: 456789, hjsv: 6 });
      }

    }, 2500);
  },

  trackPageView(url: string) {
    appendLog('System', 'Pageview', { path: url });
    
    // Dispatch to GA4
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: url,
        page_title: document.title
      });
      appendLog('GA4', 'page_view', { page_path: url, page_title: document.title });
    }

    // Dispatch to FB Pixel
    if (window.fbq) {
      window.fbq('track', 'PageView');
    }
  },

  trackViewItem(product: AnalyticsProduct) {
    const payload = {
      currency: 'INR',
      value: product.price,
      items: [{
        item_id: String(product.id),
        item_name: product.name,
        price: product.price,
        item_category: product.category || 'Apparel',
        item_size: product.size || 'M',
        quantity: 1
      }]
    };

    appendLog('System', 'View Item', payload);

    if (window.gtag) {
      window.gtag('event', 'view_item', payload);
      appendLog('GA4', 'view_item', payload);
    }

    if (window.fbq) {
      window.fbq('track', 'ViewContent', {
        content_name: product.name,
        content_category: product.category || 'Apparel',
        content_ids: [String(product.id)],
        content_type: 'product',
        value: product.price,
        currency: 'INR'
      });
    }
  },

  trackAddToCart(product: AnalyticsProduct, quantity = 1) {
    const payload = {
      currency: 'INR',
      value: product.price * quantity,
      items: [{
        item_id: String(product.id),
        item_name: product.name,
        price: product.price,
        item_category: product.category || 'Apparel',
        item_size: product.size || 'M',
        quantity
      }]
    };

    appendLog('System', 'Added to Cart', payload);

    if (window.gtag) {
      window.gtag('event', 'add_to_cart', payload);
      appendLog('GA4', 'add_to_cart', payload);
    }

    if (window.fbq) {
      window.fbq('track', 'AddToCart', {
        content_name: product.name,
        content_ids: [String(product.id)],
        content_type: 'product',
        value: product.price * quantity,
        currency: 'INR'
      });
    }
  },

  trackBeginCheckout(items: AnalyticsProduct[], totalAmount: number) {
    const payload = {
      currency: 'INR',
      value: totalAmount,
      items: items.map(item => ({
        item_id: String(item.id),
        item_name: item.name,
        price: item.price,
        item_category: item.category || 'Apparel',
        item_size: item.size || 'M',
        quantity: item.quantity || 1
      }))
    };

    appendLog('System', 'Initiated Checkout', payload);

    if (window.gtag) {
      window.gtag('event', 'begin_checkout', payload);
      appendLog('GA4', 'begin_checkout', payload);
    }

    if (window.fbq) {
      window.fbq('track', 'InitiateCheckout', {
        content_ids: items.map(item => String(item.id)),
        num_items: items.length,
        value: totalAmount,
        currency: 'INR'
      });
    }
  },

  trackPurchase(items: AnalyticsProduct[], transactionData: { transactionId: string; subtotal: number; couponCode?: string; discount?: number }) {
    const payload = {
      transaction_id: transactionData.transactionId,
      currency: 'INR',
      value: transactionData.subtotal,
      coupon: transactionData.couponCode || 'None',
      discount: transactionData.discount || 0,
      items: items.map(item => ({
        item_id: String(item.id),
        item_name: item.name,
        price: item.price,
        item_category: item.category || 'Apparel',
        item_size: item.size || 'M',
        quantity: item.quantity || 1
      }))
    };

    appendLog('System', 'Purchase Completed', payload);

    if (window.gtag) {
      window.gtag('event', 'purchase', payload);
      appendLog('GA4', 'purchase', payload);
    }

    if (window.fbq) {
      window.fbq('track', 'Purchase', {
        content_ids: items.map(item => String(item.id)),
        content_type: 'product',
        value: transactionData.subtotal,
        currency: 'INR',
        order_id: transactionData.transactionId
      });
    }
  }
};
