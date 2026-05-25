import React, { useState, useEffect } from 'react';
import { useCart, CartItem } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { analytics } from '../lib/analytics';

import { 
  CheckCircle, CreditCard, Landmark, Truck, ShieldCheck, Wallet, ArrowLeft, 
  MapPin, Plus, ArrowRight, Lock, ShoppingBag, Percent, AlertCircle 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Address {
  id: string;
  name: string;
  phone: string;
  pincode: string;
  addressLine1: string;
  addressLine2: string;
  landmark?: string;
  city: string;
  state: string;
  type: 'Home' | 'Work' | 'Other';
}

const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    name: 'Jagdish Walke',
    phone: '9876543210',
    pincode: '400001',
    addressLine1: 'Flat 402, Heritage Heights, Colaba Causeway',
    addressLine2: 'Opposite Regal Cinema',
    city: 'Mumbai',
    state: 'Maharashtra',
    type: 'Home'
  },
  {
    id: 'addr-2',
    name: 'Jagdish Walke (Office)',
    phone: '9988776655',
    pincode: '560001',
    addressLine1: 'Aria Studio Labs, Floor 8, Tower B',
    addressLine2: 'Prestige Tech Park, Outer Ring Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    type: 'Work'
  }
];

const PINCODE_MAP: Record<string, { city: string; state: string }> = {
  '110001': { city: 'New Delhi', state: 'Delhi' },
  '400001': { city: 'Mumbai', state: 'Maharashtra' },
  '560001': { city: 'Bengaluru', state: 'Karnataka' },
  '600001': { city: 'Chennai', state: 'Tamil Nadu' },
  '700001': { city: 'Kolkata', state: 'West Bengal' },
  '500001': { city: 'Hyderabad', state: 'Telangana' },
  '380001': { city: 'Ahmedabad', state: 'Gujarat' },
  '411001': { city: 'Pune', state: 'Maharashtra' }
};

