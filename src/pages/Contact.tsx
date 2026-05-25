import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Send, 
  Upload, 
  Paperclip,
  Search,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Truck,
  Check,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';

// Standard Simulated FAQ Accordion Questions
interface FAQ {
  q: string;
  a: string;
}

const FAQ_LIST: FAQ[] = [
  {
    q: "How do I request a return or size exchange?",
    a: "Returns & Exchanges can be initiated securely inside your Account dashboard under 'My Orders'. We allow a 15-day window from receipt verification."
  },
  {
    q: "Do you offer international shipping or customs payment?",
    a: "Yes! Worldwide courier is active via FedEx Express. Shipping fees accrue at checkout and custom duties depend on the destination country coordinate clearances."
  },
  {
    q: "What measures define Aria's Handloom Mark authentic collections?",
    a: "We procure loom lots directly from state weaver guilds in Andhra Pradesh and Rajasthan. Real zari and untampered organic cotton tags attest authenticity."
  },
  {
    q: "Why is the order taking longer than 5 business days?",
    a: "Limited edition handcrafted couture collections might require 3-4 days of final finishing weave at the artisan hub before express logistics dispatch."
  }
];

// Reference orders we can query in logistics widget
const LOGISTICS_DB = [
  {
    orderId: "ORD-982110",
    phone: "9876543210",
    itemName: 'Ivory Embroidered Kurti set',
    status: "Confirmed by Merchant Hub",
    eta: "May 28, 2026",
    carrier: "Delhivery Premium Express",
    logs: [
      "May 24, 2026 14:02 - Premium packaging complete at Bengaluru Central Warehouse",
      "May 24, 2026 15:30 - Dispatched coordinate files to local delivery partners"
    ]
  },
  {
    orderId: "ORD-871142",
    phone: "9876543210",
    itemName: 'Midnight Plum Anarkali gown',
    status: "Shipped & In Transit",
    eta: "May 26, 2026",
    carrier: "FEDEX Priority Domestic",
    logs: [
      "May 22, 2026 09:12 - Transit initialized from Mumbai Airport Cargo Terminal",
      "May 23, 2026 11:45 - Arrived at regional dispatch depot, Bangalore East"
    ]
  },
  {
    orderId: "ORD-651089",
    phone: "9876543210",
    itemName: 'Champagne Zari Saree outfit',
    status: "Delivered Successfully",
    eta: "Delivered May 20, 2026",
    carrier: "Express Blue Dart",
    logs: [
      "May 10, 2026 16:20 - Handed safely to patron (OTP verification complete)",
      "May 10, 2026 10:15 - Out for final express delivery with Courier Marshall"
    ]
  }
];

