import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  size: string;
  color: string;
  colorHex: string;
  image: string;
  quantity: number;
  stock?: number;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  description: string;
  minSpend: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  actionText?: string;
  onAction?: () => void;
}

interface CartContextProps {
  cart: CartItem[];
  wishlist: number[]; // Product IDs
  savedForLater: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: number, size: string, color: string, showToast?: boolean) => void;
  undoRemoveFromCart: () => void;
  updateQuantity: (id: number, size: string, color: string, delta: number) => void;
  saveForLater: (id: number, size: string, color: string) => void;
  moveToCartFromLater: (item: CartItem) => void;
  removeFromLater: (id: number, size: string, color: string) => void;
  toggleWishlist: (productId: number) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  toasts: ToastMessage[];
  addToast: (
    message: string,
    typeOrActionText?: 'success' | 'error' | 'info' | string,
    actionTextOrOnAction?: string | (() => void),
    onAction?: () => void
  ) => void;
  removeToast: (id: string) => void;
  clearCart: () => void;
  triggerFlyToCart: (image: string, startX: number, startY: number) => void;
  
  // Interactive Modals State and Methods
  quickViewProduct: any | null;
  openQuickView: (product: any) => void;
  closeQuickView: () => void;

  isSizeGuideOpen: boolean;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;

  reviewModalProduct: { id: number | string; title: string } | null;
  openReviewModal: (id: number | string, title: string) => void;
  closeReviewModal: () => void;

  couponSavings: number | null;
  triggerCouponSuccess: (savings: number) => void;
  closeCouponSuccess: () => void;

  outOfStockProduct: { name: string; image: string } | null;
  openOutOfStock: (name: string, image: string) => void;
  closeOutOfStock: () => void;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

