import React, { useState } from 'react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { Search, ChevronDown, ChevronUp, AlertCircle, HelpCircle } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

interface FAQItem {
  q: string;
  a: string;
  category: string;
}


const ALL_FAQS: FAQItem[] = [
  // Category: general
  {
    category: "general",
    q: "Who is Aria and where are garments manufactured?",
    a: "Aria is a premium fashion destination born in Bengaluru. We partner directly with 12 authentic weaver groups across Rajasthan, Andhra, and Madhya Pradesh to create elite couture utilizing legal organic handlooms."
  },
  {
    category: "general",
    q: "Are the designs exclusive to Aria?",
    a: "Yes! Every print, block embroidery layout, and custom zari border is sketched in-house by our Bengaluru design guild. We do not engage in generic wholesale trading or mass-cloned designs."
  },
  {
    category: "general",
    q: "Do you have any physical stores where I can try on clothes?",
    a: "We operate as an direct-to-consumer online fashion house to bypass distributor markups. We do hold periodic style pop-up kiosks in Bengaluru, Mumbai, and New Delhi."
  },

  // Category: orders
  {
    category: "orders",
    q: "How can I track my package live?",
    a: "Once your package is hand-scanned by our logistics partners (Blue Dart/Delhivery), a live tracking URL is sent via SMS and Email. You can also query your state live using our 'Track My Order' widget on the Contact page."
  },
  {
    category: "orders",
    q: "Can I edit the shipping address after registering my order?",
    a: "Address edits are accepted within 2 hours of payment registration. Please dispatch an urgent WhatsApp text to +91 99002 23344 with your ORD ticket key."
  },
  {
    category: "orders",
    q: "What payment routes do you support? Is COD safe?",
    a: "We integrate Razorpay gateways supporting Google Pay, Paytm, credit/debit cards, and netbanking. COD is absolutely safe and covered up to ₹25,000 with a simple processing fee of ₹49."
  },
  {
    category: "orders",
    q: "Can I ship to a remote army encampment or rural PIN code?",
    a: "Yes! Delhivery Premium networks cover virtually all postal zip points, including remote rural destinations. Slower transits might apply."
  },

  // Category: sizing
  {
    category: "sizing",
    q: "What should I do if my chest measures between sizes?",
    a: "For traditional Indian wear and Kurtis, custom ease is helpful. We highly suggest selecting the larger size (e.g., choose Size M if your chest measures 37 inches)."
  },
  {
    category: "sizing",
    q: "Will the colors bleeding occur during machine wash?",
    a: "True hand-dyed organic textiles may release minor superficial hues on their initial cleanse. We urge patrons to dry-clean luxury silks or cold-wash natural cotton separately."
  },
  {
    category: "sizing",
    q: "Do you support tailored lengths or customized sleeves?",
    a: "Our core collections are pre-woven. For customized bespoke fits, dial our helpline to query if handcraft tailoring slots are open for that weave."
  },

  // Category: returns
  {
    category: "returns",
    q: "What is the return fee? Who covers pickup?",
    a: "We hold a 15-day hassle-free return guarantee. Returns are completely free with zero processing charges or pick-ups deductions."
  },
  {
    category: "returns",
    q: "What happens if I return a portion of a bundle set?",
    a: "In multiple item bundles or promotional buy-2-get-1 sales, your refund is computed proportionally based on the individual cost of the retained articles."
  },
  {
    category: "returns",
    q: "Where is the refunds payout routed?",
    a: "Refunds route straight to your starting source path (credit card or UPI account) in 5-7 banking days. COD returns require registering bank coordinates in your support ticket."
  },

  // Category: craft
  {
    category: "craft",
    q: "Does Aria hold authentic Handloom Mark registry?",
    a: "Yes! Every legacy silk edit is dispatched with authentic handloom and silk-mark security certificates, validating genuine hand-woven origins."
  }
];

