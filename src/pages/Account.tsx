import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  Gift, 
  Bell, 
  LogOut, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  ShieldCheck, 
  ArrowRight,
  Camera,
  Star,
  Settings,
  CreditCard,
  Trash2,
  Copy,
  Plus,
  Share2,
  ListOrdered,
  Truck,
  RotateCcw,
  AlertTriangle,
  Award,
  Edit2,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { TRENDING_PRODUCTS, FLASH_SALE_PRODUCTS } from '../data';

type AccountTab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'payments' | 'coupons' | 'reviews' | 'notifications';

// Interactive Shipping Address model
interface ShippingAddress {
  id: string;
  tag: 'Home' | 'Work' | 'Other';
  name: string;
  addressLine: string;
  cityState: string;
  pincode: string;
  isDefault: boolean;
}

// Interactive Payment Card model
interface SavedPayment {
  id: string;
  bankName: string;
  lastFour: string;
  cardType: 'Visa' | 'Mastercard' | 'RuPay';
  expiry: string;
  holder: string;
}

// Order History State to allow interactive Cancellation/Return
interface Order {
  id: string;
  itemName: string;
  image: string;
  amount: number;
  date: string;
  status: 'Placed' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Return Requested';
  trackingStep: number; // 1 to 4
  courierLogs: string[];
}

