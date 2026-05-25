import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Percent, 
  Flame, 
  Users, 
  Sparkles, 
  Copy, 
  Check, 
  CreditCard, 
  Plus, 
  ShoppingCart, 
  Info, 
  Tag, 
  Gift 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FlipCountdown } from '../components/FlipCountdown';

// Define localized campaign products specifically tailored for the Under 499/999/1499 filters
interface CampaignProduct {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  stockLeft: number;
  viewsCount: number;
  tag?: string;
}

const CAMPAIGN_PRODUCTS: CampaignProduct[] = [
  {
    id: "sale-1",
    title: "Embellished Silk Potli Bag",
    price: 449,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800",
    stockLeft: 3,
    viewsCount: 142,
    tag: "Traditional Accents"
  },
  {
    id: "sale-2",
    title: "Gold-Plated Kundan Jhumkas",
    price: 490,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800",
    stockLeft: 2,
    viewsCount: 98,
    tag: "Bestseller"
  },
  {
    id: "sale-3",
    title: "Ivory Cotton Festive Dupatta",
    price: 399,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1583391733975-0a1fb86e3f05?q=80&w=800",
    stockLeft: 5,
    viewsCount: 56,
  },
  {
    id: "sale-4",
    title: "Floral Printed Summer Kurti",
    price: 899,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800",
    stockLeft: 4,
    viewsCount: 224,
    tag: "Trending Now"
  },
  {
    id: "sale-5",
    title: "Indigo Indigo-Dye Cotton Dress",
    price: 950,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800",
    stockLeft: 1,
    viewsCount: 310,
    tag: "Midnight Deal"
  },
  {
    id: "sale-6",
    title: "Brocade Jutti / Slip-Ons",
    price: 849,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800",
    stockLeft: 6,
    viewsCount: 75,
  },
  {
    id: "sale-7",
    title: "Dusty Rose Silk Saree",
    price: 1399,
    originalPrice: 4500,
    image: "https://images.unsplash.com/photo-1615886566453-6ec29505dfad?q=80&w=800",
    stockLeft: 3,
    viewsCount: 412,
    tag: "Absolute Steal"
  },
  {
    id: "sale-8",
    title: "Crushed Silk Flared Palazzo",
    price: 1290,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800",
    stockLeft: 2,
    viewsCount: 167,
    tag: "Luxury Blend"
  },
  {
    id: "sale-9",
    title: "Chanderi Embroidered Dupatta",
    price: 1150,
    originalPrice: 3200,
    image: "https://images.unsplash.com/photo-1595967734970-c102b713917e?q=80&w=800",
    stockLeft: 4,
    viewsCount: 88,
  }
];

