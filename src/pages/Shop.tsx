import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, X, ChevronDown, Heart, Eye, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useSEO } from '../hooks/useSEO';
import Breadcrumbs from '../components/Breadcrumbs';

const CATEGORIES = ["Kurties", "Sarees", "Western", "Lehengas"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
const COLORS = [
  { name: "Red", value: "#ef4444" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Green", value: "#10b981" },
  { name: "Black", value: "#111827" },
  { name: "White", value: "#ffffff" },
  { name: "Pink", value: "#ec4899" },
  { name: "Purple", value: "#8b5cf6" },
];
const FABRICS = ["Cotton", "Silk", "Georgette", "Rayon", "Denim"];
const OCCASIONS = ["Casual", "Office", "Party", "Festive", "Wedding"];

export default function Shop() {
  useSEO({
    title: 'Heritage Indian Collection | Handcrafted Luxe Weaves & Silks',
    description: 'Explore Aria’s complete registry of traditional craftsmanship. View premium silk sarees, Rajasthani kurties, handwoven lehengas, and fusion western dresses from authentic artisan clusters.',
    ogTitle: 'Handcrafted Heritage Collection | Aria Wear',
    ogDescription: 'Shop exquisite, historically authentic Indian wear woven sustainably by local master weavers.',
    structuredData: {
      '@type': 'CollectionPage',
      'name': 'Aria Heritage Indian Handloom Collection',
      'description': 'Handcrafted premium sarees, kurties, lehengas, and traditional wear.',
      'url': 'https://aria-artisanal.in/shop'
    }
  });

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(15000);
  const { addToCart, triggerFlyToCart, openQuickView } = useCart();


  // Mock Products
  const REAL_PRODUCT_IMAGES = [
    "/images/plum_anarkali.png",
    "/images/champagne_saree.png",
    "/images/satin_wrap.png",
    "/images/ivory_kurti.png",
    "/images/charcoal_jeans.png",
    "/images/gold_lehenga.png",
    "/images/printed_tunic.png",
    "/images/midi_dress.png",
    "/images/champagne_saree.png",
    "/images/embroidered_clutch.png",
    "/images/plum_anarkali.png",
    "/images/satin_wrap.png"
  ];

  const REAL_HOVER_IMAGES = [
    "/images/champagne_saree.png",
    "/images/plum_anarkali.png",
    "/images/ivory_kurti.png",
    "/images/satin_wrap.png",
    "/images/gold_lehenga.png",
    "/images/charcoal_jeans.png",
    "/images/midi_dress.png",
    "/images/printed_tunic.png",
    "/images/embroidered_clutch.png",
    "/images/champagne_saree.png",
    "/images/satin_wrap.png",
    "/images/plum_anarkali.png"
  ];

  const products = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    name: `Elegant Ensemble ${i + 1}`,
    price: 2999 + (i * 500),
    rating: 4 + (i % 2) * 0.5,
    image: REAL_PRODUCT_IMAGES[i % REAL_PRODUCT_IMAGES.length],
    hoverImage: REAL_HOVER_IMAGES[i % REAL_HOVER_IMAGES.length],
  }));

  const FilterSidebar = () => (
    <div className="flex flex-col gap-8">
      {/* Categories */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Categories</h3>
        <div className="space-y-2">
          {CATEGORIES.map(cat => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-primary transition-colors">
                <input type="checkbox" className="hidden peer" />
                <div className="w-3 h-3 bg-primary rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-sm text-gray-600 group-hover:text-dark">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Price</h3>
        <div>
          <input 
            type="range" 
            min="299" 
            max="15000" 
            value={priceRange} 
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
            <span>₹299</span>
            <span>₹{priceRange.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Size</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map(size => (
            <button key={size} className="w-10 h-10 border border-gray-200 rounded-lg text-xs font-medium hover:border-primary hover:text-primary transition-colors">
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Color</h3>
        <div className="flex flex-wrap gap-3">
          {COLORS.map(color => (
            <button 
              key={color.name} 
              className={`w-8 h-8 rounded-full border border-gray-200 shadow-sm`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Occasion</h3>
        <div className="space-y-2">
          {OCCASIONS.map(occ => (
            <label key={occ} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-primary transition-colors">
                <input type="checkbox" className="hidden peer" />
                <div className="w-3 h-3 bg-primary rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-sm text-gray-600 group-hover:text-dark">{occ}</span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Fabric */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Fabric</h3>
        <div className="space-y-2">
          {FABRICS.map(fab => (
            <label key={fab} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-primary transition-colors">
                <input type="checkbox" className="hidden peer" />
                <div className="w-3 h-3 bg-primary rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-sm text-gray-600 group-hover:text-dark">{fab}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Brand</h3>
        <div className="space-y-2">
          {["Aria Heritage", "Luxe By Aria", "Aria Basics", "Studio Edition"].map(brand => (
            <label key={brand} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-primary transition-colors">
                <input type="checkbox" className="hidden peer" />
                <div className="w-3 h-3 bg-primary rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-sm text-gray-600 group-hover:text-dark">{brand}</span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Rating */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-dark border-b border-gray-200 pb-2">Rating</h3>
        <div className="space-y-2">
          {[{label: "4★ & above", val: 4}, {label: "3★ & above", val: 3}].map(rating => (
            <label key={rating.label} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-primary transition-colors">
                <input type="radio" name="rating" className="hidden peer" />
                <div className="w-3 h-3 bg-primary rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-sm text-gray-600 group-hover:text-dark">{rating.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumbs />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header & Active Filters */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-serif text-dark mb-4">Shop</h1>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-gray-500 font-medium">Showing 124 products</p>
          
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden flex items-center gap-2 border border-secondary/30 px-4 py-2 rounded-full text-sm font-medium bg-white/50 backdrop-blur-sm"
              onClick={() => setIsMobileFilterOpen(true)}
            >
              <Filter size={16} /> Filters
            </button>
            
            <div className="relative group">
              <button className="flex items-center gap-2 border border-secondary/30 px-4 py-2 rounded-full text-sm font-medium bg-white/50 backdrop-blur-sm">
                Sort: Newest <ChevronDown size={14} />
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 bg-white/90 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 overflow-hidden">
                <div className="flex flex-col py-2">
                  <button className="px-4 py-2 text-sm text-left hover:bg-surface transition-colors font-medium text-primary">Newest</button>
                  <button className="px-4 py-2 text-sm text-left hover:bg-surface transition-colors text-gray-600">Price: Low to High</button>
                  <button className="px-4 py-2 text-sm text-left hover:bg-surface transition-colors text-gray-600">Price: High to Low</button>
                  <button className="px-4 py-2 text-sm text-left hover:bg-surface transition-colors text-gray-600">Popular</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Active Filter Chips */}
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-surface border border-secondary/20 rounded-full text-xs font-medium">
            Sarees <button><X size={12} className="hover:text-primary transition-colors" /></button>
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-surface border border-secondary/20 rounded-full text-xs font-medium">
            Silk <button><X size={12} className="hover:text-primary transition-colors" /></button>
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-surface border border-secondary/20 rounded-full text-xs font-medium text-accent">
            Clear All
          </span>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <FilterSidebar />
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {products.map(product => (
                  <div key={product.id} className="group relative">
                    <Link to={`/shop/product/${product.id}`} className="block">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface mb-3">
                        <img 
                          src={product.image} 
                          alt="" 
                          className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0" 
                        />
                        <img 
                          src={product.hoverImage} 
                          alt="" 
                          className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" 
                        />
                        
                        {/* Quick Add and Quick View Row */}
                        <div className="absolute bottom-4 left-0 w-full px-4 flex gap-2 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <button 
                            className="flex-1 bg-white/75 backdrop-blur-md border border-white/40 text-dark font-bold py-2 rounded-xl text-[10px] uppercase tracking-widest flex items-center justify-center gap-1 hover:bg-white transition-all shadow-lg cursor-pointer transform hover:scale-[1.02]" 
                            onClick={(e) => {
                              e.preventDefault();
                              openQuickView({
                                id: product.id,
                                title: product.name,
                                price: product.price,
                                image: product.image
                              });
                            }}
                          >
                            <Eye size={12} /> View
                          </button>
                          <button 
                            className="flex-1 bg-primary text-white font-bold py-2 rounded-xl text-[10px] uppercase tracking-widest flex items-center justify-center gap-1 hover:bg-neutral-900 transition-all shadow-lg border border-primary transform hover:scale-[1.02] cursor-pointer" 
                            onClick={(e) => {
                              e.preventDefault();
                              triggerFlyToCart(product.image, e.clientX, e.clientY);
                              addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                size: "M",
                                color: "Heritage Hue",
                                colorHex: "#C9A96E",
                                image: product.image
                              }, 1);
                            }}
                          >
                            <ShoppingBag size={12} /> + Bag
                          </button>
                        </div>

                        {/* Wishlist */}
                        <button 
                          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-dark hover:text-accent hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                          onClick={(e) => e.preventDefault()}
                        >
                          <Heart size={16} />
                        </button>
                      </div>
                      <div className="px-1">
                        <h3 className="text-sm font-medium text-dark truncate mb-1">{product.name}</h3>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex items-center text-accent text-[10px]">
                            ★ {product.rating}
                          </div>
                        </div>
                        <p className="text-primary font-bold text-sm">₹{product.price.toLocaleString()}</p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
              
              {/* Pagination */}
              <div className="mt-16 flex justify-center gap-2">
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-sm font-medium hover:border-primary hover:text-primary transition-colors">&lt;</button>
                <button className="w-10 h-10 rounded-full bg-primary text-white border border-primary flex items-center justify-center text-sm font-medium shadow-md">1</button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-sm font-medium hover:border-primary hover:text-primary transition-colors">2</button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-sm font-medium hover:border-primary hover:text-primary transition-colors">3</button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-sm font-medium hover:border-primary hover:text-primary transition-colors">&gt;</button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-24 h-24 mb-6 rounded-full bg-surface flex items-center justify-center">
                <Filter size={40} className="text-gray-400" />
              </div>
              <h3 className="font-serif text-2xl text-dark mb-2">No products found</h3>
              <p className="text-gray-500 mb-8 max-w-sm">We couldn't find anything matching your current filters. Try removing some filters to see more results.</p>
              <button 
                className="bg-primary text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
                onClick={() => setPriceRange(15000)}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-dark/40 backdrop-blur-sm z-50 md:hidden"
              onClick={() => setIsMobileFilterOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 right-0 w-[85vw] bg-white/95 backdrop-blur-xl z-50 md:hidden flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="font-serif text-2xl text-dark">Filters</h2>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 border border-gray-200 rounded-full hover:bg-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <FilterSidebar />
              </div>
              <div className="p-6 border-t border-gray-200 flex gap-4 bg-white/50 backdrop-blur-md">
                <button 
                  className="flex-1 py-3 border border-dark rounded-xl text-sm font-bold uppercase tracking-widest"
                  onClick={() => setIsMobileFilterOpen(false)}
                >
                  Clear All
                </button>
                <button 
                  className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-bold uppercase tracking-widest shadow-lg"
                  onClick={() => setIsMobileFilterOpen(false)}
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}
