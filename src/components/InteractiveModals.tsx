import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Star, Upload, Bell, CheckCircle2, Ticket, Sparkles, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

// HELPER: Simple Confetti Generator for Coupon Success Modal
const ConfettiItem: React.FC<{ index: number }> = ({ index }) => {
  const randomX = Math.random() * 320 - 160;
  const randomY = -120 - Math.random() * 200;
  const randomRotate = Math.random() * 720;
  const colors = ['#C9A96E', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'];
  const color = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 1, scale: 0.2, x: 0, y: 0, rotate: 0 }}
      animate={{ 
        opacity: [1, 1, 0], 
        scale: [0.2, 1.2, 0.4],
        x: randomX, 
        y: randomY, 
        rotate: randomRotate 
      }}
      transition={{ 
        duration: 2.2, 
        ease: [0.1, 0.8, 0.3, 1],
        delay: index * 0.02
      }}
      className="absolute w-2.5 h-2.5 rounded-sm"
      style={{ backgroundColor: color }}
    />
  );
};

export default function InteractiveModals() {
  const {
    cart,
    addToCart,
    triggerFlyToCart,
    
    // Quick View
    quickViewProduct,
    closeQuickView,
    
    // Size Guide
    isSizeGuideOpen,
    closeSizeGuide,
    
    // Write Review
    reviewModalProduct,
    closeReviewModal,
    
    // Coupon Success
    couponSavings,
    closeCouponSuccess,
    
    // Out Of Stock Notification
    outOfStockProduct,
    closeOutOfStock,
    
    addToast
  } = useCart();

  // 1. WELCOME POPUP STATE
  const [showWelcome, setShowWelcome] = useState(false);
  const [welcomeEmail, setWelcomeEmail] = useState('');
  const [welcomeSubmitted, setWelcomeSubmitted] = useState(false);

  // 2. EXIT INTENT STATE
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [exitIntentDismissed, setExitIntentDismissed] = useState(false);

  // 3. QUICK VIEW EXTRA STATES
  const [qvSelectedImage, setQvSelectedImage] = useState(0);
  const [qvSelectedSize, setQvSelectedSize] = useState('M');
  const [qvQuantity, setQvQuantity] = useState(1);

  // 5. REVIEW MODAL EXTRA STATES
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewHoverRating, setReviewHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewPhotos, setReviewPhotos] = useState<string[]>([]);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewDone, setReviewDone] = useState(false);

  // 7. OUT OF STOCK STATES
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyLoading, setNotifyLoading] = useState(false);
  const [notifyDone, setNotifyDone] = useState(false);

  // Refs for Focus Trap
  const quickViewRef = useRef<HTMLDivElement>(null);
  const sizeGuideRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLDivElement>(null);
  const couponRef = useRef<HTMLDivElement>(null);
  const outOfStockRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const exitIntentRef = useRef<HTMLDivElement>(null);

  // Welcome popup trigger
  useEffect(() => {
    const dismissedUntil = localStorage.getItem('aria_welcome_dismissed_until');
    const hasVisitedBefore = dismissedUntil && Number(dismissedUntil) > Date.now();
    
    if (!hasVisitedBefore) {
      const timer = setTimeout(() => {
        setShowWelcome(true);
      }, 3000); // Trigger after 3 seconds of first visit
      return () => clearTimeout(timer);
    }
  }, []);

  // Exit intent trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if cursor leaves to top of screen and not already triggered/dismissed
      if (e.clientY < 15 && !showExitIntent && !exitIntentDismissed) {
        setShowExitIntent(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [showExitIntent, exitIntentDismissed]);

  // Global ESC Key Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (quickViewProduct) closeQuickView();
        if (isSizeGuideOpen) closeSizeGuide();
        if (reviewModalProduct) closeReviewModal();
        if (couponSavings !== null) closeCouponSuccess();
        if (outOfStockProduct) closeOutOfStock();
        if (showWelcome) handleDismissWelcome();
        if (showExitIntent) setShowExitIntent(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quickViewProduct, isSizeGuideOpen, reviewModalProduct, couponSavings, outOfStockProduct, showWelcome, showExitIntent]);

  // Reset Quick View secondary fields when product changes
  useEffect(() => {
    if (quickViewProduct) {
      setQvSelectedImage(0);
      setQvSelectedSize('M');
      setQvQuantity(1);
      // Autofocus main element for accessibility
      setTimeout(() => {
        quickViewRef.current?.focus();
      }, 50);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (isSizeGuideOpen) {
      setTimeout(() => sizeGuideRef.current?.focus(), 50);
    }
  }, [isSizeGuideOpen]);

  useEffect(() => {
    if (reviewModalProduct) {
      setReviewRating(0);
      setReviewHoverRating(0);
      setReviewText('');
      setReviewTitle('');
      setReviewPhotos([]);
      setReviewDone(false);
      setTimeout(() => reviewRef.current?.focus(), 50);
    }
  }, [reviewModalProduct]);

  useEffect(() => {
    if (outOfStockProduct) {
      setNotifyEmail('');
      setNotifyDone(false);
      setTimeout(() => outOfStockRef.current?.focus(), 50);
    }
  }, [outOfStockProduct]);

  // WELCOME POPUP ACTIONS
  const handleDismissWelcome = () => {
    setShowWelcome(false);
    // Don't show again for 7 days
    const expiration = Date.now() + 7 * 24 * 60 * 60 * 1000;
    localStorage.setItem('aria_welcome_dismissed_until', expiration.toString());
  };

  const handleClaimDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!welcomeEmail || !welcomeEmail.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    setWelcomeSubmitted(true);
    addToast('Welcome offer activated! Check your inbox for the code.', 'success');
    
    // Dismiss after short time
    setTimeout(() => {
      handleDismissWelcome();
    }, 2200);
  };

  // EXIT INTENT ACTIONS
  const handleDismissExitIntent = () => {
    setShowExitIntent(false);
    setExitIntentDismissed(true);
  };

  const handleCopyExitCoupon = () => {
    navigator.clipboard.writeText('FESTIVE500');
    addToast('Coupon FESTIVE500 copied! 10% instant discount saved.', 'success');
    handleDismissExitIntent();
  };

  // QUICK VIEW ACTIONS
  const handleQvAddToBag = (e: React.MouseEvent) => {
    if (!quickViewProduct) return;
    
    triggerFlyToCart(quickViewProduct.image, e.clientX, e.clientY);
    
    addToCart({
      id: typeof quickViewProduct.id === 'string' && quickViewProduct.id.startsWith('p') 
          ? parseInt(quickViewProduct.id.slice(1)) 
          : parseInt(quickViewProduct.id),
      name: quickViewProduct.title,
      price: quickViewProduct.price,
      originalPrice: quickViewProduct.originalPrice,
      size: qvSelectedSize,
      color: "Heritage Hue",
      colorHex: "#C9A96E",
      image: quickViewProduct.image
    }, qvQuantity);

    closeQuickView();
  };

  // PHOTO UPLOADER MOCK
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const urls = Array.from(e.target.files).map(file => URL.createObjectURL(file as Blob));
      setReviewPhotos(prev => [...prev, ...urls]);
      addToast(`Attached ${e.target.files.length} snapshot(s) safely.`, 'success');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewRating === 0) {
      addToast('Please choose a star rating to post.', 'error');
      return;
    }
    if (!reviewText.trim()) {
      addToast('Please brief your review details.', 'error');
      return;
    }

    setReviewLoading(true);
    setTimeout(() => {
      setReviewLoading(false);
      setReviewDone(true);
      addToast('Thank you! Your artisan craft critique was submitted.', 'success');
      setTimeout(() => {
        closeReviewModal();
      }, 2000);
    }, 1500);
  };

  // OUT OF STOCK ACTION
  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail || !notifyEmail.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }

    setNotifyLoading(true);
    setTimeout(() => {
      setNotifyLoading(false);
      setNotifyDone(true);
      addToast('Back in stock notification logged successfully!', 'success');
      setTimeout(() => {
        closeOutOfStock();
      }, 2000);
    }, 1200);
  };

  // Renders placeholder gallery images for Quick View product
  const getQvImages = () => {
    if (!quickViewProduct) return [];
    return [
      quickViewProduct.image,
      "https://images.unsplash.com/photo-1595967734970-c102b713917e?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610030469983-98e550d615ef?q=80&w=600&auto=format&fit=crop",
    ];
  };

  const qvImages = getQvImages();

  return (
    <>
      <AnimatePresence>
        {/* 1. WELCOME POPUP MODAL (After 3s first visit) */}
        {showWelcome && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleDismissWelcome}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            {/* Dialog Container */}
            <motion.div 
              ref={welcomeRef}
              tabIndex={-1}
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 30 }}
              className="relative max-w-lg w-full bg-white max-sm:h-full max-sm:w-full max-sm:max-h-none rounded-3xl overflow-hidden shadow-2xl border border-secondary/15 flex flex-col justify-center outline-none pointer-events-auto"
            >
              {/* Image banner inside Popup */}
              <div className="h-44 bg-primary relative overflow-hidden flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1595967734970-c102b713917e?q=80&w=800" 
                  alt="Aria Craft" 
                  className="w-full h-full object-cover opacity-50 absolute inset-0 filter saturate-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="relative text-center text-white p-6 z-10">
                  <span className="font-serif italic text-sm text-[#ffd700] tracking-widest block mb-1">Aria Premium Weave</span>
                  <h3 className="font-serif text-2xl font-black uppercase tracking-wider">Welcome To Aria</h3>
                </div>
              </div>

              {/* Form Content */}
              <div className="p-8 sm:p-10 text-center space-y-6">
                {!welcomeSubmitted ? (
                  <>
                    <div className="space-y-2">
                      <span className="text-[11px] font-black tracking-widest text-[#9c7c3c] uppercase block">Exclusive First Visit Invite</span>
                      <h4 className="text-2xl font-serif text-dark font-black tracking-tight leading-tight">
                        Claim ₹200 OFF <br />
                        <span className="text-secondary">On Your First Order</span>
                      </h4>
                      <p className="text-xs text-gray-500 font-semibold max-w-sm mx-auto leading-relaxed">
                        Join our weavers circle to access secret edits, artisan custom size tailoring, and ₹200 checkout reduction instantly.
                      </p>
                    </div>

                    <form onSubmit={handleClaimDiscount} className="space-y-3.5 max-w-sm mx-auto">
                      <input 
                        type="email" 
                        required
                        value={welcomeEmail}
                        onChange={(e) => setWelcomeEmail(e.target.value)}
                        placeholder="Enter your email coordinate" 
                        className="w-full py-3.5 px-4 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-secondary shadow-sm text-center"
                      />
                      <button 
                        type="submit" 
                        className="w-full bg-primary hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-lg shadow-primary/10 cursor-pointer"
                      >
                        Claim Discount
                      </button>
                    </form>

                    <button 
                      onClick={handleDismissWelcome}
                      className="inline-block text-[11px] text-gray-400 font-bold tracking-wider hover:text-dark transition-colors cursor-pointer"
                    >
                      No thanks, I prefer paying full price
                    </button>
                  </>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="py-6 space-y-4 text-center flex flex-col items-center justify-center"
                  >
                    <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-100">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-xl font-bold text-dark">Welcome Gift Unlocked!</h4>
                      <p className="text-xs text-gray-500 font-semibold max-w-xs leading-relaxed">
                        We dispatched the code custom coupon **ARIAWELCOME** to <span className="text-primary font-bold">{welcomeEmail}</span>.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Close Button top-right */}
              <button 
                onClick={handleDismissWelcome} 
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full p-2 text-white hover:text-dark transition-all border border-white/20 cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={16} />
              </button>
            </motion.div>
          </div>
        )}

        {/* 2. EXIT INTENT POPUP (Moving cursor to top) */}
        {showExitIntent && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleDismissExitIntent}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            <motion.div 
              ref={exitIntentRef}
              tabIndex={-1}
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 30 }}
              className="relative max-w-md w-full bg-white max-sm:h-full max-sm:w-full max-sm:max-h-none rounded-3xl overflow-hidden shadow-2xl border border-secondary/15 p-8 text-center space-y-6 outline-none pointer-events-auto flex flex-col justify-center"
            >
              <div className="space-y-2">
                <span className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 mx-auto border border-purple-150">
                  <Sparkles size={24} className="animate-pulse" />
                </span>
                <span className="text-[10px] font-black tracking-widest text-[#9c7c3c] uppercase block">Wait! Don't leave yet</span>
                <h4 className="font-serif text-2xl font-black text-dark tracking-tight leading-tight">
                  Your Cart Misses You! 💜
                </h4>
              </div>

              {cart.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-xs text-gray-500 font-semibold">Take another look at the handcrafted masterwork waiting for you:</p>
                  
                  {/* Cart preview snippet */}
                  <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1.5 scrollbar-hide">
                    {cart.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                        <img src={item.image} alt="" className="w-12 h-16 object-cover rounded-lg border border-slate-200" />
                        <div className="flex-1 text-left min-w-0">
                          <span className="block text-xs font-bold text-dark truncate uppercase tracking-tight">{item.name}</span>
                          <span className="block text-[10px] font-mono text-gray-400">Size: {item.size} • Color: {item.color}</span>
                        </div>
                        <span className="text-xs font-bold text-primary">₹{item.price.toLocaleString()}</span>
                      </div>
                    ))}
                    {cart.length > 2 && (
                      <span className="block text-[10px] bg-slate-100 py-1 text-gray-500 rounded font-bold">And {cart.length - 2} more item(s)...</span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-2 py-2">
                  <p className="text-xs text-gray-500 font-semibold">Your shopping cart is currently empty, but don't miss out on legacy Indian styles.</p>
                  <img 
                    src="https://images.unsplash.com/photo-1615886566453-6ec29505dfad?q=80&w=400" 
                    alt="Saree collection" 
                    className="w-full h-28 object-cover rounded-2xl filter saturate-75 brightness-95 border border-slate-100 shadow-sm"
                  />
                </div>
              )}

              {/* Special Exit offer */}
              <div className="bg-purple-950/5 border border-purple-200/50 p-4 rounded-2xl space-y-1 bg-amber-500/5 border-amber-300/[0.3]">
                <span className="text-[9px] font-black uppercase tracking-widest text-purple-700">Special Unlocked Promo Code</span>
                <p className="text-xs text-gray-700 font-bold leading-relaxed">
                  Apply <span className="font-mono text-xs bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded font-extrabold select-all">FESTIVE500</span> at checkout to cut an extra 10% off.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button 
                  onClick={handleCopyExitCoupon}
                  className="w-full bg-primary hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-lg cursor-pointer"
                >
                  Copy Promo & Continue
                </button>
                <button 
                  onClick={handleDismissExitIntent}
                  className="text-xs text-gray-400 font-bold hover:underline py-1 cursor-pointer"
                >
                  No feedback, exit site
                </button>
              </div>

              {/* Close Button top-right */}
              <button 
                onClick={handleDismissExitIntent} 
                className="absolute top-4 right-4 text-gray-400 hover:text-dark p-2 rounded-full cursor-pointer"
                aria-label="Close dial"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}

        {/* 3. QUICK VIEW MODAL */}
        {quickViewProduct && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeQuickView}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            <motion.div 
              ref={quickViewRef}
              tabIndex={-1}
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative max-w-4xl w-full bg-white max-sm:h-full max-sm:w-full max-sm:max-h-none rounded-3xl overflow-hidden shadow-2xl border border-secondary/15 flex flex-col md:flex-row outline-none pointer-events-auto max-h-[85vh]"
            >
              {/* Left: Image gallery inside Modal */}
              <div className="md:w-1/2 bg-surface flex flex-col justify-center relative p-4 max-sm:p-2">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-sm flex-shrink-0 relative">
                  <img 
                    src={qvImages[qvSelectedImage]} 
                    alt={quickViewProduct.title} 
                    className="w-full h-full object-cover transition-all"
                  />
                </div>

                {/* Thumbnails */}
                <div className="flex gap-2.5 mt-4 justify-center">
                  {qvImages.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setQvSelectedImage(idx)}
                      className={`w-12 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${qvSelectedImage === idx ? 'border-primary scale-105 shadow-sm' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Key Product details */}
              <div className="md:w-1/2 p-8 sm:p-10 flex flex-col justify-between overflow-y-auto max-sm:p-6">
                <div>
                  <div className="mb-1 text-gray-400 text-[10px] font-black tracking-widest uppercase">Quick Preview</div>
                  <h3 className="font-serif text-2xl text-dark font-black tracking-tight mb-2 uppercase">{quickViewProduct.title}</h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mb-4 text-[#ffd700]">
                    <div className="flex">
                      <Star size={12} fill="currentColor" />
                      <Star size={12} fill="currentColor" />
                      <Star size={12} fill="currentColor" />
                      <Star size={12} fill="currentColor" />
                      <Star size={12} fill="currentColor" />
                    </div>
                    <span className="text-[11px] text-gray-400 font-bold font-mono">5.0 (Vouched)</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2.5 mb-6">
                    <span className="text-2xl font-black text-primary">₹{quickViewProduct.price.toLocaleString()}</span>
                    {quickViewProduct.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">₹{quickViewProduct.originalPrice.toLocaleString()}</span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">
                    A timeless showcase of luxury Indian loom. Meticulously standard cut to flatter you elegantly, retaining deep durability standards.
                  </p>

                  {/* Size select */}
                  <div className="mb-6 space-y-2.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block">Choose size</span>
                    <div className="flex flex-wrap gap-2">
                      {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <button 
                          key={size}
                          onClick={() => setQvSelectedSize(size)}
                          className={`min-w-[2.5rem] h-10 rounded-xl border text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${qvSelectedSize === size ? 'bg-primary text-white border-primary shadow-sm' : 'bg-white text-gray-700 border-slate-200 hover:border-gray-400'}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mb-6 space-y-2.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block">Quantity</span>
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/65 rounded-xl w-32 justify-between">
                      <button 
                        onClick={() => setQvQuantity(Math.max(1, qvQuantity - 1))}
                        className="py-2.5 px-3 hover:bg-slate-100 rounded-l-xl text-xs font-bold font-mono text-gray-500 transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-dark font-mono">{qvQuantity}</span>
                      <button 
                        onClick={() => setQvQuantity(qvQuantity + 1)}
                        className="py-2.5 px-3 hover:bg-slate-100 rounded-r-xl text-xs font-bold font-mono text-gray-500 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5 pt-4 border-t border-slate-100">
                  <button 
                    onClick={handleQvAddToBag}
                    className="w-full bg-primary hover:bg-neutral-900 border border-primary text-white font-bold h-12 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
                  >
                    <ShoppingBag size={14} /> Quick Add to Bag
                  </button>
                  <Link 
                    to={`/shop/product/${quickViewProduct.id}`} 
                    onClick={closeQuickView}
                    className="block text-center text-[11px] font-black uppercase tracking-widest text-secondary hover:underline cursor-pointer py-1.5"
                  >
                    View Full Product details &rarr;
                  </Link>
                </div>
              </div>

              {/* Close Button top-right */}
              <button 
                onClick={closeQuickView} 
                className="absolute top-4 right-4 text-gray-400 hover:text-dark p-2 bg-white/80 md:bg-white/50 backdrop-blur-sm rounded-full cursor-pointer border border-slate-100 shadow-sm z-30"
                aria-label="Close Preview"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}

        {/* 4. SIZE GUIDE MODAL */}
        {isSizeGuideOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSizeGuide}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            <motion.div 
              ref={sizeGuideRef}
              tabIndex={-1}
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative max-w-2xl w-full bg-white max-sm:h-full max-sm:w-full max-sm:max-h-none rounded-3xl overflow-hidden shadow-2xl border border-secondary/15 p-8 outline-none pointer-events-auto flex flex-col justify-between max-h-[85vh] overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-black text-[#9c7c3c] tracking-widest uppercase block">Precision Measurements</span>
                  <h3 className="font-serif text-2xl text-dark font-black tracking-wide uppercase">Size Chart Guide</h3>
                  <p className="text-[10px] sm:text-xs text-gray-500 font-semibold leading-relaxed mt-1">
                    Bespoke fit details aligned to standard real Indian body silhouettes. Match your metrics below for pristine styling.
                  </p>
                </div>

                {/* Size Chart Table */}
                <div className="overflow-x-auto border border-slate-150 rounded-2xl bg-surface/50">
                  <table className="w-full text-left text-xs text-slate-700 min-w-[450px]">
                    <thead className="bg-primary text-white uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3 px-4 font-mono">Size Label</th>
                        <th className="py-3 px-4 font-mono">Chest (Inches)</th>
                        <th className="py-3 px-4 font-mono">Waist (Inches)</th>
                        <th className="py-3 px-4 font-mono">Hips (Inches)</th>
                        <th className="py-3 px-4 font-mono">Front Length (Inches)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 font-mono">
                      <tr className="hover:bg-slate-50"><td className="py-2.5 px-4 font-bold">XS (34)</td><td className="py-2.5 px-4">34"</td><td className="py-2.5 px-4">28"</td><td className="py-2.5 px-4">36"</td><td className="py-2.5 px-4">42"</td></tr>
                      <tr className="bg-slate-50/45 hover:bg-slate-50"><td className="py-2.5 px-4 font-bold">S (36)</td><td className="py-2.5 px-4">36"</td><td className="py-2.5 px-4">30"</td><td className="py-2.5 px-4">38"</td><td className="py-2.5 px-4">42.5"</td></tr>
                      <tr className="hover:bg-slate-50"><td className="py-2.5 px-4 font-bold">M (38)</td><td className="py-2.5 px-4">38"</td><td className="py-2.5 px-4">32"</td><td className="py-2.5 px-4">40"</td><td className="py-2.5 px-4">43"</td></tr>
                      <tr className="bg-slate-50/45 hover:bg-slate-50"><td className="py-2.5 px-4 font-bold">L (40)</td><td className="py-2.5 px-4">40"</td><td className="py-2.5 px-4">34"</td><td className="py-2.5 px-4">42"</td><td className="py-2.5 px-4">43.5"</td></tr>
                      <tr className="hover:bg-slate-50"><td className="py-2.5 px-4 font-bold">XL (42)</td><td className="py-2.5 px-4">42"</td><td className="py-2.5 px-4">36"</td><td className="py-2.5 px-4">44"</td><td className="py-2.5 px-4">44"</td></tr>
                      <tr className="bg-slate-50/45 hover:bg-slate-50"><td className="py-2.5 px-4 font-bold">XXL (44)</td><td className="py-2.5 px-4">44"</td><td className="py-2.5 px-4">38"</td><td className="py-2.5 px-4">46"</td><td className="py-2.5 px-4">44.5"</td></tr>
                      <tr className="hover:bg-slate-50"><td className="py-2.5 px-4 font-bold text-gray-400">3XL (46)</td><td className="py-2.5 px-4 text-gray-400">46"</td><td className="py-2.5 px-4 text-gray-400">40"</td><td className="py-2.5 px-4 text-gray-400">48"</td><td className="py-2.5 px-4 text-gray-400">45"</td></tr>
                    </tbody>
                  </table>
                </div>

                {/* Measurement instructions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <span className="text-[10px] font-black tracking-widest text-[#9c7c3c] block mb-1">How To Measure Chest</span>
                    <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                      Measure around the fullest part of your chest, keeping the tape horizontal. Hold comfortably snug but not tight.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <span className="text-[10px] font-black tracking-widest text-[#9c7c3c] block mb-1">How To Measure Waist</span>
                    <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                      Measure around your natural waistline (narrowest area above the belly button) while standing straight.
                    </p>
                  </div>
                </div>

                {/* Video Guide embedded block */}
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block">How to Measure Video Guide</span>
                  <div className="aspect-video relative rounded-2xl overflow-hidden shadow-inner border border-slate-200 bg-neutral-900 group">
                    <iframe 
                      title="Fitting Video"
                      src="https://www.youtube.com/embed/S_8qM-bS6G4"
                      className="w-full h-full object-cover"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6 flex justify-end">
                <button 
                  onClick={closeSizeGuide}
                  className="bg-primary hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest py-3 px-6 rounded-xl cursor-pointer shadow-md transition-colors"
                >
                  Understood, close
                </button>
              </div>

              {/* Close Button top-right */}
              <button 
                onClick={closeSizeGuide} 
                className="absolute top-4 right-4 text-gray-400 hover:text-dark p-2 rounded-full cursor-pointer"
                aria-label="Close Guide"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}

        {/* 5. REVIEW MODAL (Star click → Form with photo upload) */}
        {reviewModalProduct && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeReviewModal}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            <motion.div 
              ref={reviewRef}
              tabIndex={-1}
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative max-w-lg w-full bg-white max-sm:h-full max-sm:w-full max-sm:max-h-none rounded-3xl overflow-hidden shadow-2xl border border-secondary/15 p-8 outline-none pointer-events-auto flex flex-col justify-between max-h-[85vh] overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] font-black text-[#9c7c3c] tracking-widest uppercase block">Artisan Critique Log</span>
                  <h3 className="font-serif text-2xl text-dark font-black tracking-tight uppercase">Write a Critique</h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">
                    Sharing feedback on <span className="text-primary font-bold">"{reviewModalProduct.title}"</span>. Let us know how the weave feels.
                  </p>
                </div>

                {!reviewDone ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-5">
                    
                    {/* Interactive Stars */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block">Your Rating</span>
                      <div className="flex gap-2 text-3xl items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            onMouseEnter={() => setReviewHoverRating(star)}
                            onMouseLeave={() => setReviewHoverRating(0)}
                            className="text-gray-200 transition-colors focus:outline-none cursor-pointer"
                          >
                            <Star 
                              size={28} 
                              fill={(reviewHoverRating || reviewRating) >= star ? '#C9A96E' : 'transparent'} 
                              className={(reviewHoverRating || reviewRating) >= star ? 'text-[#C9A96E]' : 'text-gray-300'}
                            />
                          </button>
                        ))}
                        {reviewRating > 0 && (
                          <span className="text-xs font-mono font-bold text-gray-500 ml-2">
                            {reviewRating === 5 ? 'Excellent Work' : reviewRating === 4 ? 'Very Good Weave' : reviewRating === 3 ? 'Standard Fit' : reviewRating === 2 ? 'Needs adjustment' : 'Not recommended'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Smooth disclosure: Review fields only show if star clicked */}
                    <AnimatePresence>
                      {reviewRating > 0 && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-4 overflow-hidden"
                        >
                          <div className="space-y-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block">Headline</span>
                            <input 
                              type="text" 
                              required
                              value={reviewTitle}
                              onChange={(e) => setReviewTitle(e.target.value)}
                              placeholder="e.g., Stunning drape quality! Gorgeous zari borders." 
                              className="w-full border border-slate-200 py-3 px-4.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-secondary shadow-sm"
                            />
                          </div>

                          <div className="space-y-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block font-semibold">Your Review Details</span>
                            <textarea 
                              required
                              rows={3}
                              value={reviewText}
                              onChange={(e) => setReviewText(e.target.value)}
                              placeholder="Brief your weave experience, handloom feel, and size fitting parameters..." 
                              className="w-full border border-slate-200 py-3 px-4.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-secondary shadow-sm resize-none"
                            />
                          </div>

                          {/* Photo Uploader overlay */}
                          <div className="space-y-2.5">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] block">Attach Snapshots</span>
                            
                            <div className="grid grid-cols-4 gap-2">
                              {/* Renders preview thumbnails */}
                              {reviewPhotos.map((url, i) => (
                                <div key={i} className="aspect-square bg-surface border border-slate-200 rounded-xl overflow-hidden relative group shadow-sm">
                                  <img src={url} alt="" className="w-full h-full object-cover" />
                                  <button 
                                    type="button"
                                    onClick={() => setReviewPhotos(prev => prev.filter((_, idx) => idx !== i))}
                                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs transition-opacity cursor-pointer"
                                  >
                                    Remove
                                  </button>
                                </div>
                              ))}
                              
                              {reviewPhotos.length < 4 && (
                                <label className="aspect-square bg-slate-50 border border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:bg-slate-100 hover:border-gray-400 cursor-pointer transition-all self-center h-full">
                                  <Upload size={16} />
                                  <span className="text-[8px] font-bold mt-1 uppercase tracking-wider text-center">Add Photo</span>
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    multiple 
                                    className="hidden" 
                                    onChange={handlePhotoUpload} 
                                  />
                                </label>
                              )}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-slate-100 mt-4 flex gap-4">
                            <button 
                              type="button" 
                              onClick={closeReviewModal}
                              className="w-1/3 border border-dark rounded-xl font-bold uppercase tracking-widest text-[10px] py-3.5 hover:bg-surface transition-colors cursor-pointer text-center"
                            >
                              Cancel
                            </button>
                            <button 
                              type="submit" 
                              disabled={reviewLoading}
                              className="w-2/3 bg-primary hover:bg-neutral-900 text-white font-bold uppercase tracking-widest text-[10px] py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                            >
                              {reviewLoading ? (
                                <>
                                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                                  Registering...
                                </>
                              ) : 'Submit Review'}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="py-12 text-center flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-100">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-xl font-bold text-dark">Thank You!</h4>
                      <p className="text-xs text-gray-500 font-semibold max-w-xs leading-relaxed">
                        Your honest curation has been posted. Our team checks review logs to assist other shoppers across States.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Close Button top-right */}
              <button 
                onClick={closeReviewModal} 
                className="absolute top-4 right-4 text-gray-400 hover:text-dark p-2 rounded-full cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}

        {/* 6. COUPON SUCCESS MODAL (Confetti saves) */}
        {couponSavings !== null && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCouponSuccess}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            
            {/* Confetti container */}
            <div className="absolute inset-0 pointer-events-none z-[310] flex items-center justify-center overflow-hidden">
              {Array.from({ length: 45 }).map((_, i) => (
                <ConfettiItem key={i} index={i} />
              ))}
            </div>

            <motion.div 
              ref={couponRef}
              tabIndex={-1}
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 12, stiffness: 140 }}
              className="relative max-w-sm w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20 p-8 text-center space-y-6 outline-none pointer-events-auto z-[320] flex flex-col justify-center"
            >
              <div className="space-y-2">
                <span className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-150 flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                  <Ticket size={28} />
                </span>
                <span className="text-[10px] font-black tracking-widest text-[#059669] uppercase block">Savings Unlocked!</span>
                <h4 className="font-serif text-2xl font-black text-dark tracking-tight leading-tight uppercase">
                  Coupon Applied
                </h4>
              </div>

              {/* Saved Cash Badge */}
              <div className="py-6 bg-gradient-to-r from-emerald-500/[0.04] via-emerald-500/[0.08] to-emerald-500/[0.04] border border-emerald-200/50 rounded-2xl relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ffd700] text-primary text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                  Luxe Benefit
                </div>
                <div className="font-mono text-4xl sm:text-5xl font-extrabold text-emerald-700 tracking-tight">
                  ₹{couponSavings.toLocaleString()}
                </div>
                <span className="block text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-2">Saved instantly on this checkout!</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Your billing specs updated instantly with the weavers promo reduction. Proceed securely to checkout with peace.
                </p>
                
                <button 
                  onClick={closeCouponSuccess}
                  className="w-full bg-primary hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl cursor-pointer shadow-lg transition-all"
                >
                  Awesome, Proceed!
                </button>
              </div>

              {/* Close Button top-right */}
              <button 
                onClick={closeCouponSuccess} 
                className="absolute top-4 right-4 text-emerald-700/60 hover:text-dark p-2 rounded-full cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}

        {/* 7. OUT OF STOCK NOTIFY */}
        {outOfStockProduct && (
          <div className="fixed inset-0 flex items-center justify-center z-[300] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeOutOfStock}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            <motion.div 
              ref={outOfStockRef}
              tabIndex={-1}
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative max-w-md w-full bg-white max-sm:h-full max-sm:w-full max-sm:max-h-none rounded-3xl overflow-hidden shadow-2xl border border-secondary/15 p-8 text-center space-y-6 outline-none pointer-events-auto flex flex-col justify-center"
            >
              <div className="space-y-3">
                <span className="w-12 h-12 rounded-full bg-rose-50 border border-rose-150 flex items-center justify-center text-rose-600 mx-auto">
                  <Bell size={22} className="animate-pulse" />
                </span>
                <span className="text-[10px] font-black tracking-widest text-[#B33A3A] uppercase block font-semibold">Exquisite Demand Style</span>
                <h4 className="font-serif text-2xl font-black text-dark tracking-tight leading-tight uppercase">
                  Notify Me When Back
                </h4>
              </div>

              {/* Product Info Display */}
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-3 rounded-2xl">
                <img src={outOfStockProduct.image} alt="" className="w-14 h-20 object-cover rounded-xl border border-slate-200" />
                <div className="flex-1 text-left min-w-0">
                  <span className="text-gray-400 text-[9px] font-black uppercase tracking-wider block">Currently Unavailable</span>
                  <span className="font-serif text-base font-bold text-dark truncate uppercase tracking-wide block">{outOfStockProduct.name}</span>
                  <span className="block text-[11px] text-gray-400 font-semibold mt-0.5">Craft loom on backlog queue.</span>
                </div>
              </div>

              {!notifyDone ? (
                <form onSubmit={handleNotifySubmit} className="space-y-3.5 mt-2">
                  <p className="text-xs text-slate-500 font-semibold max-w-xs mx-auto leading-relaxed">
                    Our loom artisans produce these pieces in conservative cycles. Provide your email coordinates to be flagged instantly upon restock!
                  </p>
                  
                  <div className="space-y-3">
                    <input 
                      type="email" 
                      required
                      value={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.value)}
                      placeholder="Enter your email address" 
                      className="w-full py-3.5 px-4 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-secondary shadow-sm text-center"
                    />
                    <button 
                      type="submit" 
                      disabled={notifyLoading}
                      className="w-full bg-primary hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {notifyLoading ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                          Submitting request...
                        </>
                      ) : 'Notify Me When Back'}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-6 space-y-4 text-center flex flex-col items-center justify-center"
                >
                  <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-100">
                    <CheckCircle2 size={32} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-dark">Loom request Logged!</h4>
                    <p className="text-xs text-gray-500 font-semibold max-w-xs leading-relaxed">
                      Emails will trigger instant alerts once finished piece specs check in.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Close Button top-right */}
              <button 
                onClick={closeOutOfStock} 
                className="absolute top-4 right-4 text-gray-400 hover:text-dark p-2 rounded-full cursor-pointer"
                aria-label="Close Restock Notice"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
