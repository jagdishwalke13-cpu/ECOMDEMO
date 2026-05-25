import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart, CartItem } from '../context/CartContext';
import { Trash2, Heart, Plus, Minus, ArrowRight, ShoppingBag, Sparkles, MapPin, Percent, HelpCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import { analytics } from '../lib/analytics';


// Recommended Cross-Sells (Frequently bought together)
const SUGGESTED_ITEMS = [
  {
    id: 101,
    name: "Kundan Statement Choker Set",
    price: 1899,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=300",
    size: "OS",
    color: "Gold / Emerald",
    colorHex: "#DAA520"
  },
  {
    id: 102,
    name: "Embellished Potli Bag",
    price: 1249,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc15aae9?auto=format&fit=crop&q=80&w=300",
    size: "OS",
    color: "Maroon Gold",
    colorHex: "#800000"
  }
];

export default function Cart() {
  useSEO({
    title: 'Your Curated Shopping Bag | Aria Artisanal Heritage Weaves',
    description: 'Review and modify items in your shopping bag. Secure checkout with zero transaction fees, gift boxing, and shipping across India.',
    ogTitle: 'Your Aria Shopping Bag',
    ogDescription: 'Ready to checkout your selected luxury traditional Indian heritage wears.'
  });

  const { 
    cart, 
    savedForLater, 
    updateQuantity, 
    removeFromCart, 
    saveForLater, 
    moveToCartFromLater, 
    removeFromLater,
    appliedCoupon, 
    applyCoupon, 
    removeCoupon,
    addToCart 
  } = useCart();
  
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // Values
  const FREE_SHIPPING_THRESHOLD = 9999;
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const originalSubtotal = cart.reduce((acc, item) => acc + (item.originalPrice || item.price) * item.quantity, 0);
  
  // Calculations
  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const couponDiscountSum = Math.round((subtotal * discountPercent) / 100);
  
  // MRP savings (Original Crossed-out Price vs actual Price) + Coupon Discount
  const mrpSavings = originalSubtotal - subtotal;
  const totalSavings = mrpSavings + couponDiscountSum;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const deliveryFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 150;
  const gst = Math.round((subtotal - couponDiscountSum) * 0.12); // 12% GST
  const finalTotal = subtotal - couponDiscountSum + deliveryFee + gst;

  // Expected Delivery Calculation
  const getDeliveryDateString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 4); // 4 days out
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
    }
  };

  const formatPrice = (p: number) => {
    return '₹' + p.toLocaleString('en-IN');
  };

  if (cart.length === 0 && savedForLater.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-secondary/10">
          <ShoppingBag size={40} className="text-primary/70" />
        </div>
        <h2 className="font-serif text-3xl text-dark mb-3">Your Shopping Bag is empty</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8 font-sans">
          Browse our collections of heritage kurtas, luxurious sarees, and contemporary festive wear designed for modern elegance.
        </p>
        <Link 
          to="/shop" 
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-dark transition-colors shadow-lg"
        >
          <ArrowLeft size={16} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-surface/30 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 border-b border-gray-100 pb-6 mb-10">
          <div>
            <span className="text-accent font-accent italic text-lg block">Your Curated Collection</span>
            <h1 className="text-3xl md:text-4xl font-serif text-dark flex items-center gap-3">
              Shopping Bag 
              {cart.length > 0 && (
                <span className="text-sm font-sans bg-accent/10 text-accent font-semibold px-2.5 py-0.5 rounded-full">
                  {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
                </span>
              )}
            </h1>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-primary hover:text-dark flex items-center gap-1.5 underline underline-offset-4 decoration-primary/30 transition-colors">
            Continue Shopping
          </Link>
        </div>

        {cart.length > 0 && remainingForFreeShipping > 0 && (
          <div className="bg-white border border-primary/10 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-dark">
                  Add <span className="text-accent">{formatPrice(remainingForFreeShipping)}</span> more to qualify for <span className="font-bold underline decoration-accent/30">Free Delivery</span>
                </p>
                <p className="text-xs text-gray-500">Currently delivery fee is ₹150 for orders below ₹{FREE_SHIPPING_THRESHOLD.toLocaleString()}</p>
              </div>
            </div>
            <div className="w-full md:w-64 bg-gray-100 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-accent h-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
              ></div>
            </div>
          </div>
        )}

        {cart.length > 0 && remainingForFreeShipping === 0 && (
          <div className="bg-emerald-50/50 border border-emerald-300/30 rounded-2xl p-4 mb-8 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-800">Congratulations! You have unlocked Free Shipping</p>
              <p className="text-xs text-emerald-600/80">Standard shipping fee of ₹150 has been waived off.</p>
            </div>
          </div>
        )}

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Items List */}
          <div className="lg:col-span-8 space-y-8">
            {cart.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 flex flex-col items-center">
                <ShoppingBag size={32} className="text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No items in active bag. View Saved for Later below.</p>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:bg-surface/10 transition-colors">
                    
                    {/* Image linking to Detail */}
                    <Link to={`/shop/product/${item.id}`} className="w-24 h-32 md:w-32 md:h-44 flex-shrink-0 bg-surface rounded-2xl overflow-hidden shadow-sm relative group block">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                    </Link>

                    {/* Meta info & interactive options */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        {/* Title & Price Column */}
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <div>
                            <h3 className="font-serif text-lg text-dark hover:text-primary transition-colors">
                              <Link to={`/shop/product/${item.id}`}>{item.name}</Link>
                            </h3>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="text-xs text-gray-500">Size: <strong className="text-dark uppercase">{item.size}</strong></span>
                              <span className="text-xs text-gray-500 flex items-center gap-1.5">
                                Color: 
                                <span className="w-3.5 h-3.5 rounded-full border border-gray-200 inline-block" style={{ backgroundColor: item.colorHex }} />
                                <strong className="text-dark">{item.color}</strong>
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-bold text-dark block">{formatPrice(item.price * item.quantity)}</span>
                            {item.originalPrice && (
                              <span className="text-xs text-gray-400 line-through block">{formatPrice(item.originalPrice * item.quantity)}</span>
                            )}
                            <span className="text-[10px] text-gray-400 mt-1 block">({formatPrice(item.price)} each)</span>
                          </div>
                        </div>

                        {/* Urgency message */}
                        {item.stock && item.stock <= 3 && (
                          <div className="inline-block mt-2 px-2.5 py-0.5 bg-accent/10 text-accent font-bold text-[10px] uppercase rounded">
                            ⚠️ Only {item.stock} left in stock!
                          </div>
                        )}
                      </div>

                      {/* Stepper & Action Controls Row */}
                      <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t border-gray-50 bg-surface/5 p-3 rounded-xl">
                        
                        {/* Custom Stepper */}
                        <div className="flex items-center bg-white border border-gray-200 rounded-full py-1 px-2.5 shadow-sm">
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.color, -1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} className="text-gray-500 hover:text-dark" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-dark">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.color, 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} className="text-gray-500 hover:text-dark" />
                          </button>
                        </div>

                        {/* Secondary buttons */}
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => saveForLater(item.id, item.size, item.color)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-primary transition-colors"
                          >
                            <Heart size={14} /> 
                            <span>Save for Later</span>
                          </button>
                          <button 
                            onClick={() => removeFromCart(item.id, item.size, item.color)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-600 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                            <span>Remove</span>
                          </button>
                        </div>

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Save for later wishlist segment */}
            {savedForLater.length > 0 && (
              <div className="border border-gray-100 bg-white rounded-3xl p-6 md:p-8 shadow-md">
                <h3 className="font-serif text-xl text-dark mb-6 flex items-center gap-2">
                  <Heart size={20} className="text-primary fill-primary/10" /> Saved for Later ({savedForLater.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {savedForLater.map((item) => (
                    <div key={`${item.id}-${item.size}-${item.color}`} className="border border-gray-100 rounded-2xl p-4 flex gap-4 hover:shadow-md transition-shadow">
                      <img src={item.image} alt={item.name} className="w-16 h-24 object-cover rounded-xl bg-surface flex-shrink-0" />
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-medium text-dark line-clamp-1">{item.name}</h4>
                          <p className="text-xs font-bold text-primary mt-1">{formatPrice(item.price)}</p>
                          <p className="text-[10px] text-gray-400 mt-1">Size: {item.size} | Color: {item.color}</p>
                        </div>
                        <div className="flex items-center gap-3 mt-4">
                          <button 
                            onClick={() => moveToCartFromLater(item)}
                            className="px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-wider rounded-lg hover:bg-dark transition-colors"
                          >
                            Move to Bag
                          </button>
                          <button 
                            onClick={() => removeFromLater(item.id, item.size, item.color)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            aria-label="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cross-Sell Widget */}
            <div className="bg-primary/5 border border-primary/10 rounded-3xl p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs bg-primary/10 text-primary font-bold uppercase tracking-wider px-2 py-0.5 rounded">Stylist Recommendation</span>
                  <h3 className="font-serif text-xl text-dark mt-1">Frequently Bought Together</h3>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 block uppercase font-semibold">Special Offer</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SUGGESTED_ITEMS.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
                    <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-xl bg-surface flex-shrink-0" />
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-semibold text-dark line-clamp-1">{item.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-primary">{formatPrice(item.price)}</span>
                          <span className="text-[10px] text-gray-400 line-through">{formatPrice(item.originalPrice)}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1">Free Size | Elegant matching design</p>
                      </div>
                      <button 
                        onClick={() => addToCart({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          originalPrice: item.originalPrice,
                          image: item.image,
                          size: item.size,
                          color: item.color,
                          colorHex: item.colorHex
                        })}
                        className="mt-3 w-full py-1.5 bg-secondary text-dark hover:bg-white text-[10px] font-bold uppercase tracking-widest rounded-lg border border-secondary/50 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Plus size={12} /> Add to Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: Order Summary Panel */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Promo coupon inputs summary */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl">
              <h3 className="font-serif text-xl mb-6 text-dark flex items-center gap-2">
                <Percent size={18} className="text-primary" /> Apply Offer Coupon
              </h3>
              
              {!appliedCoupon ? (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="ENTER COUPON..." 
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError('');
                    }}
                    className="flex-grow text-xs uppercase font-semibold px-4 py-2.5 border border-gray-200 outline-none focus:border-primary rounded-xl"
                  />
                  <button 
                    type="submit"
                    className="bg-primary hover:bg-dark text-white text-xs px-5 py-2.5 uppercase font-bold tracking-widest rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="bg-emerald-50 border border-emerald-300/30 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold bg-emerald-700 text-white rounded px-2 py-0.5">{appliedCoupon.code}</span>
                    <p className="text-xs font-bold text-emerald-800 mt-1">{appliedCoupon.discountPercent}% Discount Applied</p>
                    <p className="text-[10px] text-emerald-600/80">{appliedCoupon.description}</p>
                  </div>
                  <button 
                    onClick={removeCoupon}
                    className="text-xs font-bold text-red-600 hover:text-red-800 uppercase tracking-wider text-right"
                  >
                    Remove
                  </button>
                </div>
              )}
              {couponError && (
                <p className="text-xs text-red-500 font-bold mt-2">✕ {couponError}</p>
              )}

              {/* Suggestions */}
              {!appliedCoupon && (
                <div className="mt-4 space-y-2 pt-4 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">Available Coupons</p>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => applyCoupon('ARIA20')}
                      className="text-[10px] font-bold bg-gray-50 hover:bg-primary/5 text-primary border border-gray-200 hover:border-primary px-2.5 py-1 rounded"
                    >
                      ARIA20 (20% Off)
                    </button>
                    <button 
                      onClick={() => applyCoupon('COMPLIMENTARY')}
                      className="text-[10px] font-bold bg-gray-50 hover:bg-primary/5 text-primary border border-gray-200 hover:border-primary px-2.5 py-1 rounded"
                    >
                      COMPLIMENTARY (15% Off)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Calculations Panel */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl space-y-6">
              <h3 className="font-serif text-xl border-b border-gray-100 pb-3 text-dark">Order Summary</h3>
              
              <div className="space-y-3.5 text-sm">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Bag Subtotal ({cart.length} items)</span>
                  <span className="text-dark font-semibold">{formatPrice(subtotal)}</span>
                </div>
                
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Coupon Discount (-{appliedCoupon.discountPercent}%)</span>
                    <span>-{formatPrice(couponDiscountSum)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Standard Shipping</span>
                  <span className={deliveryFee === 0 ? 'text-emerald-600 font-semibold' : 'text-dark font-semibold'}>
                    {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-500 font-medium">
                  <span>GST (12% of discounted bag)</span>
                  <span className="text-dark font-semibold">{formatPrice(gst)}</span>
                </div>

                {totalSavings > 0 && (
                  <div className="bg-emerald-50 border border-emerald-100/30 p-3 rounded-2xl flex items-center justify-between">
                    <span className="text-xs text-emerald-800 font-bold flex items-center gap-1">
                      👑 Your Total Savings
                    </span>
                    <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100/60 px-2 py-0.5 rounded-lg">
                      {formatPrice(totalSavings)}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Row */}
              <div className="pt-4 border-t border-gray-100 flex justify-between items-baseline">
                <span className="font-serif text-lg text-dark">Estimated Total</span>
                <span className="font-serif text-2xl text-primary font-bold">{formatPrice(finalTotal)}</span>
              </div>

              {/* Local Delivery Date Pin Info */}
              <div className="bg-surface/50 border border-secondary/10 p-3 rounded-2xl flex items-center gap-3">
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <div className="text-[11px]">
                  <p className="font-bold text-gray-700">Delivering to domestic addresses</p>
                  <p className="text-gray-400">Guaranteed delivery by <strong className="text-dark uppercase">{getDeliveryDateString()}</strong></p>
                </div>
              </div>

              {/* Proceed to checkout CTA */}
              {cart.length > 0 ? (
                <button
                  onClick={() => {
                    // Trigger analytics event with active items & totals
                    analytics.trackBeginCheckout(
                      cart.map(item => ({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        size: item.size,
                        quantity: item.quantity
                      })),
                      finalTotal
                    );
                    navigate('/checkout');
                  }}
                  className="w-full bg-primary text-white py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl hover:bg-dark transition-colors flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Proceed to Secure Checkout 
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  disabled
                  className="w-full bg-gray-100 text-gray-400 py-4 rounded-full font-bold uppercase tracking-widest text-xs cursor-not-allowed"
                >
                  Bag Is Empty
                </button>
              )}

              <p className="text-[10px] text-gray-400 text-center uppercase tracking-wider">
                🛡️ 256-Bit SSL Encrypted Standard Security Checkout
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