export default function FAQPage() {
  useSEO({
    title: 'Heritage Help Desk & FAQ | Aria Handlooms',
    description: 'Find answers about our certified weavers, organic Rajasthan cottons, Baluchari zari sarees, delivery periods across India, and our complementary free return and pickup guidelines.',
    ogTitle: 'Aria Heritage Wear - FAQ & Support',
    ogDescription: 'Get answers regarding authentic weaver clusters, customized tailoring, shipping states, or return queries.',
    structuredData: {
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Who is Aria and where are garments manufactured?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Aria is a premium fashion destination born in Bengaluru. We partner directly with 12 authentic weaver groups across Rajasthan, Andhra, and Madhya Pradesh to create elite couture utilizing legal organic handlooms.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Does Aria hold authentic Handloom Mark registry?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes! Every legacy silk edit is dispatched with authentic handloom and silk-mark security certificates, validating genuine hand-woven origins.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What happens if I return a portion of a bundle set?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'In multiple item bundles or promotional buy-2-get-1 sales, your refund is computed proportionally based on the individual cost of the retained articles.'
          }
        }
      ]
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<string | null>(null);

  // Filter content
  const filteredFaqs = ALL_FAQS.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleAccordion = (qText: string) => {
    setOpenFaqIdx(openFaqIdx === qText ? null : qText);
  };

  const renderFaqAccordions = (catName: string) => {
    const items = filteredFaqs.filter(f => f.category === catName);
    
    if (items.length === 0) {
      return (
        <p className="text-gray-400 text-xs italic">No matching queries found inside this index.</p>
      );
    }

    return (
      <div className="space-y-4">
        {items.map((item) => {
          const isOpen = openFaqIdx === item.q;
          return (
            <div key={item.q} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all bg-white hover:border-slate-200">
              <button
                onClick={() => toggleAccordion(item.q)}
                className="w-full flex justify-between items-center text-left p-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif text-sm sm:text-base font-bold text-primary text-slate-800 leading-snug">
                  {item.q}
                </span>
                <span className="ml-4 shrink-0 p-1.5 rounded-lg bg-slate-50 text-secondary">
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed border-t border-slate-50 select-text">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const sections: LegalSection[] = [
    {
      id: "general-faqs",
      title: "1. Brand Identity & Heritage",
      content: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Frequently Asked brand inquiries</p>
          {renderFaqAccordions('general')}
        </div>
      )
    },
    {
      id: "orders-shipping",
      title: "2. Orders, Shipping & COD",
      content: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Inquiries regarding fulfillment</p>
          {renderFaqAccordions('orders')}
        </div>
      )
    },
    {
      id: "fitting-wear",
      title: "3. Size Selection & Wear Care",
      content: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Inquiries regarding fit or organic maintenance</p>
          {renderFaqAccordions('sizing')}
        </div>
      )
    },
    {
      id: "refunds-returns",
      title: "4. Returns, Pickups & Refunds",
      content: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Inquiries regarding cancellations or payouts</p>
          {renderFaqAccordions('returns')}
        </div>
      )
    },
    {
      id: "weaver-craft",
      title: "5. Legacy Artisanal Integrity",
      content: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Inquiries regarding organic looms certificates</p>
          {renderFaqAccordions('craft')}
        </div>
      )
    }
  ];

  // Render the search container in the right column prior to sections
  const customLayoutDescription = (
    <div className="space-y-4 w-full">
      <p className="text-white/80 text-xs sm:text-sm font-semibold max-w-lg">
        Search through our dynamic indices or navigate the categorized folders below.
      </p>
      
      {/* Search Input Box */}
      <div className="relative max-w-md w-full shrink-0 print:hidden mt-2">
        <input
          type="text"
          placeholder="Search e.g. 'COD, return window, shipping'..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-11 bg-white text-dark placeholder-slate-400 border border-slate-200 px-4 pl-11 rounded-xl text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-secondary/50 outline-none transition-all shadow-md"
        />
        <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
      </div>
    </div>
  );

  return (
    <LegalLayout
      title="Knowledge & Help Center"
      lastUpdated="May 25, 2026"
      description="Calculate your precise fit across our diverse range of Kurtis, suit sets, western apparel, and bottoms."
      sections={sections}
    />
  );
}