export default function Account() {
  const { user, logout } = useAuth();
  const { wishlist, cart, addToCart, toggleWishlist, addToast } = useCart();
  const navigate = useNavigate();

  // Active sub-section tab inside sidebar
  const [activeTab, setActiveTab] = useState<AccountTab>('profile');

  // Interactive Personal States
  const [editName, setEditName] = useState(user?.name || 'Priya Sharma');
  const [editEmail, setEditEmail] = useState(user?.email || 'user@aria.com');
  const [editPhone, setEditPhone] = useState(user?.phone || '9876543210');
  const [editBirthday, setEditBirthday] = useState(user?.birthday || '1995-12-15');
  const [editGender, setEditGender] = useState(user?.gender || 'Female');
  const [tempProfilePhoto, setTempProfilePhoto] = useState<string>("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300");
  
  // Crop / Upload Interaction States
  const [showCropModal, setShowCropModal] = useState(false);
  const [cropScale, setCropScale] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Password Modification States
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmNewPass, setConfirmNewPass] = useState('');

  // Preference Toggles
  const [promoEmail, setPromoEmail] = useState(true);
  const [whatsappAlert, setWhatsappAlert] = useState(user?.whatsappOptIn || true);
  const [smsDelivery, setSmsDelivery] = useState(true);

  // Address Collection
  const [addresses, setAddresses] = useState<ShippingAddress[]>([
    {
      id: 'addr-1',
      tag: 'Home',
      name: 'Priya Sharma',
      addressLine: 'Apt 402, Golden Heights Roof, MG Road',
      cityState: 'Bengaluru, Karnataka',
      pincode: '560001',
      isDefault: true
    },
    {
      id: 'addr-2',
      tag: 'Work',
      name: 'Priya Sharma',
      addressLine: 'Studio 12, Indiranagar Creative Hub',
      cityState: 'Bengaluru, Karnataka',
      pincode: '560038',
      isDefault: false
    }
  ]);
  const [newAddrName, setNewAddrName] = useState('');
  const [newAddrLine, setNewAddrLine] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('');
  const [newAddrPin, setNewAddrPin] = useState('');
  const [newAddrTag, setNewAddrTag] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [showAddAddress, setShowAddAddress] = useState(false);

  // Saved Premium Bank Cards
  const [savedPayments, setSavedPayments] = useState<SavedPayment[]>([
    {
      id: 'pay-1',
      bankName: 'HDFC Bank Infinia',
      lastFour: '8922',
      cardType: 'Visa',
      expiry: '09/31',
      holder: 'PRIYA SHARMA'
    },
    {
      id: 'pay-2',
      bankName: 'ICICI Wealth Select',
      lastFour: '1104',
      cardType: 'Mastercard',
      expiry: '12/29',
      holder: 'PRIYA SHARMA'
    }
  ]);
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardHolder, setNewCardHolder] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [newCardBank, setNewCardBank] = useState('');
  const [newCardType, setNewCardType] = useState<'Visa' | 'Mastercard' | 'RuPay'>('Visa');
  const [showAddCard, setShowAddCard] = useState(false);

  // Custom Orders with cancellation / tracker states
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-982110',
      itemName: 'Ivory Embroidered Kurti',
      amount: 1800,
      date: 'May 24, 2026',
      image: 'https://images.unsplash.com/photo-1583391733975-0a1fb86e3f05?q=80&w=400',
      status: 'Placed',
      trackingStep: 1,
      courierLogs: [
        'May 24, 2026 14:02 - Premium packaging complete at Bengaluru Central Warehouse.',
        'May 24, 2026 15:30 - Dispatched coordinate files to local delivery partners.'
      ]
    },
    {
      id: 'ORD-871142',
      itemName: 'Midnight Plum Anarkali',
      amount: 4500,
      date: 'May 22, 2026',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?q=80&w=400',
      status: 'Shipped',
      trackingStep: 3,
      courierLogs: [
        'May 22, 2026 09:12 - Transit initialized from Mumbai Airport Cargo Terminal.',
        'May 23, 2026 11:45 - Arrived at regional dispatch depot, Bangalore East.'
      ]
    },
    {
      id: 'ORD-651089',
      itemName: 'Champagne Zari Saree',
      amount: 8200,
      date: 'May 10, 2026',
      image: 'https://images.unsplash.com/photo-1615886566453-6ec29505dfad?q=80&w=400',
      status: 'Delivered',
      trackingStep: 4,
      courierLogs: [
        'May 10, 2026 16:20 - Handed safely to Priya Sharma (OTP verification successful).',
        'May 10, 2026 10:15 - Out for final express delivery with Courier Marshall.'
      ]
    }
  ]);
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<Order | null>(null);
  const [cancelModalOrder, setCancelModalOrder] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState('Too loose / fit modifications requested');

  // Customer reviews section
  const [writtenReviews, setWrittenReviews] = useState([
    {
      id: 'rev-1',
      itemName: 'Classic Cotton Saree',
      rating: 5,
      date: 'April 20, 2026',
      comment: 'Absolutely spectacular. The gold leaf borders hold their weave perfectly and the weight of the cotton is so soothing.'
    }
  ]);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewOrder, setReviewOrder] = useState<Order | null>(null);

  // Security Lock Checks
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  // Sync details if initial changes are requested
  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addToast("Profile credentials successfully synced!");
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirmNewPass) {
      addToast("Passwords do not match!");
      return;
    }
    if (newPass.length < 6) {
      addToast("Password must be at least 6 characters.");
      return;
    }
    addToast("Aria lock changed. Please log in securely next session with this key.");
    setCurrentPass('');
    setNewPass('');
    setConfirmNewPass('');
  };

  // Image crop simulated handler
  const triggerPhotoUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setTempProfilePhoto(reader.result as string);
        setShowCropModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveCroppedPhoto = () => {
    setShowCropModal(false);
    addToast("Premium profile avatar refreshed with tailored crop specs.");
  };

  // Order Actions
  const openTracking = (order: Order) => {
    setSelectedTrackingOrder(order);
  };

  const handleCancelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cancelModalOrder) return;

    setOrders(prev =>
      prev.map(o => {
        if (o.id === cancelModalOrder.id) {
          return { 
            ...o, 
            status: o.status === 'Delivered' ? 'Return Requested' : 'Cancelled',
            courierLogs: [
              `May 25, 2026 - ${o.status === 'Delivered' ? 'Return' : 'Cancellation'} initiated. Reason: ${cancelReason}`,
              ...o.courierLogs
            ] 
          };
        }
        return o;
      })
    );

    addToast(`Request logged: ${cancelModalOrder.id} successfully updated.`);
    setCancelModalOrder(null);
  };

  // Add Address helper
  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrName || !newAddrLine || !newAddrCity || !newAddrPin) {
      addToast("Please fill all coordinates.");
      return;
    }
    const newAddr: ShippingAddress = {
      id: `addr-${Date.now()}`,
      tag: newAddrTag,
      name: newAddrName,
      addressLine: newAddrLine,
      cityState: newAddrCity,
      pincode: newAddrPin,
      isDefault: addresses.length === 0
    };
    setAddresses(prev => [...prev, newAddr]);
    addToast("Registered new shipping coordinates.");
    setShowAddAddress(false);
    setNewAddrName('');
    setNewAddrLine('');
    setNewAddrCity('');
    setNewAddrPin('');
  };

  // Set Address default
  const setDefaultAddress = (id: string) => {
    setAddresses(prev =>
      prev.map(a => ({ ...a, isDefault: a.id === id }))
    );
    addToast("Default billing/shipping address updated.");
  };

  // Remove Address
  const removeAddress = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
    addToast("Address successfully removed.");
  };

  // Add Card helper
  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardNumber || !newCardHolder || !newCardExpiry || !newCardBank) {
      addToast("Card metrics incomplete.");
      return;
    }
    const newCard: SavedPayment = {
      id: `pay-${Date.now()}`,
      bankName: newCardBank,
      lastFour: newCardNumber.slice(-4),
      cardType: newCardType,
      expiry: newCardExpiry,
      holder: newCardHolder.toUpperCase()
    };
    setSavedPayments(prev => [...prev, newCard]);
    addToast(`Linked ${newCardBank} account safely.`);
    setShowAddCard(false);
    setNewCardNumber('');
    setNewCardHolder('');
    setNewCardExpiry('');
    setNewCardBank('');
  };

  // Remove Payment
  const removePayment = (id: string) => {
    setSavedPayments(prev => prev.filter(p => p.id !== id));
    addToast("Vault locked card removed.");
  };

  // Coupon click copy
  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    addToast(`Promo code "${code}" copied instantly!`);
  };

  // Add review submission
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewOrder) return;
    const newReview = {
      id: `rev-${Date.now()}`,
      itemName: reviewOrder.itemName,
      rating: reviewRating,
      date: 'Today',
      comment: reviewComment
    };
    setWrittenReviews(prev => [newReview, ...prev]);
    addToast("Your verification review was posted to our weavers guild!");
    setReviewOrder(null);
    setReviewComment('');
  };

  // Share Wishlist action
  const handleShareWishlist = () => {
    const mockUrl = `${window.location.origin}/share/wishlist/2026-${user.phone}`;
    navigator.clipboard.writeText(mockUrl);
    addToast("Your private wishlist sharing token copied to clipboard!", "Copy Link", () => {
      navigator.clipboard.writeText(mockUrl);
    });
  };

  const handleLogoutClick = () => {
    logout();
    addToast("Successfully logged out of your Aria session.");
    navigate('/');
  };

  // Grab products that are actually in wishlist state
  const wishlistProducts = [...TRENDING_PRODUCTS, ...FLASH_SALE_PRODUCTS].filter(p => 
    wishlist.includes(typeof p.id === 'string' && p.id.startsWith('p') ? parseInt(p.id.slice(1)) : parseInt(p.id.replace('fs', '10')))
  );

  return (
    <div className="absolute top-16 left-0 right-0 min-h-screen bg-surface py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SIDEBAR NAVIGATION PANEL */}
        <div className="lg:col-span-3 bg-white border border-secondary/15 rounded-3xl p-6 shadow-sm space-y-8">
          {/* Visual Avatar with Cropping Button */}
          <div className="text-center relative">
            <div className="relative w-24 h-24 mx-auto group">
              <img 
                src={tempProfilePhoto} 
                alt="Profile Avatar"
                className="w-24 h-24 rounded-full object-cover border-4 border-secondary/20 shadow-inner group-hover:brightness-90 transition-all"
                style={{ transform: `scale(${cropScale})` }}
              />
              <button 
                onClick={triggerPhotoUpload}
                className="absolute bottom-0 right-0 bg-secondary hover:bg-primary text-white p-2 rounded-full shadow-lg border border-white cursor-pointer transition-colors"
                aria-label="Upload profile image"
              >
                <Camera size={14} />
              </button>
              <input 
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            
            <h2 className="font-serif text-lg font-bold text-primary tracking-wide uppercase mt-4 mb-0.5">{editName}</h2>
            <span className="bg-secondary/10 text-secondary text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase">Luxe Patron</span>
          </div>

          {/* Sizing Information Indicator */}
          <div className="bg-primary/[0.03] border border-primary/5 rounded-2xl p-4 text-center">
            <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Tailored Spec Profile</span>
            <div className="flex justify-center gap-2">
              <span className="text-xs font-bold text-primary font-mono bg-white px-2.5 py-1 rounded-md border border-slate-100">FIT: {editGender}</span>
              <span className="text-xs font-bold text-primary font-mono bg-white px-2.5 py-1 rounded-md border border-slate-100">DISC: 15%</span>
            </div>
          </div>

          {/* Navigation Links list */}
          <nav className="flex flex-col gap-1.5 pt-4 border-t border-slate-100">
            {[
              { id: 'profile', label: 'My Profile', icon: <UserIcon size={16} /> },
              { id: 'orders', label: 'My Orders', icon: <ListOrdered size={16} /> },
              { id: 'wishlist', label: 'Wishlist', icon: <Heart size={16} /> },
              { id: 'addresses', label: 'Addresses', icon: <MapPin size={16} /> },
              { id: 'payments', label: 'Payments', icon: <CreditCard size={16} /> },
              { id: 'coupons', label: 'Coupons', icon: <Award size={16} /> },
              { id: 'reviews', label: 'Reviews', icon: <Star size={16} /> },
              { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-primary text-white shadow-md' 
                    : 'hover:bg-slate-50 text-gray-500 hover:text-dark'
                }`}
              >
                <span className="flex items-center gap-3">
                  {tab.icon} {tab.label}
                </span>
                {tab.id === 'wishlist' && wishlist.length > 0 && (
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${activeTab === 'wishlist' ? 'bg-secondary text-primary' : 'bg-accent/10 text-accent'}`}>
                    {wishlist.length}
                  </span>
                )}
              </button>
            ))}

            <button 
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs font-bold uppercase tracking-widest text-[#B33A3A] hover:bg-[#B33A3A]/5 transition-all cursor-pointer mt-3"
            >
              <LogOut size={16} /> Logout Profile
            </button>
          </nav>
        </div>

        {/* WORKOUTS / CONTENT REGION FOR SUB SECTIONS */}
        <div className="lg:col-span-9 space-y-6">

          <AnimatePresence mode="wait">
            {/* TAB: PROFILE CONFIGURATION */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-10 animate-none"
              >
                {/* Header info */}
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">My Profile Details</h3>
                  <p className="text-gray-500 text-xs tracking-wide">Update your personal preferences, sizing metrics, and bespoke accounts settings below.</p>
                </div>

                <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      required
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none transition-colors bg-gray-50 cursor-not-allowed text-gray-400"
                      disabled
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Phone Coordinate *
                    </label>
                    <input 
                      type="tel" 
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Personal Birthday
                    </label>
                    <input 
                      type="date" 
                      value={editBirthday}
                      onChange={(e) => setEditBirthday(e.target.value)}
                      className="w-full h-11 border border-slate-200 px-4 rounded-xl text-xs font-mono font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none transition-colors"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <span className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-2.5">
                      Sizing Segment For Curated Collections
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {['Female', 'Male', 'Non-binary', 'Prefer not to say'].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setEditGender(g)}
                          className={`px-4 py-2 border-2 rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer transition-all ${editGender === g ? 'border-secondary bg-secondary/10 text-secondary' : 'border-slate-100 text-gray-400 hover:border-gray-200 hover:text-dark'}`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2 pt-3">
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-primary/95 transition-colors shadow-md justify-center flex items-center cursor-pointer"
                    >
                      Save Profile Metrics
                    </button>
                  </div>
                </form>

                {/* Sub-form: Change Password */}
                <div className="pt-8 border-t border-slate-100">
                  <h4 className="font-serif text-lg font-bold text-primary uppercase tracking-wider mb-4">Guard Password Identity</h4>
                  <form onSubmit={handlePasswordReset} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Current Password</label>
                      <input 
                        type="password"
                        placeholder="••••••••"
                        value={currentPass}
                        onChange={(e) => setCurrentPass(e.target.value)}
                        className="w-full h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">New Password</label>
                      <input 
                        type="password"
                        placeholder="••••••••"
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        className="w-full h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <button 
                        type="submit"
                        className="w-full h-11 border border-secondary text-primary hover:bg-primary hover:text-white transition-colors rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer"
                      >
                        Change Key Code
                      </button>
                    </div>
                  </form>
                </div>

                {/* Sub-form: Notification Preferences toggles */}
                <div className="pt-8 border-t border-slate-100">
                  <h4 className="font-serif text-lg font-bold text-primary uppercase tracking-wider mb-2">Notification VIP Preferences</h4>
                  <p className="text-gray-400 text-xs tracking-wide mb-6">Dispatch coordinates selection for digital collection launches and express delivery alerts.</p>
                  
                  <div className="space-y-4">
                    {[
                      { state: promoEmail, set: setPromoEmail, title: 'Email Catalogs & VIP Invitations', desc: 'Arrive inside your electronic mailbox with bespoke sizing recommendations.' },
                      { state: whatsappAlert, set: setWhatsappAlert, title: 'WhatsApp Express Log Coordinate Alerts', desc: 'Secure logistic dispatch details and item receipt queries delivered direct to phone.' },
                      { state: smsDelivery, set: setSmsDelivery, title: 'SMS Transaction Invoices', desc: 'Urgent account locks alerts and secure banking receipts.' }
                    ].map((pref, i) => (
                      <div key={i} className="flex justify-between items-start gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div className="space-y-1">
                          <span className="block text-xs font-bold text-primary uppercase tracking-wide">{pref.title}</span>
                          <span className="block text-xs text-gray-500 font-semibold">{pref.desc}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => pref.set(!pref.state)}
                          className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer flex-shrink-0 ${pref.state ? 'bg-secondary' : 'bg-slate-200'}`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${pref.state ? 'translate-x-6' : 'translate-x-0'}`}></div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: MY ORDERS LOG & CANCEL / TRACK WORKFLOWS */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="space-y-6"
              >
                <div className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm">
                  <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">My Wardrobe Timeline</h3>
                  <p className="text-gray-500 text-xs tracking-wide">Track express logistics, explore step-by-step courier coordinates, or request fitting returns.</p>
                </div>

                {orders.map((ord) => (
                  <div key={ord.id} className="bg-white border border-secondary/10 rounded-2xl p-5 md:p-6 shadow-sm space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-50 pb-4">
                      <div className="flex items-center gap-4">
                        <img src={ord.image} alt={ord.itemName} className="w-14 h-18 rounded-lg object-cover shadow-sm bg-slate-50" />
                        <div>
                          <span className="text-[9px] font-extrabold tracking-widest text-secondary font-mono">{ord.id}</span>
                          <h4 className="font-serif text-base font-bold text-primary uppercase mt-1">{ord.itemName}</h4>
                        </div>
                      </div>

                      <div className="text-right flex flex-col items-start md:items-end gap-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#9c7c3c] font-mono">Date: {ord.date}</span>
                        <span className="text-xs font-extrabold text-accent">₹{ord.amount.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Timeline Tracker display */}
                    <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5Packed font-semibold">
                          <Truck size={12} className="text-secondary" /> Active Status:
                        </span>
                        <span className={`text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                          ord.status === 'Cancelled' ? 'bg-[#ff0000]/10 text-[#c70000]' :
                          ord.status === 'Return Requested' ? 'bg-[#9c7c3c]/15 text-[#9c7c3c]' :
                          'bg-primary text-white'
                        }`}>
                          {ord.status}
                        </span>
                      </div>

                      {ord.status !== 'Cancelled' && ord.status !== 'Return Requested' ? (
                        <div className="grid grid-cols-4 gap-2 text-center relative">
                          <div className="absolute top-3 left-[12%] right-[12%] h-0.5 bg-slate-200 -z-10"></div>
                          {['Placed', 'Confirmed', 'Shipped', 'Delivered'].map((label, stepIdx) => {
                            const stepActive = ord.trackingStep > stepIdx;
                            return (
                              <div key={label} className="flex flex-col items-center">
                                <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center text-[10px] font-bold font-mono transition-colors shadow-sm ${
                                  stepActive ? 'bg-secondary text-primary border border-primary' : 'bg-white text-gray-400 border border-slate-200'
                                }`}>
                                  {stepActive ? <Check size={10} /> : stepIdx + 1}
                                </div>
                                <span className={`text-[8.5px] font-extrabold tracking-widest uppercase mt-2 ${stepIdx + 1 <= ord.trackingStep ? 'text-primary' : 'text-gray-400'}`}>
                                  {label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-center py-2 text-xs font-semibold text-gray-500 uppercase tracking-widest bg-gray-100/50 rounded-lg">
                          This purchase path is final (Status Key: {ord.status})
                        </div>
                      )}
                    </div>

                    {/* Footer buttons tracking vs cancel/return */}
                    <div className="flex flex-wrap gap-3">
                      {ord.status !== 'Cancelled' && ord.status !== 'Return Requested' && (
                        <button
                          onClick={() => openTracking(ord)}
                          className="flex-1 min-w-max px-4 py-2.5 bg-primary hover:bg-primary/95 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Truck size={12} /> Track Delivery Logs
                        </button>
                      )}

                      {ord.status !== 'Cancelled' && ord.status !== 'Return Requested' && (
                        <button
                          onClick={() => setCancelModalOrder(ord)}
                          className="px-4 py-2.5 border border-slate-200 hover:border-[#ff0000]/30 hover:bg-[#ff0000]/5 text-gray-500 hover:text-[#c70000] rounded-xl text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                        >
                          {ord.status === 'Delivered' ? 'Request Return' : 'Cancel Courier'}
                        </button>
                      )}

                      {ord.status === 'Delivered' && (
                        <button
                          onClick={() => setReviewOrder(ord)}
                          className="px-4 py-2.5 border border-secondary text-primary hover:bg-primary hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                        >
                          Write Star Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* TAB: WISHLIST VIEW (GRID) */}
            {activeTab === 'wishlist' && (
              <motion.div
                key="wishlist"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-50 pb-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">My Saved Curations</h3>
                    <p className="text-gray-500 text-xs tracking-wide">Items saved to wishlist inside your local user session variables.</p>
                  </div>

                  <button
                    onClick={handleShareWishlist}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 hover:bg-secondary/20 rounded-xl text-secondary text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <Share2 size={13} /> Share Curations Link
                  </button>
                </div>

                {wishlist.length === 0 ? (
                  <div className="text-center py-16">
                    <Heart size={44} className="text-gray-300 mx-auto mb-4 animate-pulse" />
                    <h4 className="text-sm font-bold uppercase tracking-widest text-[#9c7c3c] mb-2">Private collection empty</h4>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6 font-medium">Head back to the heirloom categories to populate your curated profile dashboard.</p>
                    <Link to="/shop" className="px-6 py-2.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-xl">Go Explore Styles</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlistProducts.map((p) => {
                      // Simulated sale notifier
                      const hasSaleIndicator = parseInt(p.id.replace(/[^0-9]/g, '')) % 2 === 0;
                      return (
                        <div key={p.id} className="border border-slate-50 hover:border-secondary/20 rounded-2xl overflow-hidden p-3.5 flex flex-col justify-between hover:shadow-md transition-all relative">
                          
                          {/* Item went on sale notifier Badge */}
                          {hasSaleIndicator && (
                            <span className="absolute top-4 left-4 bg-accent text-white text-[8px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-md flex items-center gap-1">
                              <Bell size={10} className="animate-bounce" /> Item on Sale!
                            </span>
                          )}

                          <div className="space-y-3">
                            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-slate-50 relative">
                              <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                              <button
                                onClick={() => toggleWishlist(typeof p.id === 'string' && p.id.startsWith('p') ? parseInt(p.id.slice(1)) : parseInt(p.id.replace('fs', '10')))}
                                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-accent shadow-sm cursor-pointer hover:bg-accent hover:text-white transition-colors"
                                aria-label="Remove item from wishlist"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                            
                            <div>
                              <h4 className="font-serif text-sm font-bold text-primary truncate uppercase">{p.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-black text-accent">₹{p.price.toLocaleString()}</span>
                                {p.originalPrice && (
                                  <span className="text-[10px] text-gray-300 line-through">₹{p.originalPrice.toLocaleString()}</span>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              addToCart({
                                id: typeof p.id === 'string' && p.id.startsWith('p') ? parseInt(p.id.slice(1)) : parseInt(p.id.replace('fs', '10')),
                                name: p.title,
                                price: p.price,
                                image: p.image,
                                size: 'M',
                                color: 'Curated Heritage',
                                colorHex: '#C37'
                              });
                            }}
                            className="w-full h-9 bg-primary text-white hover:bg-secondary hover:text-primary rounded-xl text-[9px] font-bold uppercase tracking-widest mt-4 cursor-pointer"
                          >
                            Direct Add to Bag
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB: ADDRESSES FORM MANAGEMENT */}
            {activeTab === 'addresses' && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-50 pb-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">My Delivery Coords</h3>
                    <p className="text-gray-500 text-xs tracking-wide">Register secure addresses for express checkout dispatches.</p>
                  </div>

                  <button
                    onClick={() => setShowAddAddress(!showAddAddress)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-secondary text-white hover:text-primary rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
                  >
                    <Plus size={13} /> {showAddAddress ? 'Hide Fields' : 'Add Address'}
                  </button>
                </div>

                {showAddAddress && (
                  <motion.form 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    onSubmit={handleAddAddressSubmit} 
                    className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Recipients Legal Name *</label>
                        <input type="text" required placeholder="e.g. Priya Sharma" value={newAddrName} onChange={e => setNewAddrName(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none" />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Label Tag</label>
                        <select value={newAddrTag} onChange={e => setNewAddrTag(e.target.value as any)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none">
                          <option value="Home">Home (Default Residence)</option>
                          <option value="Work">Work (Office Gate / Lounge)</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Street Coordinates *</label>
                      <input type="text" required placeholder="Apt Suite, Building, Lane" value={newAddrLine} onChange={e => setNewAddrLine(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">City & State Coordinates *</label>
                        <input type="text" required placeholder="Bengaluru, Karnataka" value={newAddrCity} onChange={e => setNewAddrCity(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none" />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">PIN code *</label>
                        <input type="text" required placeholder="560001" value={newAddrPin} onChange={e => setNewAddrPin(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-serif font-semibold outline-none" />
                      </div>
                    </div>
                    <button type="submit" className="px-5 py-2 bg-[#9c7c3c] hover:bg-primary text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer">Register Address</button>
                  </motion.form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((a) => (
                    <div key={a.id} className={`border rounded-2xl p-5 space-y-3 relative transition-all ${a.isDefault ? 'border-secondary bg-secondary/[0.03]' : 'border-slate-100 hover:border-slate-300'}`}>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase bg-slate-100/70 border border-slate-200/50 text-primary font-mono select-none">{a.tag}</span>
                        {a.isDefault && (
                          <span className="text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase bg-secondary text-primary tracking-widest">Active Courier</span>
                        )}
                      </div>

                      <div className="text-xs leading-relaxed space-y-0.5">
                        <span className="block font-bold text-dark">{a.name}</span>
                        <span className="block text-gray-500 font-medium">{a.addressLine}</span>
                        <span className="block text-gray-500 font-medium">{a.cityState} - <span className="font-mono">{a.pincode}</span></span>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        {!a.isDefault ? (
                          <button
                            onClick={() => setDefaultAddress(a.id)}
                            className="text-[9px] font-extrabold uppercase text-secondary hover:text-primary transition-colors cursor-pointer"
                          >
                            Set Default
                          </button>
                        ) : (
                          <span className="text-[8.5px] font-extrabold uppercase text-gray-400">Current Default</span>
                        )}

                        <button
                          onClick={() => removeAddress(a.id)}
                          className="text-gray-400 hover:text-[#B33A3A] transition-colors cursor-pointer"
                          aria-label="Remove Address"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: PAYMENTS VAULT */}
            {activeTab === 'payments' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-50 pb-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">Vault Lock Payments</h3>
                    <p className="text-gray-500 text-xs tracking-wide font-medium">Link authorized credit facilities securely mapped within our system.</p>
                  </div>

                  <button
                    onClick={() => setShowAddCard(!showAddCard)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-secondary text-white hover:text-primary rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
                  >
                    <Plus size={13} /> {showAddCard ? 'Hide Details' : 'Add Card'}
                  </button>
                </div>

                {showAddCard && (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleAddCardSubmit} 
                    className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Financial Institution *</label>
                        <input type="text" required placeholder="e.g. HDFC Bank" value={newCardBank} onChange={e => setNewCardBank(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none" />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Card Brand Network</label>
                        <select value={newCardType} onChange={e => setNewCardType(e.target.value as any)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none">
                          <option value="Visa">Visa Signature / Infinite</option>
                          <option value="Mastercard">Mastercard World Alliance</option>
                          <option value="RuPay">RuPay Elite Secure</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Card Number *</label>
                        <input type="text" required maxLength={16} placeholder="4242XXXXXXXX8922" value={newCardNumber} onChange={e => setNewCardNumber(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-mono font-semibold outline-none" />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Card Holder Name *</label>
                        <input type="text" required placeholder="PRIYA SHARMA" value={newCardHolder} onChange={e => setNewCardHolder(e.target.value)} className="w-[100%] h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-semibold outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Expiry Date (MM/YY) *</label>
                      <input type="text" required maxLength={5} placeholder="12/29" value={newCardExpiry} onChange={e => setNewCardExpiry(e.target.value)} className="w-1/3 h-10 border border-slate-200 px-3 bg-white rounded-lg text-xs font-mono font-semibold outline-none" />
                    </div>
                    <button type="submit" className="px-5 py-2 bg-[#9c7c3c] hover:bg-primary text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer">Verify & Save Payment Method</button>
                  </motion.form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {savedPayments.map((p) => (
                    <div key={p.id} className="bg-gradient-to-br from-[#1c111c] via-[#2d1b2d] to-[#140b14] rounded-2xl p-6 text-white relative h-44 shadow-lg border border-white/5 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="block text-[10px] uppercase font-bold tracking-widest text-secondary">{p.bankName}</span>
                          <span className="block text-[8px] tracking-[0.2em] text-white/40 uppercase mt-0.5">{p.cardType} ELITE EXCLUSIVE</span>
                        </div>
                        <span className="text-white/25 italic font-serif text-lg font-black tracking-normal select-none">ARIA</span>
                      </div>

                      <div className="font-mono text-sm tracking-widest text-[#FFFDD0] py-2">
                        ••••  ••••  ••••  {p.lastFour}
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <span className="block text-[7px] text-white/30 uppercase tracking-widest">Card Patron</span>
                          <span className="block text-[10px] font-bold uppercase tracking-wide truncate max-w-[170px]">{p.holder}</span>
                        </div>
                        <div className="text-right flex items-center gap-4">
                          <div>
                            <span className="block text-[7px] text-white/30 uppercase tracking-widest">Valid Thru</span>
                            <span className="block text-[9px] font-bold font-mono text-[#ffd700]">{p.expiry}</span>
                          </div>
                          <button
                            onClick={() => removePayment(p.id)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/60 hover:text-[#FA8072] transition-colors cursor-pointer"
                            aria-label="Delete saved payment method"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: COUPONS PORTFOLIO */}
            {activeTab === 'coupons' && (
              <motion.div
                key="coupons"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">My Exclusive Vouchers</h3>
                  <p className="text-gray-500 text-xs tracking-wide font-medium">Access unlocked promos assigned dynamically to your membership grade.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { code: 'ARIA20', percent: 20, desc: 'Get 20% flat discount on coordinates of luxury orders above ₹3,999.', min: '₹3,999' },
                    { code: 'FESTIVE500', percent: 10, desc: 'Enjoy 10% flat rebate valid across entire heritage collection with zero floor spending.', min: 'No spend floor' },
                    { code: 'COMPLIMENTARY', percent: 15, desc: 'Luxe starter token giving 15% discount for verified phone coordinates.', min: '₹1,500' }
                  ].map((coup) => (
                    <div key={coup.code} className="border border-dashed border-[#ffd700] bg-[#ffd700]/5 hover:bg-white rounded-2xl p-5 space-y-3 relative overflow-hidden group hover:shadow-md transition-all">
                      <div className="absolute top-0 right-0 w-12 h-12 bg-secondary/15 rounded-full filter blur-xl transform translate-x-3 -translate-y-3"></div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-black tracking-widest uppercase font-mono text-secondary">{coup.code}</span>
                          <span className="block text-[18px] font-black text-primary uppercase leading-tight mt-1">{coup.percent}% SAVINGS</span>
                        </div>
                        <button
                          onClick={() => handleCopyCoupon(coup.code)}
                          className="p-1.5 hover:bg-secondary/10 rounded-lg text-secondary hover:text-primary transition-all cursor-pointer"
                        >
                          <Copy size={13} />
                        </button>
                      </div>

                      <p className="text-[11px] text-gray-500 leading-relaxed font-semibold">{coup.desc}</p>
                      
                      <div className="pt-2 border-t border-secondary/10 flex justify-between text-[9px] font-extrabold text-primary uppercase tracking-widest">
                        <span>Min Threshold: {coup.min}</span>
                        <span className="text-[#a18900]">Expires: Dec 2026</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: REVIEWS WRITING FORM */}
            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">My Reviews & Weaver Letters</h3>
                  <p className="text-gray-500 text-xs tracking-wide">Write direct feedback on your order selections to help our micro-artisans keep traditional heritage resilient.</p>
                </div>

                {reviewOrder && (
                  <motion.form 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleReviewSubmit} 
                    className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <img src={reviewOrder.image} alt={reviewOrder.itemName} className="w-10 h-12 rounded bg-white object-cover shadow-sm" />
                      <div className="text-xs">
                        <span className="text-[9px] text-gray-400 uppercase font-mono">{reviewOrder.id}</span>
                        <h4 className="font-serif font-black text-primary uppercase">{reviewOrder.itemName}</h4>
                      </div>
                    </div>

                    <div>
                      <span className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1.5">Your Star Rating</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setReviewRating(s)}
                            className="text-secondary hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Star size={18} fill={s <= reviewRating ? '#9c7c3c' : 'none'} stroke={s <= reviewRating ? '#9c7c3c' : '#ccc'} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1.5">Review Commentary *</label>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={e => setReviewComment(e.target.value)}
                        placeholder="Detail fabric feel, fitting precision, or aesthetic impressions..."
                        className="w-[100%] border border-slate-200 p-3 bg-white rounded-xl text-xs font-semibold outline-none focus:border-secondary transition-all"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button type="submit" className="px-5 py-2 bg-primary text-white rounded-lg text-[10px] font-bold uppercase tracking-widest cursor-pointer">Post Public Review</button>
                      <button type="button" onClick={() => setReviewOrder(null)} className="px-4 py-2 text-gray-500 hover:text-dark text-[10px] font-bold uppercase tracking-widest cursor-pointer">Cancel</button>
                    </div>
                  </motion.form>
                )}

                <div className="space-y-4">
                  {writtenReviews.map((rev) => (
                    <div key={rev.id} className="border border-slate-50 rounded-2xl p-4 md:p-5 space-y-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h4 className="font-serif text-sm font-bold text-primary uppercase">{rev.itemName}</h4>
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{rev.date}</span>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((starIdx) => (
                            <Star key={starIdx} size={11} fill={starIdx <= rev.rating ? '#9c7c3c' : 'none'} stroke={starIdx <= rev.rating ? '#9c7c3c' : '#ccc'} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed font-semibold italic">"{rev.comment}"</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: NOTIFICATIONS INBOX */}
            {activeTab === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                className="bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
              >
                <div className="border-b border-slate-50 pb-5">
                  <h3 className="font-serif text-2xl font-bold text-primary uppercase tracking-wider mb-2">Aria Account Notifications</h3>
                  <p className="text-gray-500 text-xs tracking-wide font-medium">Logs of important updates sent to your phone or mailbox details.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { title: 'Courier Coord Sent', desc: `Your purchase path logs are registered under user: ${user.name} secure token.`, tag: 'Dispatch Log', time: '1 hour ago' },
                    { title: 'Aria Welcome Gift Redirection', desc: 'Complimentary discount code assigned - standard 15% automatic checkout savings enabled.', tag: 'VIP Access', time: '1 day ago' },
                    { title: 'Secure Login Initialized', desc: `Authorized session established from modern client file system matching ${user.email}.`, tag: 'Secured Profile', time: '2 days ago' }
                  ].map((notif, idx) => (
                    <div key={idx} className="flex gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all border border-slate-50">
                      <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0">
                        <Bell size={14} />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <span className="text-xs font-bold text-primary uppercase tracking-wide">{notif.title}</span>
                          <span className="text-[8.5px] font-black uppercase text-gray-400">{notif.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 font-medium leading-relaxed">{notif.desc}</p>
                        <span className="inline-block text-[8px] font-extrabold text-secondary px-2.5 py-0.5 rounded-full uppercase bg-secondary/10 mt-2 tracking-widest">{notif.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* DETAILED INTERACTIVE Courier Tracker overlay modal */}
      {selectedTrackingOrder && (
        <div className="fixed inset-0 z-[250] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 max-w-lg w-full border border-secondary/10 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-widest text-[#9c7c3c]">
                  <Truck size={12} /> Live Logistics Tracker
                </span>
                <h3 className="font-serif text-xl font-bold uppercase text-primary mt-1">{selectedTrackingOrder.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedTrackingOrder(null)}
                className="text-gray-400 hover:text-dark text-xs font-bold tracking-widest uppercase cursor-pointer"
              >
                Close Logs
              </button>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              Logistics matching <span className="text-dark font-extrabold font-serif">{selectedTrackingOrder.itemName}</span> coordinate records:
            </p>

            {/* Simulated Live Courier Tracking Map Placeholder! */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center text-center">
              {/* Complex SVG representation of modern luxury courier mapping path */}
              <svg className="absolute inset-0 w-[100%] h-[100%] select-none opacity-30 pointer-events-none" viewBox="0 0 400 200">
                <path d="M50 150 C 150 50, 250 180, 350 70" fill="none" stroke="#9c7c3c" strokeWidth="3" strokeDasharray="6,4" />
                <circle cx="50" cy="150" r="6" fill="#1e2c34" />
                <circle cx="210" cy="115" r="6" fill="#9c7c3c" className="animate-ping" />
                <circle cx="210" cy="115" r="4.5" fill="#9c7c3c" />
                <circle cx="350" cy="70" r="6" fill="#ccc" />
              </svg>

              <div className="relative z-10 p-4 space-y-1 bg-white/90 backdrop-blur-sm rounded-xl border border-secondary/15 max-w-[280px]">
                <span className="block text-[8.5px] font-black uppercase text-secondary tracking-widest leading-none">Express Courier Transit</span>
                <span className="block text-xs font-extrabold text-primary pt-0.5">Bengaluru Regional Depot</span>
                <span className="block text-[10px] text-gray-500 font-semibold font-mono">Coordinate Ref: 12.9716° N, 77.5946° E</span>
              </div>
            </div>

            {/* Dynamic Step Logs */}
            <div className="space-y-4">
              <span className="block text-[10px] font-extrabold text-primary uppercase tracking-widest">Courier Dispatch Invoices</span>
              <div className="space-y-3 font-mono text-[10.5px] leading-relaxed text-gray-500 pl-3 border-l-2 border-secondary/35">
                {selectedTrackingOrder.courierLogs.map((logLine, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[17px] top-1 w-2.5 h-2.5 rounded-full bg-secondary border border-white"></div>
                    <p className="font-semibold text-gray-600">{logLine}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* interactive Cancel / Return Reason Selection modal popup */}
      {cancelModalOrder && (
        <div className="fixed inset-0 z-[250] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 max-w-md w-full border border-secondary/10 space-y-6 shadow-2xl"
          >
            <div className="flex gap-3 items-center text-[#ff0000] mb-2">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-primary">
                {cancelModalOrder.status === 'Delivered' ? 'Submit Tailored Return' : 'Confirm Cancellation'}
              </h3>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              Please declare fitting coordinates and select the exact reason why <span className="text-dark font-extrabold font-serif">{cancelModalOrder.itemName} ({cancelModalOrder.id})</span> did not match expectations.
            </p>

            <form onSubmit={handleCancelSubmit} className="space-y-4">
              <div>
                <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Select Return/Cancellation Reason *</label>
                <select 
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  className="w-full h-11 border border-slate-200 px-3 bg-white rounded-xl text-xs font-semibold outline-none"
                >
                  <option value="Too loose / fit modifications requested">Too loose / fit modifications requested</option>
                  <option value="Too tight around the shoulders / waist">Too tight around the shoulders / waist</option>
                  <option value="Aesthetic color difference in actual weaving cloth">Aesthetic color difference in actual weaving cloth</option>
                  <option value="Accidental order placement metric errors">Accidental order placement metric errors</option>
                  <option value="Defect or thread-count tear detected on unpacking">Defect or thread-count tear detected on unpacking</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-primary uppercase tracking-widest mb-1">Additional feedback (Optional)</label>
                <textarea 
                  rows={2}
                  placeholder="Tell our design weavers about fit adjustments needed..."
                  className="w-full border border-slate-200 p-3 rounded-xl text-xs font-semibold outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-[#B33A3A] hover:bg-black text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Confirm Request
                </button>
                <button 
                  type="button" 
                  onClick={() => setCancelModalOrder(null)}
                  className="px-4 py-2.5 text-gray-500 hover:text-dark text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* OPTIONAL PROFILE CROP MODAL */}
      {showCropModal && (
        <div className="fixed inset-0 z-[250] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-5 text-center shadow-2xl border border-secondary/15">
            <h3 className="font-serif text-lg font-bold uppercase text-primary tracking-wider">Crop VIP Avatar</h3>
            <p className="text-xs text-gray-500">Drag or scale the focal point of your profile logo.</p>
            
            {/* Aspect container with slider */}
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-2 border-dashed border-secondary/50 relative bg-slate-100 flex items-center justify-center">
              <img 
                src={tempProfilePhoto} 
                className="w-full h-full object-cover origin-center transition-transform" 
                style={{ transform: `scale(${cropScale})` }} 
                alt="Avatar preview"
              />
            </div>

            <div className="space-y-1 px-4">
              <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase font-mono tracking-wider">
                <span>Scale Matrix:</span>
                <span>{cropScale.toFixed(2)}x</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="3" 
                step="0.1" 
                value={cropScale} 
                onChange={(e) => setCropScale(parseFloat(e.target.value))}
                className="w-[100%] h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-secondary"
              />
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handleSaveCroppedPhoto}
                className="flex-1 py-2 bg-primary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest cursor-pointer"
              >
                Apply Crop
              </button>
              <button 
                onClick={() => setShowCropModal(false)}
                className="flex-1 py-2 border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-widest text-gray-500 cursor-pointer"
              >
                Discard
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