export default function Contact() {
  const { addToast } = useCart();
  
  // Interactive Support Form States
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCategory, setFormCategory] = useState('Product Query');
  const [formMessage, setFormMessage] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [formSubmitState, setFormSubmitState] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Track My Order Widget States
  const [trackId, setTrackId] = useState('');
  const [trackPhone, setTrackPhone] = useState('');
  const [trackedOrderResult, setTrackedOrderResult] = useState<any | null>(null);
  const [trackExecuted, setTrackExecuted] = useState(false);

  // Accordion FAQ states
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Floating Support State
  const [showWhatsAppBubble, setShowWhatsAppBubble] = useState(true);

  // Submit Contact Form
  const handleSubmitContactForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) {
      addToast("Please enter all required contact coordinates.");
      return;
    }

    setFormSubmitState('submitting');
    
    // Simulate API Proxy request wait
    setTimeout(() => {
      setFormSubmitState('success');
      addToast("Support ticket dispatched. Our customer concierge will dial/email you in 4 hours.");
    }, 1800);
  };

  // Track Log coordinates
  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId) {
      addToast("Please enter a valid ORD key to query track logs.");
      return;
    }

    // Lookup
    const match = LOGISTICS_DB.find(o => 
      o.orderId.toLowerCase() === trackId.trim().toLowerCase() && 
      (!trackPhone || o.phone === trackPhone.trim())
    );

    setTrackExecuted(true);
    if (match) {
      setTrackedOrderResult(match);
      addToast("Order logistics logs synced successfully.");
    } else {
      setTrackedOrderResult(null);
      addToast("No order files match the criteria. Try ORD-982110.");
    }
  };

  // Handle support avatar attachment
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile(file);
      addToast(`Attached visual: ${file.name}`);
    }
  };

  // Toggle FAQ
  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const handleFreshForm = () => {
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormMessage('');
    setAttachedFile(null);
    setFormSubmitState('idle');
  };

  return (
    <div className="absolute top-16 left-0 right-0 min-h-screen bg-surface py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page title header */}
        <div className="text-center space-y-3 pb-6 border-b border-gray-100">
          <span className="text-accent uppercase tracking-widest text-[11px] font-black inline-block">Support Directory</span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary uppercase">Contact Aria Support</h1>
          <p className="text-gray-500 text-xs sm:text-sm max-w-xl mx-auto font-medium">Have queries regarding a weave style, size adjustments, or returns? We are at your disposal.</p>
        </div>

        {/* 2 COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: LEFT — CONTACT DETAILS & EMBED (SPAN 5) */}
          <div className="lg:col-span-5 space-y-8 bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm">
            <div>
              <h3 className="font-serif text-xl font-bold uppercase text-primary tracking-wide mb-3">Reach Our Offices</h3>
              <p className="text-[11px] text-gray-400 font-semibold leading-relaxed">Reach out directly via secure physical files or online chats.</p>
            </div>

            <div className="space-y-6">
              
              {/* Point 1: Address */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-secondary border border-slate-100/50 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-widest uppercase text-gray-450">Creative Hub Headquarters</span>
                  <p className="text-xs sm:text-sm text-dark font-serif mt-1">Apt 402, Golden Heights Roof, MG Road, Bengaluru, Karnataka 560001</p>
                </div>
              </div>

              {/* Point 2: Email */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-secondary border border-slate-100/50 shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-widest uppercase text-gray-450">Customer Concierge Mail</span>
                  <a href="mailto:hello@ariafashion.in" className="block text-xs sm:text-sm text-dark font-sans font-bold hover:underline mt-1">hello@ariafashion.in</a>
                </div>
              </div>

              {/* Point 3: Phone */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-secondary border border-slate-100/50 shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-widest uppercase text-gray-450">Voicemail & WhatsApp Direct</span>
                  <a href="https://wa.me/919900223344" target="_blank" rel="noreferrer" className="block text-xs sm:text-sm text-emerald-600 font-sans font-bold hover:underline mt-1">+91 99002 23344 (Active Support)</a>
                </div>
              </div>

              {/* Point 4: Service hours */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-secondary border border-slate-100/50 shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-widest uppercase text-gray-450">Operational Clock</span>
                  <p className="text-xs text-dark mt-1 font-semibold">Mon - Sat: 10:00 AM to 07:00 PM IST</p>
                </div>
              </div>

            </div>

            {/* Google Maps Anchor Embed with Unsplash fallback or real iframe */}
            <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-video shadow-inner bg-slate-50">
              <iframe 
                title="Aria Studio Logistics Map coordinate Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.924294576352!2d77.5921!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670cdc3b69b%3A0xe5a3c907fe2b94c!2sMG%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1716503948011!5m2!1sen!2sin" 
                className="w-full h-full border-0 grayscale brightness-[0.98] contrast-[1.01]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Social Links directory */}
            <div className="pt-6 border-t border-slate-100">
              <span className="block text-[10px] font-extrabold tracking-widest uppercase text-gray-400 mb-3 text-center">Digital Vault Networks</span>
              <div className="flex justify-center gap-4">
                <a href="#" className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-primary hover:text-white flex items-center justify-center text-gray-500 border border-slate-100/50 transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="#" className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-primary hover:text-white flex items-center justify-center text-gray-500 border border-slate-100/50 transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="#" className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-primary hover:text-white flex items-center justify-center text-gray-500 border border-slate-100/50 transition-colors">
                  <Twitter size={16} />
                </a>
                <a href="#" className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-primary hover:text-white flex items-center justify-center text-gray-500 border border-slate-100/50 transition-colors">
                  <Youtube size={16} />
                </a>
              </div>
            </div>

          </div>

          {/* COLUMN 2: RIGHT — CONTACT FORM (SPAN 7) */}
          <div className="lg:col-span-12 xl:col-span-7 bg-white border border-secondary/15 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            
            <AnimatePresence mode="wait">
              {formSubmitState !== 'success' ? (
                <motion.form 
                  key="support-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmitContactForm} 
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-serif text-xl font-bold uppercase text-primary">Inquiry Mailer</h3>
                    <p className="text-[11px] text-gray-400 font-semibold leading-relaxed">Fill out corresponding file metrics below to route tickets.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Input: Name */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Your Full Name *</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Priya Sharma"
                        value={formName}
                        onChange={e => setFormName(e.target.value)}
                        className="w-[100%] h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/35 outline-none transition-colors"
                      />
                    </div>

                    {/* Input: Email */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Direct Email Address *</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="user@example.com"
                        value={formEmail}
                        onChange={e => setFormEmail(e.target.value)}
                        className="w-[100%] h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/35 outline-none transition-colors"
                      />
                    </div>

                    {/* Input: Phone Optional */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Phone Contact (Optional)</label>
                      <input 
                        type="tel" 
                        placeholder="+91-XXXXX-XXXXX"
                        value={formPhone}
                        onChange={e => setFormPhone(e.target.value)}
                        className="w-[100%] h-11 border border-slate-200 px-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 focus:ring-secondary/35 outline-none"
                      />
                    </div>

                    {/* Dropdown: Category */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Support Category *</label>
                      <select 
                        required
                        value={formCategory}
                        onChange={e => setFormCategory(e.target.value)}
                        className="w-[100%] h-11 border border-slate-200 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-primary focus:border-secondary focus:ring-1 outline-none bg-white transition-colors"
                      >
                        <option value="Order Issue">Order Logistics Issue</option>
                        <option value="Return">Bespoke Fitting Return</option>
                        <option value="Product Query">Weave Heritage Query</option>
                        <option value="Partnership">Artisan / Brand Partnership</option>
                        <option value="Other">Other Miscellaneous</option>
                      </select>
                    </div>

                  </div>

                  {/* Input: Message Textarea */}
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Detailed Message *</label>
                    <textarea 
                      required
                      rows={5}
                      placeholder="Please record your detailed concern here, such as fit issues or delivery logs details..."
                      value={formMessage}
                      onChange={e => setFormMessage(e.target.value)}
                      className="w-[100%] border border-slate-200 p-4 rounded-xl text-xs font-semibold focus:border-secondary focus:ring-1 outline-none transition-colors leading-relaxed"
                    ></textarea>
                  </div>

                  {/* Attachment slot */}
                  <div className="border border-dashed border-slate-200 p-4 rounded-2xl bg-slate-50 relative flex flex-col items-center justify-center text-center gap-1">
                    <input 
                      type="file" 
                      id="orderScreenshot"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="orderScreenshot" className="cursor-pointer flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 border border-slate-200 mb-2">
                        <Upload size={14} />
                      </div>
                      <span className="text-[10px] font-bold uppercase text-primary tracking-widest">Screenshot File Attachment</span>
                      <span className="text-[9px] text-gray-400 font-semibold mt-0.5">Attach receipt / product tear image (.jpg,.png)</span>
                    </label>

                    {attachedFile && (
                      <div className="mt-3 bg-white border border-slate-100 rounded-xl px-3.5 py-1.5 text-[10px] text-[#9c7c3c] font-bold uppercase tracking-wide flex items-center gap-2">
                        <Paperclip size={12} /> {attachedFile.name} ({(attachedFile.size / 1024).toFixed(1)} KB)
                      </div>
                    )}
                  </div>

                  {/* CTAs Submit with Loading */}
                  <div>
                    <button 
                      type="submit"
                      disabled={formSubmitState === 'submitting'}
                      className="w-full h-11 bg-primary hover:bg-[#2c0b1e] text-white disabled:bg-gray-200 disabled:text-gray-400 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                    >
                      {formSubmitState === 'submitting' ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Send size={13} /> Dispatch Inquiry Coordinates
                        </>
                      )}
                    </button>
                  </div>

                </motion.form>
              ) : (
                <motion.div 
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-600 mx-auto">
                    <Check size={20} />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-primary">Inquiry Logs Stored Safely</h4>
                  <p className="text-xs text-gray-400 font-medium max-w-sm mx-auto">Thank you {formName}. Ticket regarding category *{formCategory}* was cataloged. A concierge is review-finishing details now.</p>
                  
                  <button 
                    onClick={handleFreshForm}
                    className="mt-4 px-6 py-2.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-xl"
                  >
                    Submit Another Ticket
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* BOTTOM QUICK HELP: TRACK LOGISTICS + FAQS ACCORDION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-gray-100">
          
          {/* LEFT WIDGET: TRACK LOGISTICS WIDGET (SPAN 5) */}
          <div className="md:col-span-5 bg-white border border-secondary/15 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-600">
                <Truck size={16} />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-primary uppercase">Track My Order</h4>
                <p className="text-[10px] text-gray-450 font-semibold">Instant carrier database log query.</p>
              </div>
            </div>

            <form onSubmit={handleTrackSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Order ID Key *</label>
                <div className="relative">
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. ORD-982110"
                    value={trackId}
                    onChange={e => setTrackId(e.target.value)}
                    className="w-full h-10 border border-slate-200 px-3.5 pr-8 rounded-xl text-xs font-mono font-semibold outline-none"
                  />
                  <Search size={14} className="absolute right-3.5 top-3.5 text-gray-300" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Registered Phone (Optional)</label>
                <input 
                  type="tel" 
                  placeholder="e.g. 9876543210"
                  value={trackPhone}
                  onChange={e => setTrackPhone(e.target.value)}
                  className="w-full h-10 border border-slate-200 px-3.5 rounded-xl text-xs font-semibold outline-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full h-10 bg-[#ffd700] hover:bg-primary text-primary hover:text-white transition-all rounded-xl text-[10px] font-bold uppercase tracking-widest cursor-pointer"
              >
                Track Live Logs
              </button>
            </form>

            {/* Displaying track findings */}
            {trackExecuted && (
              <div className="mt-4 pt-4 border-t border-slate-50">
                {trackedOrderResult ? (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-emerald-500/5 p-2 rounded-xl border border-emerald-500/10">
                      <div>
                        <span className="block text-[8.5px] text-gray-400 uppercase tracking-widest font-bold">Courier Status</span>
                        <span className="block text-[10px] font-extrabold text-[#9c7c3c] uppercase mt-0.5">{trackedOrderResult.status}</span>
                      </div>
                      <span className="text-[9px] font-extrabold bg-emerald-600 text-white px-2 py-0.5 rounded-full uppercase scale-90">Active</span>
                    </div>

                    <div className="text-[10px] text-gray-500 space-y-1 font-semibold">
                      <span className="block text-dark uppercase tracking-wide">Carrier Service: {trackedOrderResult.carrier}</span>
                      <span className="block text-accent uppercase tracking-wide">Expected Arrival: {trackedOrderResult.eta}</span>
                    </div>

                    <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[8.5px] font-extrabold text-gray-400 uppercase tracking-widest">Latest Checkpoint Logs:</span>
                      <ul className="space-y-1.5">
                        {trackedOrderResult.logs.map((log: string, i: number) => (
                          <li key={i} className="text-[9.5px] text-gray-500 italic leading-snug list-disc pl-1 font-mono">{log}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#B33A3A]/5 p-3 rounded-xl border border-[#B33A3A]/10 flex gap-2.5 items-start">
                    <AlertCircle size={15} className="text-[#B33A3A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-black text-[#B33A3A] uppercase tracking-wide">Track logs not found</span>
                      <p className="text-[9px] text-gray-400 leading-relaxed font-semibold mt-0.5">Please test with ID ORD-982110 to preview real timeline integration files.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* RIGHT FAQS: ACCORDION ACCIDENTAL EXPANSIONS (SPAN 7) */}
          <div className="md:col-span-7 bg-white border border-secondary/15 rounded-3xl p-6 shadow-sm space-y-4">
            <div>
              <h4 className="font-serif text-base font-bold text-primary uppercase">Quick Reference Questions</h4>
              <p className="text-[10px] text-gray-405 font-semibold leading-normal">Essential help queries cataloged.</p>
            </div>

            <div className="space-y-3.5">
              {FAQ_LIST.map((faq, i) => {
                const isOpen = openFaqIdx === i;
                return (
                  <div key={i} className="border-b border-slate-50 pb-3">
                    <button
                      onClick={() => toggleFaq(i)}
                      className="w-full flex justify-between items-center text-left py-1 text-xs font-bold text-primary uppercase select-none cursor-pointer tracking-wide"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp size={14} className="text-secondary" /> : <ChevronDown size={14} className="text-gray-400" />}
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="text-[11px] sm:text-xs text-gray-500 leading-relaxed font-semibold mt-2 pl-1 select-text"
                        >
                          {faq.a}
                         </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* FLOATING WHATSAPP CHAT CHAT BUBBLE WIDGET WITH ENTRANCE ANIMATION */}
      <AnimatePresence>
        {showWhatsAppBubble && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0 }}
            transition={{ delay: 1 }}
            className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 border border-emerald-400/20 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center group"
          >
            <a 
              href="https://wa.me/919900223344" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2"
              aria-label="Direct Chat via WhatsApp support line"
            >
              <MessageCircle size={22} className="animate-pulse" />
              <span className="w-0 overflow-hidden group-hover:w-28 text-[11px] font-black uppercase tracking-widest text-white transition-all whitespace-nowrap leading-none">
                WHATSAPP CHAT
              </span>
            </a>
            
            {/* Tiny close trigger */}
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowWhatsAppBubble(false);
              }}
              className="absolute -top-1.5 -right-1.5 bg-black text-white text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white"
              aria-label="Close floating bubble"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
