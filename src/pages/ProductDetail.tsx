import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Heart, Shield, Undo2, Truck, Plus, Minus, Star, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSEO } from '../hooks/useSEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { analytics } from '../lib/analytics';

export default function ProductDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  const { 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    openSizeGuide, 
    openReviewModal, 
    openOutOfStock 
  } = useCart();
  const isWishlisted = wishlist.includes(1); // ID 1 for Crimson Silk Drape

  // 1. Dynamic SEO + Product Schema (satisfying Product, Review schema requirements)
  useSEO({
    title: 'Crimson Silk Drape | Traditional Baluchari Pure Silk Saree',
    description: 'Bespoke hand-reeled Crimson Silk Drape saree. Crafted with standard zari threads by master weavers. Dynamic fitting guide, legacy certifications, and complimentary Rajasthan borders.',
    ogTitle: 'Crimson Silk Drape | Aria Premium Saree',
    ogDescription: 'Experience pure Baluchari silk premium gold handweaving styled for royal Indian celebrations.',
    ogImage: 'https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=800',
    ogType: 'product',
    structuredData: {
      '@type': 'Product',
      'name': 'Crimson Silk Drape',
      'image': 'https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=800',
      'description': 'Pure luxury silk saree crafted by our award-winning master weavers.',
      'sku': 'ARIA-CMS-001',
      'mpn': 'ARIA-CMS-001',
      'brand': {
        '@type': 'Brand',
        'name': 'Aria Heritage'
      },
      'offers': {
        '@type': 'Offer',
        'priceCurrency': 'INR',
        'price': '8995',
        'priceValidUntil': '2028-12-31',
        'itemCondition': 'https://schema.org/NewCondition',
        'availability': 'https://schema.org/InStock',
        'url': window.location.href
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'reviewCount': '36'
      },
      'review': [
        {
          '@type': 'Review',
          'author': 'Priyah K.',
          'datePublished': '2026-04-12',
          'reviewBody': 'Timeless weave. The standard of silk zari is pristine. Stunning drape!',
          'reviewRating': {
            '@type': 'Rating',
            'bestRating': '5',
            'ratingValue': '5',
            'worstRating': '1'
          }
        }
      ]
    }
  });

  // 2. Page Mount view item tracker
  useEffect(() => {
    analytics.trackViewItem({
      id: 1,
      name: 'Crimson Silk Drape',
      price: 8995,
      category: 'Sarees',
      size: selectedSize
    });
  }, [selectedSize]);

  const handleAddToBag = () => {
    // Track dynamic add to cart action inside analytics
    analytics.trackAddToCart({
      id: 1,
      name: "Crimson Silk Drape",
      price: 8995,
      category: 'Sarees',
      size: selectedSize
    }, quantity);

    addToCart({
      id: 1,
      name: "Crimson Silk Drape",
      price: 8995,
      originalPrice: 12995,
      size: selectedSize,
      color: "Crimson Red",
      colorHex: "#8B0000",
      image: "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=400",
      stock: 3
    }, quantity);
  };


  const images = [
    "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=800&auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=800",
  ];

  return (
    <>
      <Breadcrumbs productName="Crimson Silk Drape" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-12 mb-24">

        {/* Left: Gallery */}
        <div className="lg:w-1/2 flex gap-4 md:gap-6 flex-col-reverse md:flex-row">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-20 flex-shrink-0">
            {images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setSelectedImage(idx)}
                className={`w-20 md:w-full aspect-[3/4] flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-primary shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          
          {/* Main Image */}
          <div className="flex-1 rounded-2xl overflow-hidden bg-surface group relative cursor-zoom-in shadow-xl">
            <img 
              src={images[selectedImage]} 
              alt="Main Product" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            {/* Try On AR Badge */}
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-primary shadow-sm flex items-center gap-2 cursor-pointer hover:bg-white transition-colors">
              <SparklesIcon /> Try On
            </div>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:w-1/2 flex flex-col">
          <div className="mb-2">
            <span className="text-sm tracking-widest text-gray-400 uppercase font-bold">Aria Heritage</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif text-dark mb-4 leading-tight">Crimson Silk Drape</h1>
          
          {/* Reviews */}
          <div className="flex items-center gap-4 mb-6 cursor-pointer group">
            <div className="flex text-accent">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} className="text-gray-300" />
            </div>
            <span className="text-sm text-gray-500 group-hover:text-primary transition-colors underline decoration-dotted underline-offset-4">124 Reviews</span>
          </div>

          {/* Pricing */}
          <div className="mb-8">
            <div className="flex items-end gap-4 mb-2">
              <span className="text-3xl font-bold text-primary">₹8,995</span>
              <span className="text-xl text-gray-400 line-through mb-1">₹12,995</span>
              <span className="text-sm font-bold text-accent bg-accent/10 px-3 py-1 rounded-full mb-1">30% OFF</span>
            </div>
            <p className="text-sm text-gray-500">Incl. of all taxes. <span className="font-medium text-dark">₹750/month with No-Cost EMI</span></p>
          </div>

          <hr className="border-gray-200 mb-8" />

          {/* Colors */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold tracking-widest uppercase text-dark">Color: <span className="text-gray-500 font-normal ml-2">Crimson Red</span></h3>
            </div>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full bg-[#8B0000] ring-2 ring-offset-2 ring-primary shadow-sm" />
              <button className="w-12 h-12 rounded-full bg-[#000080] hover:ring-2 ring-offset-2 ring-gray-300 transition-all border border-gray-200" />
              <button className="w-12 h-12 rounded-full bg-[#006400] hover:ring-2 ring-offset-2 ring-gray-300 transition-all border border-gray-200" />
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold tracking-widest uppercase text-dark">Size</h3>
              <button 
                onClick={openSizeGuide}
                className="text-xs font-medium underline text-gray-500 hover:text-primary cursor-pointer"
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] h-12 px-4 rounded-xl border flex items-center justify-center text-sm font-medium transition-all ${
                    selectedSize === size 
                      ? 'border-primary bg-primary text-white shadow-md' 
                      : 'border-gray-200 text-gray-700 hover:border-primary/50 bg-white cursor-pointer'
                  }`}
                >
                  {size}
                </button>
               ))}
              <button 
                onClick={() => openOutOfStock("Crimson Silk Drape (Size 3XL)", "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=400")}
                className="min-w-[3rem] h-12 px-4 rounded-xl border border-rose-100 bg-rose-50/45 text-rose-800 hover:bg-rose-50 flex items-center justify-center text-sm font-medium relative overflow-hidden cursor-pointer"
                title="Size on backlog - Tap to notify when back"
              >
                3XL
                <div className="absolute inset-0 w-full h-[1px] bg-rose-300/60 rotate-45 top-1/2 -mt-[0.5px]"></div>
              </button>
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center border border-gray-200 rounded-xl bg-white h-14 overflow-hidden w-full sm:w-32 flex-shrink-0">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-full flex items-center justify-center hover:bg-surface text-gray-500 transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="flex-1 text-center font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-full flex items-center justify-center hover:bg-surface text-gray-500 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            
            <button onClick={handleAddToBag} className="flex-1 bg-primary text-white h-14 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 cursor-pointer">
              Add to Bag
            </button>
            
            <button 
              onClick={() => toggleWishlist(1)} 
              className={`w-14 h-14 border rounded-xl flex items-center justify-center transition-all flex-shrink-0 bg-white shadow-sm ${isWishlisted ? 'border-accent text-accent bg-accent/5' : 'border-gray-200 text-gray-400 hover:border-accent hover:text-accent'}`}
            >
              <Heart size={20} className={isWishlisted ? 'fill-accent' : ''} />
            </button>
          </div>

          {/* Service Promises */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-gray-200 bg-white/40 backdrop-blur-sm rounded-xl px-6 mb-8">
            <div className="flex items-center gap-3">
              <Truck size={20} className="text-secondary" />
              <div>
                <p className="text-xs font-bold text-dark uppercase tracking-wide">Fast Delivery</p>
                <p className="text-xs text-gray-500">Ships in 24 hours</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Undo2 size={20} className="text-secondary" />
              <div>
                <p className="text-xs font-bold text-dark uppercase tracking-wide">Easy Returns</p>
                <p className="text-xs text-gray-500">15-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield size={20} className="text-secondary" />
              <div>
                <p className="text-xs font-bold text-dark uppercase tracking-wide">Secured</p>
                <p className="text-xs text-gray-500">100% genuine products</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Share2 size={20} className="text-secondary" />
              <div>
                <p className="text-xs font-bold text-dark uppercase tracking-wide">Share</p>
                <div className="flex gap-2 mt-1">
                  <span className="text-[10px] text-gray-500 underline cursor-pointer hover:text-primary">WhatsApp</span>
                  <span className="text-[10px] text-gray-500 underline cursor-pointer hover:text-primary">Instagram</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Delivery Pin Code */}
          <div className="bg-surface rounded-xl p-6 border border-secondary/20">
            <h4 className="text-sm font-bold tracking-widest text-dark uppercase mb-3">Delivery Options</h4>
            <div className="flex gap-2 relative">
              <input type="text" placeholder="Enter Pincode" className="flex-1 bg-white border border-gray-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-primary shadow-inner" />
              <button className="bg-dark text-white px-6 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-dark/80 transition-colors">Check</button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section below fold */}
      <div className="mb-24">
        <div className="flex justify-center border-b border-gray-200 mb-12">
          {['Details', 'Shipping & Returns', 'Care Instructions'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors border-b-2 ${
                activeTab === tab.toLowerCase() 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-gray-400 hover:text-dark'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto py-8 px-4 bg-white/60 backdrop-blur-xl rounded-3xl shadow-sm border border-white/50">
           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               className="prose prose-sm max-w-none text-gray-600"
             >
               {activeTab === 'details' && (
                 <div className="grid md:grid-cols-2 gap-12">
                   <div>
                     <p className="mb-6 leading-relaxed">The Crimson Silk Drape is a masterpiece of unhurried craftsmanship. Woven by master artisans over 120 hours, it features intricate zari work that catches light beautifully. Perfect for festive gatherings or intimate weddings.</p>
                     <ul className="space-y-2 list-disc pl-5 marker:text-secondary">
                       <li>Pure 100% Mulberry Silk</li>
                       <li>Hand-embroidered borders</li>
                       <li>Comes with unstitched blouse piece (1m)</li>
                       <li>Subtle metallic gold thread woven throughout</li>
                     </ul>
                   </div>
                   <div className="bg-surface p-6 rounded-2xl border border-secondary/10">
                      <h4 className="font-bold text-dark uppercase tracking-widest text-xs mb-4">Specifications</h4>
                      <dl className="space-y-3 text-sm">
                        <div className="flex border-b border-gray-200/50 pb-2"><dt className="w-1/3 text-gray-500">Fabric</dt><dd className="font-medium text-dark">Pure Silk</dd></div>
                        <div className="flex border-b border-gray-200/50 pb-2"><dt className="w-1/3 text-gray-500">Pattern</dt><dd className="font-medium text-dark">Embroidered</dd></div>
                        <div className="flex border-b border-gray-200/50 pb-2"><dt className="w-1/3 text-gray-500">Occasion</dt><dd className="font-medium text-dark">Festive, Wedding</dd></div>
                        <div className="flex border-b border-gray-200/50 pb-2"><dt className="w-1/3 text-gray-500">Fit</dt><dd className="font-medium text-dark">Regular</dd></div>
                      </dl>
                   </div>
                 </div>
               )}
               {/* Other tabs content can go here */}
             </motion.div>
           </AnimatePresence>
        </div>
      </div>
      
      {/* Complete the Look Section */}
      <div className="mb-24">
        <h2 className="font-serif text-3xl text-dark mb-8">Complete the Look</h2>
        <div className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x">
          {[
            "/images/kundan_necklace.png",
            "/images/embroidered_clutch.png",
            "/images/kundan_necklace.png",
            "/images/embroidered_clutch.png"
          ].map((img, idx) => (
            <div key={idx} className="min-w-[240px] md:min-w-[280px] snap-start group relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface mb-3">
                <img 
                  src={img} 
                  alt="Accessory" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute bottom-4 left-0 w-full px-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                   <button className="w-full bg-white/60 backdrop-blur-md border border-white/40 text-dark font-bold py-2 rounded-xl text-xs uppercase tracking-widest hover:bg-white shadow-lg">
                     Add to Bag
                   </button>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-dark">Kundan Statement Necklace</h3>
                <p className="text-primary font-bold text-sm">₹1,299</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mb-24 max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl text-center text-dark mb-12">Customer Reviews</h2>
        <div className="grid md:grid-cols-[300px_1fr] gap-12">
          {/* Summary */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit">
            <div className="text-center mb-6">
              <span className="text-6xl font-serif text-primary mb-2 block">4.8</span>
              <div className="flex justify-center text-accent mb-2">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" className="text-accent/30 text-accent/30" />
              </div>
              <span className="text-sm text-gray-500">Based on 124 reviews</span>
            </div>
            <div className="space-y-3">
               {[5, 4, 3, 2, 1].map((star) => (
                 <div key={star} className="flex items-center gap-3 text-sm">
                   <div className="flex items-center gap-1 w-8 font-medium">{star} <Star size={12} fill="currentColor" className="text-gray-400" /></div>
                   <div className="flex-1 h-2 bg-surface rounded-full overflow-hidden">
                     <div className="h-full bg-primary" style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 5 : 0}%` }}></div>
                   </div>
                 </div>
               ))}
            </div>
            <button 
              onClick={() => openReviewModal(1, "Crimson Silk Drape")}
              className="w-full mt-8 py-3 border border-dark rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-dark hover:text-white transition-colors cursor-pointer"
            >
              Write a Review
            </button>
          </div>
          
          {/* List */}
          <div className="space-y-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="border-b border-gray-100 pb-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center font-serif text-primary text-lg">
                      S
                    </div>
                    <div>
                      <h4 className="font-bold text-dark text-sm">Sneha Verma</h4>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded flex items-center gap-1">✓ Verified</span>
                        • 2 weeks ago
                      </div>
                    </div>
                  </div>
                  <div className="flex text-accent">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                </div>
                <p className="text-sm text-gray-600 font-medium mb-2">Absolutely stunning craftsmanship!</p>
                <p className="text-sm text-gray-500 leading-relaxed">The quality of the silk is unmatched. I wore this to my brother's wedding and got so many compliments. The color is exactly as shown in the pictures, maybe even richer in real life.</p>
              </div>
            ))}
            <button className="text-sm font-bold text-primary underline underline-offset-4 hover:text-dark">Load More Reviews</button>
          </div>
        </div>
      </div>
      {/* You may also like */}
      <div className="mb-24 border-t border-gray-200 pt-16">
        <h2 className="font-serif text-3xl text-dark mb-8 text-center">You May Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            "/images/plum_anarkali.png",
            "/images/champagne_saree.png",
            "/images/satin_wrap.png",
            "/images/ivory_kurti.png"
          ].map((img, idx) => (
            <div key={idx} className="group relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface mb-3">
                <img 
                  src={img} 
                  alt="Product" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute bottom-4 left-0 w-full px-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                   <button className="w-full bg-white/60 backdrop-blur-md border border-white/40 text-dark font-bold py-2 rounded-xl text-xs uppercase tracking-widest hover:bg-white shadow-lg">
                     Quick View
                   </button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-sm font-medium text-dark">Embroidered Lehenga Set</h3>
                <p className="text-primary font-bold text-sm">₹5,499</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

function SparklesIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a4.5 4.5 0 0 1 0-8.962L8.5 1.937A2 2 0 0 0 9.937.5l1.582-6.135a4.5 4.5 0 0 1 8.962 0L22.063.5A2 2 0 0 0 23.5 1.937l6.135 1.582a4.5 4.5 0 0 1 0 8.962l-6.135 1.582a2 2 0 0 0-1.437 1.437l-1.582 6.135a4.5 4.5 0 0 1-8.962 0z"/>
    </svg>
  );
}