export default function Sale() {
  const { addToCart, addToast } = useCart();
  const [activeFilter, setActiveFilter] = useState<'all' | 'under499' | 'under999' | 'under1499'>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedOffer, setExpandedOffer] = useState<number | null>(null);

  // Live Countdown Timer (Ends in 05h 45m 12s simulated loop)
  const [countdown, setCountdown] = useState({
    hours: 4,
    minutes: 36,
    seconds: 40
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset simulated loop
          return { hours: 4, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format time util
  const pad = (num: number) => num.toString().padStart(2, '0');

  // Filter items matching tiers
  const filteredProducts = CAMPAIGN_PRODUCTS.filter(item => {
    if (activeFilter === 'under499') return item.price <= 499;
    if (activeFilter === 'under999') return item.price <= 999;
    if (activeFilter === 'under1499') return item.price <= 1499;
    return true; // all
  });

  // Calculate percentage discount
  const getDiscountPercent = (price: number, original: number) => {
    return Math.round(((original - price) / original) * 100);
  };

  // Click Copy Coupon Utility
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast(`Coupon "${code}" copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="min-h-screen bg-surface py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Full-width Animated Hero Banner: Hot Plum & Luxury Gold */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2c0b1e] via-[#4a154b] to-[#2c0b1e] text-white p-8 md:p-14 shadow-2xl border border-secondary/25">
          {/* Ornamental Indian Floral Mandalas Overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#ffd700]/5 rounded-full filter blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#ffd700]/5 rounded-full filter blur-3xl -ml-16 -mb-16 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center md:text-left">
              <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/25 text-[#ffd700] text-xs font-bold tracking-widest uppercase">
                <Sparkles size={12} /> Seasonal Grandeur Unlocked
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wider leading-tight text-white uppercase">
                UPTO <span className="text-[#ffd700] underline decoration-[#ffd700]/40 underline-offset-8">70% OFF</span> ON COUTURE
              </h1>
              <p className="text-white/80 text-xs sm:text-sm tracking-widest uppercase max-w-xl font-light">
                Indulge in handpicked ethnic treasures, classic cotton weaves, and gilded accessories crafted for your finest celebrations.
              </p>
            </div>

            {/* Countdown Box */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center min-w-[280px]">
              <span className="block text-[10px] font-bold tracking-[0.2em] text-[#ffd700] uppercase mb-4">Luxe Offer Ends In:</span>
              <FlipCountdown hours={countdown.hours} minutes={countdown.minutes} seconds={countdown.seconds} />
            </div>
          </div>
        </div>

        {/* Filter Tabs Section */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-gray-100 pb-5">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Sale' },
              { id: 'under499', label: 'Under ₹499' },
              { id: 'under999', label: 'Under ₹999' },
              { id: 'under1499', label: 'Under ₹1499' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all cursor-pointer ${
                  activeFilter === tab.id 
                    ? 'border-primary bg-primary text-white shadow-md' 
                    : 'border-slate-200 hover:border-gray-400 bg-white text-gray-500 hover:text-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-400 tracking-wider font-medium">
            Displaying <span className="font-bold text-dark">{filteredProducts.length}</span> curated heirloom items
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const discPrice = getDiscountPercent(product.price, product.originalPrice);
              const isLowStock = product.stockLeft <= 3;
              
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-2xl border border-secondary/10 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Bold Campaign Percent Badges */}
                    <div className="absolute top-4 left-4 bg-accent text-white font-bold text-[10px] sm:text-xs tracking-widest leading-none px-3 py-1.5 rounded-full uppercase shadow-md flex items-center gap-1">
                      <Percent size={12} /> {discPrice}% OFF
                    </div>

                    {/* Social proof viewing tag */}
                    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm text-dark font-bold text-[9px] tracking-wider px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-sm font-mono">
                      <Users size={11} className="text-secondary" /> {product.viewsCount} VIEWING
                    </div>

                    {/* Optional Item Flag */}
                    {product.tag && (
                      <span className="absolute bottom-4 left-4 bg-primary text-secondary text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-widest shadow-sm">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Product Details Section */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-primary tracking-wide mb-1 transition-colors group-hover:text-secondary">
                        {product.title}
                      </h3>

                      {/* Pricing block with strikethroughs */}
                      <div className="flex items-baseline gap-2.5 mt-2">
                        <span className="text-base font-extrabold text-accent">₹{product.price.toLocaleString()}</span>
                        <span className="text-xs text-gray-400 line-through font-medium">₹{product.originalPrice.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="mt-5 space-y-3">
                      {/* Urgency low stock bar warning if low */}
                      <div className="h-6">
                        {isLowStock ? (
                          <div className="flex items-center gap-1 text-[10px] font-bold text-accent uppercase tracking-widest animate-pulse font-sans bg-accent/5 py-1 px-2.5 rounded-md inline-block">
                            <Flame size={12} /> Only {product.stockLeft} left in premium vaults!
                          </div>
                        ) : (
                          <div className="text-[10px] text-gray-400 font-semibold tracking-wider font-sans">
                            Vault verified • Ready to ship
                          </div>
                        )}
                      </div>

                      {/* Add directly to bag */}
                      <button
                        onClick={() => {
                          addToCart({
                            id: parseInt(product.id.split('-')[1]) || 50,
                            name: product.title,
                            price: product.price,
                            originalPrice: product.originalPrice,
                            image: product.image,
                            size: 'S',
                            color: 'Heritage Collection',
                            colorHex: '#C5A880'
                          });
                        }}
                        className="w-full h-11 border border-secondary text-primary group-hover:bg-primary group-hover:text-white rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 hover:bg-primary hover:text-white transition-all cursor-pointer"
                      >
                        <ShoppingCart size={13} /> Secure Luxe Piece
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic Custom Offers, Bank T&C, and Copyable Promo Codes Section */}
        <section className="bg-white rounded-3xl border border-secondary/15 p-6 md:p-10 shadow-sm space-y-8">
          <div>
            <h2 className="font-serif text-2xl font-bold uppercase text-primary tracking-wider mb-2">Member Rewards & Partner Offers</h2>
            <p className="text-gray-500 text-xs tracking-wide">Connect select premium credit services or utilize vouchers below to multiply checkout savings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bank Card 1 */}
            <div className="border border-slate-100 rounded-2xl p-5 bg-gradient-to-br from-slate-50 to-white/70 space-y-3 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                    <CreditCard size={15} />
                  </div>
                  <span className="text-[10px] font-extrabold text-primary tracking-widest uppercase">HDFC Infinia Exclusive</span>
                </div>
                <h4 className="text-sm font-bold text-dark">Get 10% Instant Discount Upto ₹1,500</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed font-semibold">Valid on signature card checkouts above ₹5,000.</p>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => setExpandedOffer(expandedOffer === 1 ? null : 1)}
                  className="text-[10px] font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <Info size={11} /> {expandedOffer === 1 ? 'Hide T&C' : 'Expand Full T&C'}
                </button>
                {expandedOffer === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, h: 0 }}
                    animate={{ opacity: 1, h: 'auto' }}
                    className="mt-2 text-[10px] text-gray-500 bg-white border border-slate-100 p-2.5 rounded-lg leading-relaxed font-semibold"
                  >
                    1. Limit once per customer signature card.<br />
                    2. Minimum order threshold of ₹5,000 after any promo applied.<br />
                    3. Offer expires June 30th, 2026.
                  </motion.div>
                )}
              </div>
            </div>

            {/* Bank Card 2 */}
            <div className="border border-slate-100 rounded-2xl p-5 bg-gradient-to-br from-slate-50 to-white/70 space-y-3 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-600">
                    <CreditCard size={15} />
                  </div>
                  <span className="text-[10px] font-extrabold text-primary tracking-widest uppercase">ICICI Wealth Select</span>
                </div>
                <h4 className="text-sm font-bold text-dark">Get Unlimited 5% Extra Reward Points</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed font-semibold">Earn accelerated reward tiers on all festive selections.</p>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => setExpandedOffer(expandedOffer === 2 ? null : 2)}
                  className="text-[10px] font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <Info size={11} /> {expandedOffer === 2 ? 'Hide T&C' : 'Expand Full T&C'}
                </button>
                {expandedOffer === 2 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-[10px] text-gray-500 bg-white border border-slate-100 p-2.5 rounded-lg leading-relaxed font-semibold"
                  >
                    1. Applies to credit transactions only.<br />
                    2. Points will credit standard bill cycle files within 30 banking days.<br />
                    3. No max limit constraint values apply.
                  </motion.div>
                )}
              </div>
            </div>

            {/* Bank Card 3 (Combo Offer info!) */}
            <div className="border border-secondary/15 rounded-2xl p-5 bg-gradient-to-br from-secondary/5 to-white/70 space-y-3 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <Gift size={15} />
                  </div>
                  <span className="text-[10px] font-extrabold text-[#9c7c3c] tracking-widest uppercase">Combo Couture Offer</span>
                </div>
                <h4 className="text-sm font-bold text-dark font-serif">Buy 2 Get 1 Complimentary Style</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed font-semibold">Add any 3 Sale items to Bag, the lowest priced piece is auto discounted to ₹0 at final checkout step.</p>
              </div>

              <div className="pt-3.5 border-t border-secondary/10">
                <span className="text-[9px] font-extrabold tracking-widest uppercase bg-[#ffd700]/15 text-[#8a651a] px-2.5 py-1 rounded-full inline-block">
                  Auto-Applied in Bag
                </span>
              </div>
            </div>
          </div>

          {/* Copyable Coupon Promos */}
          <div className="pt-4 border-t border-slate-50">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#9c7c3c] mb-4">Voucher Passcodes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { code: 'ARIA20', desc: 'Flat 20% on heirloom purchases above ₹3,999' },
                { code: 'FESTIVE500', desc: 'Flat 10% on accessories or traditional sarees' },
                { code: 'LUXE70', desc: 'Complimentary luxury gift wrapping + standard priority shipping' }
              ].map((promo) => (
                <div 
                  key={promo.code} 
                  className="flex items-center justify-between border border-dashed border-secondary/35 p-3.5 rounded-xl bg-slate-50 hover:bg-white transition-all group"
                >
                  <div className="space-y-1">
                    <span className="block text-xs font-black text-primary font-mono select-all tracking-wider">{promo.code}</span>
                    <span className="block text-[10px] text-gray-400 font-semibold">{promo.desc}</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(promo.code)}
                    className="p-2 hover:bg-secondary/10 text-secondary hover:text-primary transition-all rounded-lg cursor-pointer"
                    aria-label="Copy promotion code"
                  >
                    {copiedCode === promo.code ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