const COUPONS: Coupon[] = [
  { code: 'ARIA20', discountPercent: 20, description: '20% off on commands', minSpend: 3999 },
  { code: 'FESTIVE500', discountPercent: 10, description: '10% off on all festive wear', minSpend: 0 },
  { code: 'COMPLIMENTARY', discountPercent: 15, description: '15% code for new users', minSpend: 1500 }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('aria_cart');
    return local ? JSON.parse(local) : [
      {
        id: 1,
        name: "Crimson Silk Drape",
        price: 8995,
        originalPrice: 12995,
        size: "M",
        color: "Crimson Red",
        colorHex: "#8B0000",
        image: "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=400",
        quantity: 1,
        stock: 3 // To check low stock warning
      }
    ];
  });

  const [wishlist, setWishlist] = useState<number[]>(() => {
    const local = localStorage.getItem('aria_wishlist');
    return local ? JSON.parse(local) : [2, 4];
  });

  const [savedForLater, setSavedForLater] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('aria_saved_later');
    return local ? JSON.parse(local) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    const local = localStorage.getItem('aria_coupon');
    return local ? JSON.parse(local) : null;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [lastRemovedItem, setLastRemovedItem] = useState<{ item: CartItem; index: number } | null>(null);
  const [flyingItems, setFlyingItems] = useState<{ id: string; image: string; startX: number; startY: number }[]>([]);

  // Interactive Modals State and Methods
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [reviewModalProduct, setReviewModalProduct] = useState<{ id: number | string; title: string } | null>(null);
  const [couponSavings, setCouponSavings] = useState<number | null>(null);
  const [outOfStockProduct, setOutOfStockProduct] = useState<{ name: string; image: string } | null>(null);

  const openQuickView = (product: any) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  const openSizeGuide = () => setIsSizeGuideOpen(true);
  const closeSizeGuide = () => setIsSizeGuideOpen(false);

  const openReviewModal = (id: number | string, title: string) => setReviewModalProduct({ id, title });
  const closeReviewModal = () => setReviewModalProduct(null);

  const triggerCouponSuccess = (savings: number) => setCouponSavings(savings);
  const closeCouponSuccess = () => setCouponSavings(null);

  const openOutOfStock = (name: string, image: string) => setOutOfStockProduct({ name, image });
  const closeOutOfStock = () => setOutOfStockProduct(null);

  const triggerFlyToCart = (image: string, startX: number, startY: number) => {
    const id = Math.random().toString(36).substring(7);
    setFlyingItems((prev) => [...prev, { id, image, startX, startY }]);
    setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== id));
      // Trigger short bounce animation on cart icon
      const cartIcon = document.getElementById('header-cart-icon') || document.getElementById('mobile-cart-icon');
      if (cartIcon) {
        cartIcon.classList.add('animate-bounce-short');
        setTimeout(() => cartIcon.classList.remove('animate-bounce-short'), 500);
      }
    }, 850);
  };

  useEffect(() => {
    localStorage.setItem('aria_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aria_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aria_saved_later', JSON.stringify(savedForLater));
  }, [savedForLater]);

  useEffect(() => {
    localStorage.setItem('aria_coupon', JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  const addToast = (
    message: string,
    typeOrActionText: 'success' | 'error' | 'info' | string = 'success',
    actionTextOrOnAction?: string | (() => void),
    onAction?: () => void
  ) => {
    let resolvedType: 'success' | 'error' | 'info' = 'success';
    let resolvedActionText: string | undefined = undefined;
    let resolvedOnAction: (() => void) | undefined = undefined;

    if (typeOrActionText === 'success' || typeOrActionText === 'error' || typeOrActionText === 'info') {
      resolvedType = typeOrActionText;
      if (typeof actionTextOrOnAction === 'string') {
        resolvedActionText = actionTextOrOnAction;
      }
      resolvedOnAction = onAction;
    } else {
      // It's the actionText (original signature backward compatibility)
      if (typeof typeOrActionText === 'string' && typeOrActionText) {
        resolvedActionText = typeOrActionText;
      }
      if (typeof actionTextOrOnAction === 'function') {
        resolvedOnAction = actionTextOrOnAction;
      }
    }

    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type: resolvedType, actionText: resolvedActionText, onAction: resolvedOnAction }]);
    setTimeout(() => {
      removeToast(id);
    }, 3000); // Auto-dismiss 3s as requested
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (item: Omit<CartItem, 'quantity'>, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id && i.size === item.size && i.color === item.color);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += qty;
        addToast(`Incremented quantity of ${item.name} in bag.`);
        return updated;
      }
      addToast(`Added ${item.name} (${item.size}) to bag.`, "View Bag", () => {
        window.location.href = "/cart";
      });
      return [...prev, { ...item, quantity: qty }];
    });
  };

  const removeFromCart = (id: number, size: string, color: string, showToast = true) => {
    const index = cart.findIndex((i) => i.id === id && i.size === size && i.color === color);
    if (index > -1) {
      const removed = cart[index];
      setLastRemovedItem({ item: removed, index });
      setCart((prev) => prev.filter((_, idx) => idx !== index));
      if (showToast) {
        addToast(`Removed ${removed.name} from bag.`, "Undo", () => {
          undoRemoveFromCart();
        });
      }
    }
  };

  const undoRemoveFromCart = () => {
    if (lastRemovedItem) {
      setCart((prev) => {
        const next = [...prev];
        next.splice(lastRemovedItem.index, 0, lastRemovedItem.item);
        return next;
      });
      addToast(`Restored ${lastRemovedItem.item.name} to bag.`);
      setLastRemovedItem(null);
    }
  };

  const updateQuantity = (id: number, size: string, color: string, delta: number) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.id === id && item.size === size && item.color === color) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const saveForLater = (id: number, size: string, color: string) => {
    const index = cart.findIndex((i) => i.id === id && i.size === size && i.color === color);
    if (index > -1) {
      const item = cart[index];
      setSavedForLater((prev) => [...prev, item]);
      setCart((prev) => prev.filter((_, idx) => idx !== index));
      addToast(`Saved ${item.name} for later.`);
    }
  };

  const moveToCartFromLater = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
    setSavedForLater((prev) => prev.filter((i) => !(i.id === item.id && i.size === item.size && i.color === item.color)));
    addToast(`Moved ${item.name} back to bag.`);
  };

  const removeFromLater = (id: number, size: string, color: string) => {
    setSavedForLater((prev) => prev.filter((i) => !(i.id === id && i.size === size && i.color === color)));
    addToast("Removed item from Save for Later.");
  };

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast("Removed from wishlist.");
        return prev.filter((id) => id !== productId);
      } else {
        addToast("Added to wishlist.");
        return [...prev, productId];
      }
    });
  };

  const applyCoupon = (code: string) => {
    const coupon = COUPONS.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (!coupon) {
      return { success: false, message: 'Invalid coupon code.' };
    }
    
    // Calculate current subtotal
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    if (subtotal < coupon.minSpend) {
      return { 
        success: false, 
        message: `Min spend for this coupon is ₹${coupon.minSpend.toLocaleString()}` 
      };
    }

    const discountAmount = Math.round(subtotal * (coupon.discountPercent / 100));
    setAppliedCoupon(coupon);
    addToast(`Coupon "${code.toUpperCase()}" applied successfully!`);
    triggerCouponSuccess(discountAmount);
    return { success: true, message: `Applied ${coupon.discountPercent}% discount.` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast("Promo code removed.");
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      savedForLater,
      addToCart,
      removeFromCart,
      undoRemoveFromCart,
      updateQuantity,
      saveForLater,
      moveToCartFromLater,
      removeFromLater,
      toggleWishlist,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      toasts,
      addToast,
      removeToast,
      clearCart,
      triggerFlyToCart,
      
      // Interactive Modals
      quickViewProduct,
      openQuickView,
      closeQuickView,
      isSizeGuideOpen,
      openSizeGuide,
      closeSizeGuide,
      reviewModalProduct,
      openReviewModal,
      closeReviewModal,
      couponSavings,
      triggerCouponSuccess,
      closeCouponSuccess,
      outOfStockProduct,
      openOutOfStock,
      closeOutOfStock
    }}>
      {children}
      
      {/* Visual flying elements */}
      <AnimatePresence>
        {flyingItems.map((item) => {
          // Find target coordinates matching header bag
          const rect = document.getElementById('header-cart-icon')?.getBoundingClientRect() || 
                       document.getElementById('mobile-cart-icon')?.getBoundingClientRect();
          const endX = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
          const endY = rect ? rect.top + rect.height / 2 : 50;

          return (
            <motion.img
              key={item.id}
              src={item.image}
              alt="Aria craft piece flying"
              initial={{ 
                position: 'fixed',
                top: item.startY - 32, 
                left: item.startX - 32,
                width: 64,
                height: 64,
                borderRadius: '50%',
                objectFit: 'cover',
                zIndex: 9999,
                opacity: 1,
                boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                pointerEvents: 'none'
              }}
              animate={{ 
                left: [item.startX - 32, (item.startX + endX) / 2, endX - 16],
                top: [item.startY - 32, Math.min(item.startY, endY) - 140, endY - 16],
                width: [64, 48, 16],
                height: [64, 48, 16],
                opacity: [1, 0.9, 0.0],
                scale: [1, 1.15, 0.1],
                rotate: [0, 180, 360],
              }}
              transition={{ 
                duration: 0.85,
                ease: [0.25, 1, 0.5, 1]
              }}
              className="border border-[#C9A96E]"
            />
          );
        })}
      </AnimatePresence>

      {/* Visual Toast Notification Overlays */}
      <div className="fixed top-24 right-4 md:top-6 md:right-6 z-[250] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            let typeClasses = "bg-primary text-white border-white/10";
            if (toast.type === 'success') {
              typeClasses = "bg-emerald-950 border-emerald-500/20 text-emerald-100";
            } else if (toast.type === 'error') {
              typeClasses = "bg-rose-950 border-rose-500/20 text-rose-100";
            } else if (toast.type === 'info') {
              typeClasses = "bg-[#4D1C3C]/95 border-pink-500/20 text-pink-100";
            }
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, x: 200, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9, transition: { duration: 0.2 } }}
                className={`${typeClasses} pointer-events-auto backdrop-blur-md px-4.5 py-3.5 rounded-2xl shadow-2xl border flex items-center justify-between text-xs font-semibold uppercase tracking-wider gap-3`}
              >
                <div className="flex items-center gap-2">
                  {toast.type === 'success' && <span className="text-emerald-400">✓</span>}
                  {toast.type === 'error' && <span className="text-rose-400">✗</span>}
                  {toast.type === 'info' && <span className="text-pink-300">✦</span>}
                  <span>{toast.message}</span>
                </div>
                {toast.actionText && (
                  <button 
                    onClick={() => {
                      if (toast.onAction) toast.onAction();
                      removeToast(toast.id);
                    }}
                    className="shrink-0 text-secondary hover:underline cursor-pointer py-1 px-1.5 rounded"
                  >
                    {toast.actionText}
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