export default function Checkout() {
  useSEO({
    title: 'Secure Gateway Checkout | Aria Handlooms',
    description: 'Provide your domestic mailing details and choosing direct UPI payments or debit card options to complete your premium Indian clothing acquisition under secure SSL frameworks.',
    ogTitle: 'Aria Secure Checkout Gateway',
    ogDescription: 'Finalize your billing details safely under verified Indian loom security protocols.'
  });

  const { cart, appliedCoupon, applyCoupon, removeCoupon, clearCart } = useCart();
  const navigate = useNavigate();

  // Steps state: 1: Address, 2: Payment, 3: Review, 4: Success
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [orderId, setOrderId] = useState('');

  // Address Section States
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState('addr-1');
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    name: '',
    phone: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
    landmark: '',
    city: '',
    state: '',
    type: 'Home'
  });
  const [saveToAddresses, setSaveToAddresses] = useState(true);

  // Payment Section States
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'UPI' | 'CARD' | 'NB' | 'WALLET' | 'COD'>('CARD');
  // Sub-method options
  const [upiId, setUpiId] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [saveCard, setSaveCard] = useState(true);
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [selectedWallet, setSelectedWallet] = useState('PhonePe');

  // Coupon inputs directly in Checkout too
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // Review screen details
  const [summaryExpanded, setSummaryExpanded] = useState(false);

  // Redirect if cart empty on render unless successful post-checkout
  useEffect(() => {
    if (cart.length === 0 && currentStep !== 4) {
      navigate('/cart');
    }
  }, [cart, currentStep, navigate]);

  // Handle pincode autolookup
  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pin = e.target.value.replace(/\D/g, '').substring(0,6);
    setNewAddress(prev => ({ ...prev, pincode: pin }));

    if (pin.length === 6) {
      if (PINCODE_MAP[pin]) {
        setNewAddress(prev => ({
          ...prev,
          city: PINCODE_MAP[pin].city,
          state: PINCODE_MAP[pin].state
        }));
      } else {
        // Fallback realistic simulation
        setNewAddress(prev => ({
          ...prev,
          city: 'Pune',
          state: 'Maharashtra'
        }));
      }
    }
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.name || !newAddress.phone || !newAddress.pincode || !newAddress.addressLine1) {
      return;
    }
    const id = `addr-${Date.now()}`;
    const confirmedAddr: Address = { ...newAddress, id };
    
    if (saveToAddresses) {
      setAddresses(prev => [...prev, confirmedAddr]);
    }
    setSelectedAddressId(id);
    setShowNewAddressForm(false);
    // Reset form
    setNewAddress({
      name: '',
      phone: '',
      pincode: '',
      addressLine1: '',
      addressLine2: '',
      landmark: '',
      city: '',
      state: '',
      type: 'Home'
    });
  };

  // Pricing calculations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const originalSubtotal = cart.reduce((acc, item) => acc + (item.originalPrice || item.price) * item.quantity, 0);
  
  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const couponDiscountSum = Math.round((subtotal * discountPercent) / 100);
  const mrpSavings = originalSubtotal - subtotal;
  const totalSavings = mrpSavings + couponDiscountSum;

  const FREE_SHIPPING_THRESHOLD = 9999;
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const baseDeliveryFee = hasFreeShipping ? 0 : 150;
  
  // Conditionally add absolute Extra ₹50 note if Cash on Delivery is chosen !
  const codFee = selectedPaymentMethod === 'COD' ? 50 : 0;
  const deliveryFee = baseDeliveryFee + codFee;
  const gst = Math.round((subtotal - couponDiscountSum) * 0.12); // 12% GST
  const finalTotal = subtotal - couponDiscountSum + deliveryFee + gst;

  // Expected Delivery Calculation
  const getDeliveryDateString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 4); // 4 days out
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  // Submit Coupons
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  // Final confirmation logic
  const handlePlaceOrder = () => {
    // Generate a beautiful, elegant tracking ID
    const sampleId = 'ARI-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(sampleId);
    
    // Dispatch standard purchase event before clearing state!
    analytics.trackPurchase(
      cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        size: item.size,
        quantity: item.quantity
      })),
      {
        transactionId: sampleId,
        subtotal: finalTotal,
        couponCode: appliedCoupon?.code || undefined,
        discount: couponDiscountSum
      }
    );

    clearCart(); // Empties standard state
    setCurrentStep(4); // Renders check screen on canvas-confetti mount
    
    // Confetti effect burst
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#4A1060', '#DAA520', '#1C2938', '#FFFFFF']
    });
  };

  // Formatting cards inputs
  const formatCardNumber = (val: string) => {
    return val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().substring(0, 19);
  };

  const getActiveAddress = () => {
    return addresses.find(a => a.id === selectedAddressId) || addresses[0];
  };

  const formatPrice = (p: number) => {
    return '₹' + p.toLocaleString('en-IN');
  };

  if (currentStep === 4) {
    // Post Order Success
    const finalAddress = getActiveAddress();
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-emerald-100/50 border border-emerald-300 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={44} className="text-emerald-700" />
        </div>
        
        <span className="text-accent font-accent italic text-lg block">Order Placed Successfully!</span>
        <h1 className="text-3xl md:text-4xl font-serif text-dark mb-2">Thank You For Shopping</h1>
        <p className="text-sm text-gray-400 uppercase tracking-widest font-mono mb-8 font-semibold">
          Order Reference: <strong className="text-primary">{orderId}</strong>
        </p>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 text-left shadow-xl mb-8 space-y-6">
          <div>
            <h3 className="font-serif text-lg text-dark border-b border-gray-100 pb-2 mb-3">Delivery Information</h3>
            <div className="text-xs text-gray-500 space-y-1">
              <p className="font-bold text-dark text-sm">{finalAddress?.name}</p>
              <p>{finalAddress?.addressLine1}, {finalAddress?.addressLine2}</p>
              {finalAddress?.landmark && <p>Landmark: {finalAddress.landmark}</p>}
              <p>{finalAddress?.city}, {finalAddress?.state} - {finalAddress?.pincode}</p>
              <p className="pt-2 text-[10px] text-gray-400">Phone Contact: +91 {finalAddress?.phone}</p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Estimated Delivery</p>
              <p className="text-sm font-semibold text-primary">{getDeliveryDateString()}</p>
            </div>
            <div className="bg-emerald-50 text-emerald-800 border border-emerald-200/50 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
              Confirmed • Preparing Shipment
            </div>
          </div>

          <div className="bg-surface/30 p-4 rounded-2xl flex flex-col gap-2 border border-gray-50">
            <span className="text-[10px] uppercase font-bold text-gray-400">Confirmation Sent</span>
            <p className="text-xs text-gray-600 font-medium">A formal digital receipt, VAT invoice, and delivery updates have been routed via **Email** to your registered profile and via **SMS** to **+91 {finalAddress?.phone}**.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            to="/shop" 
            className="px-8 py-3.5 bg-primary hover:bg-dark text-white text-xs font-bold uppercase tracking-widest rounded-full transition-colors shadow-lg"
          >
            Continue Shopping
          </Link>
          <button 
            onClick={() => {
              alert(`Tracking order ${orderId} in our high-fidelity system. Dispatch will commence within 24 hours!`);
            }}
            className="px-8 py-3.5 bg-white hover:bg-surface text-primary border border-primary/20 hover:border-primary text-xs font-bold uppercase tracking-widest rounded-full transition-colors"
          >
            Track Order Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface/20 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress header tabs */}
        <div className="flex flex-col gap-6 items-center justify-between border-b border-gray-100 pb-8 mb-10 md:flex-row">
          <div>
            <Link to="/cart" className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1.5 mb-2 hover:text-dark transition-colors">
              <ArrowLeft size={13} /> Back to Bag
            </Link>
            <h1 className="font-serif text-3xl text-dark">Secure Secure Checkout</h1>
          </div>

          {/* Graphical Tabs */}
          <div className="flex items-center gap-3">
            {[
              { num: 1, label: 'Delivery' },
              { num: 2, label: 'Payment' },
              { num: 3, label: 'Verify' }
            ].map((s) => (
              <React.Fragment key={s.num}>
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${currentStep === s.num ? 'bg-primary text-white border-primary' : currentStep > s.num ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-400 border-gray-200'}`}>
                    {currentStep > s.num ? '✓' : s.num}
                  </div>
                  <span className={`text-xs uppercase font-bold tracking-wider hidden sm:inline ${currentStep === s.num ? 'text-dark font-black' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
                {s.num < 3 && <div className={`w-8 h-[2px] transition-colors ${currentStep > s.num ? 'bg-emerald-600' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 2 Column checkout workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* SEC 1: Interactive Flow (LEFT) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* STEP 1: Address Card */}
            {currentStep === 1 && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h2 className="font-serif text-2xl text-dark flex items-center gap-2">
                    <MapPin size={22} className="text-primary" /> Delivery Shipping Address
                  </h2>
                  {!showNewAddressForm && (
                    <button 
                      onClick={() => setShowNewAddressForm(true)}
                      className="text-xs font-bold uppercase tracking-widest text-primary hover:text-dark flex items-center gap-1 transition-colors"
                    >
                      <Plus size={14} /> Add New Address
                    </button>
                  )}
                </div>

                {/* Form to Add New Address */}
                {showNewAddressForm ? (
                  <form onSubmit={handleCreateAddress} className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">New Address Fields</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Full Name*</label>
                        <input 
                          type="text" 
                          required
                          value={newAddress.name}
                          onChange={e => setNewAddress(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full text-xs px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary font-medium" 
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Mobile Phone (10-Digit)*</label>
                        <input 
                          type="tel" 
                          required
                          pattern="[0-9]{10}"
                          value={newAddress.phone}
                          onChange={e => setNewAddress(prev => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))}
                          className="w-full text-xs px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary font-medium" 
                          placeholder="9876543210"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Pin Code (autocity)*</label>
                        <input 
                          type="text" 
                          required
                          pattern="[0-9]{6}"
                          placeholder="e.g. 560001"
                          value={newAddress.pincode}
                          onChange={handlePincodeChange}
                          className="w-full text-xs px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary font-mono font-bold text-primary" 
                        />
                        <span className="text-[10px] text-gray-400 mt-1 block">Try 560001, 110001, or 400001 for autofill</span>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">City*</label>
                        <input 
                          type="text" 
                          required
                          value={newAddress.city}
                          onChange={e => setNewAddress(prev => ({ ...prev, city: e.target.value }))}
                          className="w-full text-xs bg-gray-50 px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary" 
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">State*</label>
                        <input 
                          type="text" 
                          required
                          value={newAddress.state}
                          onChange={e => setNewAddress(prev => ({ ...prev, state: e.target.value }))}
                          className="w-full text-xs bg-gray-50 px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Flat, House No, Building, Apartment*</label>
                      <input 
                        type="text" 
                        required
                        value={newAddress.addressLine1}
                        onChange={e => setNewAddress(prev => ({ ...prev, addressLine1: e.target.value }))}
                        className="w-full text-xs px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary font-medium" 
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Area, Street, Sector, Village</label>
                      <input 
                        type="text" 
                        value={newAddress.addressLine2}
                        onChange={e => setNewAddress(prev => ({ ...prev, addressLine2: e.target.value }))}
                        className="w-full text-xs px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary text-gray-500" 
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Landmark (Optional e.g. near bus stand)</label>
                      <input 
                        type="text" 
                        value={newAddress.landmark}
                        onChange={e => setNewAddress(prev => ({ ...prev, landmark: e.target.value }))}
                        className="w-full text-xs px-4 py-2.5 border border-gray-200 outline-none rounded-xl focus:border-primary text-gray-500" 
                      />
                    </div>

                    {/* Address Type Group Buttons */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-2">Address Type Tag</label>
                      <div className="flex gap-3">
                        {(['Home', 'Work', 'Other'] as const).map(t => (
                          <button 
                            key={t}
                            type="button"
                            onClick={() => setNewAddress(prev => ({ ...prev, type: t }))}
                            className={`flex-grow py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border transition-colors ${newAddress.type === t ? 'bg-primary text-white border-primary' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Checkbox */}
                    <label className="flex items-center gap-3 cursor-pointer pt-2 group">
                      <input 
                        type="checkbox" 
                        checked={saveToAddresses}
                        onChange={e => setSaveToAddresses(e.target.checked)}
                        className="rounded border-gray-300 text-primary focus:ring-primary w-4 h-4"
                      />
                      <span className="text-xs text-gray-500 group-hover:text-dark">Save this address to my profile list securely</span>
                    </label>

                    {/* Action buttons */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                      <button 
                        type="button" 
                        onClick={() => setShowNewAddressForm(false)}
                        className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-dark transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="bg-primary hover:bg-dark text-white text-xs px-6 py-2.5 uppercase font-bold tracking-widest rounded-xl transition-colors shadow-md"
                      >
                        Use This Address
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Select Active Shipping Address</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {addresses.map((addr) => (
                        <div 
                          key={addr.id} 
                          onClick={() => setSelectedAddressId(addr.id)}
                          className={`border rounded-2xl p-5 cursor-pointer flex flex-col justify-between transition-all ${selectedAddressId === addr.id ? 'border-primary ring-2 ring-primary/10 bg-primary/5 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase tracking-wider">{addr.type}</span>
                              {selectedAddressId === addr.id && <span className="text-xs font-bold text-primary">✓ Selected</span>}
                            </div>
                            <h4 className="font-semibold text-dark text-sm">{addr.name}</h4>
                            <p className="text-xs text-gray-500 mt-2 line-clamp-2">{addr.addressLine1}, {addr.addressLine2}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{addr.city}, {addr.state} - {addr.pincode}</p>
                          </div>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-4">Ph: +91 {addr.phone}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex justify-end">
                      <button 
                        onClick={() => setCurrentStep(2)}
                        disabled={!selectedAddressId}
                        className="bg-primary hover:bg-dark text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-1.5 transition-colors disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed cursor-pointer"
                      >
                        Proceed to Payment <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: Payment options */}
            {currentStep === 2 && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl space-y-6">
                <h2 className="font-serif text-2xl text-dark flex items-center gap-2 border-b border-gray-100 pb-4">
                  <CreditCard size={22} className="text-primary" /> Securing Your Payment Setup
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Left option rail */}
                  <div className="md:col-span-5 flex flex-col gap-2">
                    {[
                      { id: 'CARD', label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'UPI', label: 'UPI / QR Scan Code', icon: Wallet },
                      { id: 'COD', label: 'Cash on Delivery (CoD)', icon: Truck },
                      { id: 'NB', label: 'Net Banking List', icon: Landmark },
                      { id: 'WALLET', label: 'Other Active Wallets', icon: Wallet }
                    ].map(opt => (
                      <button 
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedPaymentMethod(opt.id as any)}
                        className={`px-4 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-left border flex items-center gap-3 transition-colors ${selectedPaymentMethod === opt.id ? 'bg-primary text-white border-primary shadow-sm font-extrabold' : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'}`}
                      >
                        <opt.icon size={16} />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Right options context fields */}
                  <div className="md:col-span-7 bg-surface/30 border border-gray-50 rounded-2xl p-5 md:p-6 min-h-[220px]">
                    
                    {/* CARD DETAILS FORM */}
                    {selectedPaymentMethod === 'CARD' && (
                      <div className="space-y-4">
                        <p className="text-xs uppercase font-extrabold tracking-wider text-primary mb-3">Accepts Visa, MasterCard, Amex, RuPay</p>
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Card Holder Name</label>
                          <input 
                            type="text" 
                            required
                            placeholder="e.g. John Doe"
                            value={cardHolderName}
                            onChange={e => setCardHolderName(e.target.value)}
                            className="w-full text-xs px-4 py-2 bg-white border border-gray-200 outline-none rounded-xl focus:border-primary font-medium" 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Card Number</label>
                          <input 
                            type="text" 
                            required
                            placeholder="4111 2222 3333 4444"
                            value={cardNumber}
                            onChange={e => setCardNumber(formatCardNumber(e.target.value))}
                            className="w-full text-xs px-4 py-2 bg-white border border-gray-200 outline-none rounded-xl focus:border-primary font-mono font-medium text-dark" 
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Expiry Date</label>
                            <input 
                              type="text" 
                              required
                              placeholder="MM/YY"
                              maxLength={5}
                              value={cardExpiry}
                              onChange={e => setCardExpiry(e.target.value)}
                              className="w-full text-xs px-4 py-2 bg-white border border-gray-200 outline-none rounded-xl focus:border-primary font-mono text-center" 
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">CVV Security Code</label>
                            <input 
                              type="password" 
                              required
                              maxLength={3}
                              placeholder="***"
                              value={cardCvv}
                              onChange={e => setCardCvv(e.target.value.replace(/\D/g, ''))}
                              className="w-full text-xs px-4 py-2 bg-white border border-gray-200 outline-none rounded-xl focus:border-primary font-mono text-center" 
                            />
                          </div>
                        </div>

                        {/* Save Card Check */}
                        <label className="flex items-center gap-2.5 cursor-pointer pt-2 group">
                          <input 
                            type="checkbox" 
                            checked={saveCard}
                            onChange={e => setSaveCard(e.target.checked)}
                            className="rounded border-gray-300 text-primary focus:ring-primary w-4 h-4"
                          />
                          <span className="text-[11px] text-gray-500 group-hover:text-dark">Save card securely for quicker recurring orders</span>
                        </label>
                      </div>
                    )}

                    {/* UPI DETAILS FORM */}
                    {selectedPaymentMethod === 'UPI' && (
                      <div className="space-y-4 text-center">
                        <p className="text-xs uppercase font-extrabold tracking-wider text-primary text-left">Pay instantly using UPI app</p>
                        
                        <div className="text-left">
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Enter UPI VPA ID</label>
                          <input 
                            type="text" 
                            placeholder="username@okaxis, @okicici"
                            value={upiId}
                            onChange={e => setUpiId(e.target.value)}
                            className="w-full text-xs px-4 py-2.5 bg-white border border-gray-200 outline-none rounded-xl focus:border-primary font-medium" 
                          />
                        </div>

                        <div className="pt-2">
                          <div className="w-2.5 h-[2px] bg-gray-200 mx-auto w-12 my-2" />
                          <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">Or Scan QR Instant-Code</p>
                          <div className="w-28 h-28 border border-gray-100 bg-white p-2 rounded-xl mx-auto shadow-sm flex items-center justify-center">
                            {/* Realistic mock QR */}
                            <div className="w-full h-full bg-slate-900 rounded opacity-90 flex flex-wrap p-1">
                              {[1,2,3,4,5,6,7,8,9].map((b) => (
                                <div key={b} className="w-1/3 h-1/3 border border-white" style={{ backgroundColor: b % 2 === 0 ? '#FFF' : '#000' }} />
                              ))}
                            </div>
                          </div>
                          <span className="text-[9px] text-gray-400 mt-1 block">Point your scanner app here to fetch automated billing total</span>
                        </div>
                      </div>
                    )}

                    {/* NET BANKING Selector */}
                    {selectedPaymentMethod === 'NB' && (
                      <div className="space-y-4">
                        <p className="text-xs uppercase font-extrabold tracking-wider text-primary">Select Preferred Bank</p>
                        <div className="grid grid-cols-1 gap-2.5">
                          {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'KOTAK Mahindra Bank'].map((bank) => (
                            <label key={bank} className={`flex items-center gap-3 border px-4 py-2.5 rounded-xl bg-white cursor-pointer transition-colors ${selectedBank === bank ? 'border-primary ring-2 ring-primary/5 bg-primary/5' : 'border-gray-100'}`}>
                              <input 
                                type="radio" 
                                name="selectedBank"
                                checked={selectedBank === bank}
                                onChange={() => setSelectedBank(bank)}
                                className="text-primary focus:ring-primary h-4 w-4" 
                              />
                              <span className="text-xs font-semibold text-dark">{bank}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* WALLETS Selector */}
                    {selectedPaymentMethod === 'WALLET' && (
                      <div className="space-y-4">
                        <p className="text-xs uppercase font-extrabold tracking-wider text-primary">Select Digital Wallet</p>
                        <div className="grid grid-cols-1 gap-2.5">
                          {['Paytm Wallet', 'PhonePe Wallet', 'Mobikwik Wallet', 'Amazon Pay'].map((wallet) => (
                            <label key={wallet} className={`flex items-center gap-3 border px-4 py-2.5 rounded-xl bg-white cursor-pointer transition-colors ${selectedWallet === wallet ? 'border-primary ring-2 ring-primary/5 bg-primary/5' : 'border-gray-100'}`}>
                              <input 
                                type="radio" 
                                name="selectedWallet"
                                checked={selectedWallet === wallet}
                                onChange={() => setSelectedWallet(wallet)}
                                className="text-primary focus:ring-primary h-4 w-4" 
                              />
                              <span className="text-xs font-semibold text-dark">{wallet}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* CASH ON DELIVERY DETAILS NOTE */}
                    {selectedPaymentMethod === 'COD' && (
                      <div className="space-y-4 text-center py-6">
                        <div className="w-12 h-12 bg-accent/10 border border-accent rounded-full flex items-center justify-center mx-auto text-accent">
                          <AlertCircle size={24} />
                        </div>
                        <h3 className="font-serif text-lg text-dark">Cash on Delivery selected</h3>
                        <p className="text-xs text-gray-500 max-w-sm mx-auto">
                          Please note that CoD payments are subject to a **₹50 Cash Handling Fee** from our shipping partners. 
                        </p>
                        <div className="p-3 bg-accent/5 border border-accent/10 text-accent font-bold text-xs uppercase tracking-wider rounded-xl inline-block">
                          ₹50 fee added to final checkout total
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                  <button 
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-dark flex items-center gap-1 transition-colors"
                  >
                    <ArrowLeft size={13} /> Back to Shipping
                  </button>
                  <button 
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="bg-primary hover:bg-dark text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Review Order <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review summary order page before checkout */}
            {currentStep === 3 && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl space-y-8">
                <h2 className="font-serif text-2xl text-dark flex items-center gap-2 border-b border-gray-100 pb-4">
                  <ShieldCheck size={24} className="text-primary" /> Verification & Order Confirmation
                </h2>

                {/* Shipping & Payment Recap banner */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface/30 p-5 rounded-3xl border border-gray-50">
                  
                  {/* Shipping Recap */}
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Shipping Destination</span>
                    <p className="text-xs font-bold text-dark mt-1.5">{getActiveAddress()?.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {getActiveAddress()?.addressLine1}, {getActiveAddress()?.addressLine2}, {getActiveAddress()?.city}, {getActiveAddress()?.state} - {getActiveAddress()?.pincode}
                    </p>
                    <button 
                      onClick={() => setCurrentStep(1)}
                      className="text-[10px] font-bold text-primary uppercase tracking-wider underline mt-3 inline-block"
                    >
                      Change Address
                    </button>
                  </div>

                  {/* Payment Recap */}
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Selected Payment Channel</span>
                    <p className="text-xs font-bold text-dark mt-1.5 flex items-center gap-2 uppercase">
                      <CreditCard size={14} className="text-primary" /> {selectedPaymentMethod} MODE
                    </p>
                    <p className="text-xs text-gray-400 mt-1 font-medium">
                      {selectedPaymentMethod === 'CARD' && `Card Holder Name: ${cardHolderName || 'Saved Card'}`}
                      {selectedPaymentMethod === 'UPI' && `UPI ID Handler: ${upiId || 'QR code scan option'}`}
                      {selectedPaymentMethod === 'NB' && `Selected Net Bank: ${selectedBank}`}
                      {selectedPaymentMethod === 'WALLET' && `Wallet: ${selectedWallet}`}
                      {selectedPaymentMethod === 'COD' && 'CoD payment cash on delivery. Extra ₹50 partner charge.'}
                    </p>
                    <button 
                      onClick={() => setCurrentStep(2)}
                      className="text-[10px] font-bold text-primary uppercase tracking-wider underline mt-3 inline-block"
                    >
                      Modify Mode
                    </button>
                  </div>

                </div>

                {/* Collapsible item overview */}
                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">Ordered Items List</span>
                  <div className="border border-gray-100 rounded-3xl p-4 md:p-6 space-y-4">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center gap-4 justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                        <div className="flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-12 h-16 object-cover rounded-xl bg-surface flex-shrink-0" />
                          <div>
                            <h4 className="text-xs font-bold text-dark">{item.name}</h4>
                            <p className="text-[10px] text-gray-500 mt-0.5 uppercase">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-dark font-mono">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* final warning consent lock button placement */}
                <div className="space-y-4 pt-4 border-t border-gray-100 bg-surface/1 p-4 rounded-2xl">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
                    By confirming this order validation, you represent that you agree to our standard terms & conditions, safety privacy provisions, and shipping timelines. Your card payment parameters/UPI details are secured standard via encryptions.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <button 
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-dark flex items-center gap-1 transition-colors"
                    >
                      <ArrowLeft size={13} /> Modify Payment
                    </button>
                    <button 
                      type="button" 
                      onClick={handlePlaceOrder}
                      className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-2xl transition-all hover:scale-102 cursor-pointer"
                    >
                      <Lock size={14} /> Complete & Place Order - {formatPrice(finalTotal)}
                    </button>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* SEC 2: Summary recalculations column (RIGHT) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            
            {/* Promo code wrapper */}
            {currentStep < 3 && (
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl mb-6 space-y-4">
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-dark flex items-center gap-1.5">
                  <Percent size={14} className="text-primary" /> Apply Offer Promo
                </h3>
                
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="ENTER CODE..."
                      value={couponInput}
                      onChange={e => {
                        setCouponInput(e.target.value);
                        setCouponError('');
                      }}
                      className="flex-grow text-xs uppercase px-3 py-2 border border-gray-200 outline-none rounded-xl focus:border-primary font-mono text-center font-bold" 
                    />
                    <button 
                      type="submit"
                      className="bg-primary hover:bg-dark text-white text-[10px] font-bold uppercase px-4 rounded-xl transition-colors tracking-wider"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="bg-emerald-50 border border-emerald-300/30 p-3 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold bg-emerald-700 text-white px-2 py-0.5 rounded">{appliedCoupon.code}</span>
                      <p className="text-[10px] font-bold text-emerald-800 mt-1">{appliedCoupon.discountPercent}% OFF</p>
                    </div>
                    <button 
                      onClick={removeCoupon}
                      className="text-[10px] font-bold text-red-600 hover:text-red-800 uppercase"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {couponError && (
                  <p className="text-xs text-red-500 font-bold mt-1">✕ {couponError}</p>
                )}
              </div>
            )}

            {/* Calculations summaries */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl space-y-4">
              <h3 className="font-serif text-lg text-dark border-b border-gray-100 pb-3">Amount Summary</h3>
              
              <div className="space-y-3 text-xs md:text-sm font-medium">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="text-dark font-semibold">{formatPrice(subtotal)}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>-{formatPrice(couponDiscountSum)}</span>
                  </div>
                )}

                {selectedPaymentMethod === 'COD' && (
                  <div className="flex justify-between text-accent">
                    <span>CoD Handling Fee</span>
                    <span>+{formatPrice(codFee)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-500">
                  <span>Standard Shipping</span>
                  <span className={deliveryFee - codFee === 0 ? 'text-emerald-600 font-bold' : 'text-dark font-semibold'}>
                    {deliveryFee - codFee === 0 ? 'FREE' : formatPrice(deliveryFee - codFee)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>GST Taxes (12%)</span>
                  <span className="text-dark font-semibold">{formatPrice(gst)}</span>
                </div>

                {totalSavings > 0 && (
                  <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl flex items-center justify-between text-xs text-emerald-800 font-bold">
                    <span>🛡️ Cumulative Savings</span>
                    <span>{formatPrice(totalSavings)}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-between items-baseline">
                <span className="font-serif text-sm">Grand Total</span>
                <span className="font-serif text-2xl text-primary font-bold">{formatPrice(finalTotal)}</span>
              </div>

              <p className="text-[10px] text-gray-400 text-center uppercase tracking-wider bg-surface/40 py-2.5 rounded-xl">
                🔒 Safe Encryption-Guaranteed Transaction
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
