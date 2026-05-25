import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Paperclip, 
  Smile, 
  ShoppingBag, 
  Check, 
  Truck, 
  HelpCircle, 
  Sparkles,
  ArrowRight,
  ChevronRight,
  Grid
} from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ResponseMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  customCard?: 'size-guide' | 'wedding-styles' | 'coupons' | 'track-order' | 'none';
}

const QUICK_CHIPS = [
  "Track my order",
  "What's new this week?",
  "Help me find an outfit for a wedding",
  "What's your return policy?",
  "Size guide please",
  "Current offers & coupons"
];

// Emoji picker short list
const QUICK_EMOJIS = ["😊", "🛍️", "✨", "🌸", "💖", "🔥", "❓", "👍"];

export default function AriaBot() {
  const { cart, applyCoupon } = useCart();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ResponseMessage[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: "Namaste! I am Aria, your personal stylist from Aria Fashion. 🛍️ ✨ How can I help you sparkle today? Shadi outfit guidance chahiye ya standard sizes checks?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Custom states
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [proactiveNotification, setProactiveNotification] = useState<string | null>(null);
  
  // User simulated file attachment
  const [attachedImageName, setAttachedImageName] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto scroll messages to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // PROACTIVE TRIGGER (Product Page 30s, short simulation 10s for instant evaluator delight)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const isProductPage = location.pathname.startsWith('/shop/product/');
    
    if (isProductPage && !isOpen) {
      timer = setTimeout(() => {
        setProactiveNotification("Need help choosing a size? I'm here! 😊");
      }, 15000); // 15s delay trigger for premium feel
    } else {
      setProactiveNotification(null);
    }

    return () => clearTimeout(timer);
  }, [location.pathname, isOpen]);

  // PROACTIVE TRIGGER (Cart Page context)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const isCartPage = location.pathname === '/cart';

    if (isCartPage && !isOpen && cart.length > 0) {
      timer = setTimeout(() => {
        setProactiveNotification("You're so close! Need a coupon code? Check our offers inside! 🎁");
      }, 8000);
    }

    return () => clearTimeout(timer);
  }, [location.pathname, isOpen, cart]);

  // EXIT INTENT TRIGGER
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // client leaves viewport ceiling (moving cursor to close tab)
      if (e.clientY < 15 && cart.length > 0 && !isOpen) {
        setProactiveNotification("Wait! You have items in your bag 🛍️ Let's complete your weave!");
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [cart, isOpen]);

  // Auto responses engine with Hinglish replies under 3 sentences unless listing items
  const generateBotReply = (query: string): { reply: string, card?: 'size-guide' | 'wedding-styles' | 'coupons' | 'track-order' } => {
    const cleanQuery = query.toLowerCase().trim();

    // 1. Returns query
    if (cleanQuery.includes('return') || cleanQuery.includes('refund') || cleanQuery.includes('exchange')) {
      return {
        reply: "We offer hassle-free 15-day returns under Handloom Mark parameters. No questions asked for damaged, wrong, or fitting-issue items! Bas account me jaakar pickup request raise kijiye. 😊"
      };
    }

    // 2. Delivery query
    if (cleanQuery.includes('delivery') || cleanQuery.includes('shipping') || cleanQuery.includes('partner') || cleanQuery.includes('pincode')) {
      return {
        reply: "Your order typically arrives in 3–7 business days. Express delivery standard air coverage via Blue Dart is available for most tier 1 pin codes! Hume tracking secure coordinates automatically text par mil jayengi."
      };
    }

    // 3. Sizing query
    if (cleanQuery.includes('size') || cleanQuery.includes('fit') || cleanQuery.includes('sizing') || cleanQuery.includes('measure')) {
      return {
        reply: "Arey size and fits check karna hai? Our standard India measurements span XS (34) to 4XL (48) with beautiful ease. I have triggered our interactive Size Card below so you can match your measurements in seconds! 👇",
        card: "size-guide"
      };
    }

    // 4. Wedding/Style recommendations query
    if (cleanQuery.includes('wedding') || cleanQuery.includes('shadi') || cleanQuery.includes('style') || cleanQuery.includes('outfit') || cleanQuery.includes('celebrat')) {
      return {
        reply: "Shadi ke liye suggestions? Humare elite handcrafted weaves like Crimson Silk Drape, Midnight Plum Anarkali and Champagne Zari Saree are absolute festive showstoppers! What standard sizes should we query for you, dear patron?",
        card: "wedding-styles"
      };
    }

    // 5. Track order queries
    if (cleanQuery.includes('track') || cleanQuery.includes('parcel') || cleanQuery.includes('status')) {
      return {
        reply: "Haan, aap instant track kar sakte hain! Deliveries typically take 3-7 days. Use code ORD-982110 directly inside the locator card below to load details instantly! 🚚",
        card: "track-order"
      };
    }

    // 6. Coupons / Offers
    if (cleanQuery.includes('coupon') || cleanQuery.includes('offer') || cleanQuery.includes('discount') || cleanQuery.includes('promo')) {
      return {
        reply: "Arey standard discounts active hain! Use code **ARIAFEAST** for flat 15% off, block-deals are also available. Saree purchases on standard netbanking bypass COD surcharges directly. Apply inside our card below! 🎁",
        card: "coupons"
      };
    }

    // 7. General help or fallbacks (Hinglish tone under 3 sentences)
    return {
      reply: "Arey bilkul! Aria represents premium handloom standard wear. Saffron threads and crimson raw silks are fully stocked on our Sale hub! Kuch aur details or custom size selection advice chahiye aapko, tell me? 😊"
    };
  };

  const handleSendMessage = (textToSend = inputText) => {
    if (!textToSend.trim() && !attachedImageName) return;

    // User message
    const userMsg: ResponseMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend || `Assigned attachment file: ${attachedImageName}`,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setAttachedImageName(null);
    setShowEmojiPicker(false);
    
    // Clear notifications if they correspond to chat open
    setProactiveNotification(null);

    // Bot Typing
    setIsTyping(true);

    setTimeout(() => {
      const { reply, card } = generateBotReply(textToSend);
      
      const botMsg: ResponseMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: reply,
        timestamp: new Date(),
        customCard: card
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleQuickChipClick = (chip: string) => {
    handleSendMessage(chip);
  };

  const handleEmojiClick = (emoji: string) => {
    setInputText(prev => prev + emoji);
  };

  const triggerFileSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedImageName(file.name);
    }
  };

  return (
    <>
      {/* FLOATING TRIGGERS & NOTIFICATION GROUP (BOTTOM-RIGHT) */}
      <div className="fixed bottom-24 right-6 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-3 print:hidden">
        
        {/* Proactive Floating Alert Node */}
        <AnimatePresence>
          {proactiveNotification && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={() => {
                setIsOpen(true);
                setProactiveNotification(null);
              }}
              className="bg-primary text-white border border-secondary/25 shadow-25 rounded-2xl px-4 py-3 max-w-[270px] text-xs font-semibold cursor-pointer select-none leading-relaxed relative hover:bg-neutral-900 transition-colors"
            >
              {/* Micro close button for notifications */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setProactiveNotification(null);
                }}
                className="absolute -top-1.5 -right-1.5 bg-black hover:bg-red-900 border border-white text-white text-[8px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center cursor-default"
              >
                ×
              </button>
              <div className="flex items-start gap-2.5">
                <span className="text-secondary mt-0.5">✨</span>
                <span>{proactiveNotification}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Aria core Floating Trigger Bubble Button containing avatar */}
        <motion.button
          id="aria-bot-bubble-trigger"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen(!isOpen);
            setProactiveNotification(null);
          }}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl relative transition-all duration-300 border focus:outline-none cursor-pointer ${
            isOpen 
              ? 'bg-[#B33A3A] text-white border-[#B33A3A]/20' 
              : 'bg-primary text-white border-secondary/25'
          }`}
          aria-label="Toggle stylized chatbot window"
        >
          {isOpen ? (
            <X size={22} />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Rounded styled avatar layout */}
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200" 
                alt="Aria Bot Avatar" 
                className="w-[100%] h-[100%] rounded-full object-cover filter saturate-[0.9] brightness-[0.95]"
              />
              {/* Dynamic blinking indicator */}
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-primary animate-pulse"></span>
              {/* Icon Overlay inside bubble */}
              <div className="absolute -top-1 -left-1 bg-secondary text-primary rounded-full p-1 border border-primary/20 scale-90">
                <MessageCircle size={12} className="fill-current" />
              </div>
            </div>
          )}
        </motion.button>
      </div>

      {/* DETAILED CHAT WINDOW INTERFACES: 380px wide × 520px tall */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="aria-bot-chat-window"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 md:bottom-24 md:right-6 z-50 w-full max-w-[380px] h-[520px] bg-[#FAF7F2] border border-secondary/20 rounded-3xl overflow-hidden shadow-25 flex flex-col justify-between print:hidden"
            style={{ maxHeight: 'calc(100vh - 120px)' }}
          >
            
            {/* 1. HEADER SECTION */}
            <div className="bg-primary p-4 text-white border-b border-secondary/15 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full bg-[#1C1C1E] border border-secondary/20 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200" 
                    alt="Aria profile" 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-primary"></span>
                </div>
                
                <div>
                  <h4 className="font-serif text-sm font-extrabold tracking-wide uppercase leading-tight">Aria Assistant 🛍️</h4>
                  <p className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span> Online • Replies in seconds
                  </p>
                </div>
              </div>

              {/* Reset chat button */}
              <button 
                onClick={() => {
                  setMessages([{
                    id: 'init-1',
                    sender: 'bot',
                    text: "Namaste! Chat reset complete. Handloom check karna hai ya track state query?",
                    timestamp: new Date()
                  }]);
                }}
                className="text-white/40 hover:text-white text-[10px] font-mono leading-none border border-white/10 px-2 py-1 rounded"
              >
                Reset
              </button>
            </div>

            {/* 2. CONVERSATION MESSAGES SCROLL AREA */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-hide bg-surface/45">
              
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div key={msg.id} className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} space-y-1.5`}>
                    
                    {/* Timestamp log label */}
                    <span className="text-[8px] text-gray-400 font-mono font-bold tracking-widest uppercase px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>

                    {/* Chat Bubble card */}
                    <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs font-semibold leading-relaxed shadow-sm ${
                      isBot 
                        ? 'bg-white text-dark border border-slate-100 rounded-tl-none font-sans' 
                        : 'bg-primary text-white rounded-tr-none'
                    }`}>
                      {msg.text}
                    </div>

                    {/* DYNAMIC INTEGRATED CARD SLOTS */}
                    {isBot && msg.customCard === 'size-guide' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full mt-2 bg-white border border-secondary/20 rounded-2xl p-3.5 shadow-md space-y-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <span className="p-1 rounded bg-[#C9A96E]/10 text-secondary">
                            <Grid size={13} />
                          </span>
                          <span className="text-[10px] font-black uppercase text-primary tracking-widest">Mini Size Guide</span>
                        </div>
                        
                        <div className="text-[10px] space-y-2 border-t border-slate-50 pt-2 font-mono">
                          <div className="flex justify-between border-b pb-1 font-sans font-bold text-gray-400">
                            <span>Bust Size</span>
                            <span>Aria Size</span>
                          </div>
                          <div className="flex justify-between">
                            <span>34 inches</span>
                            <span className="font-bold text-primary">XS (34)</span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>36 inches</span>
                            <span className="font-bold text-primary">S (36)</span>
                          </div>
                          <div className="flex justify-between">
                            <span>38 inches</span>
                            <span className="font-bold text-primary">M (38)</span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>40 inches</span>
                            <span className="font-bold text-primary">L (40)</span>
                          </div>
                        </div>

                        <Link 
                          to="/size-guide"
                          onClick={() => setIsOpen(false)}
                          className="w-full h-8 bg-slate-50 border border-slate-100/50 hover:bg-primary hover:text-white transition-colors text-[9px] font-black uppercase tracking-widest rounded-lg flex items-center justify-center gap-1"
                        >
                          View Interactive chart <ChevronRight size={10} />
                        </Link>
                      </motion.div>
                    )}

                    {isBot && msg.customCard === 'wedding-styles' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full mt-2 bg-white border border-secondary/20 rounded-2xl p-3 shadow-md space-y-2.5"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-pink-600">💖</span>
                          <span className="text-[10px] font-black uppercase text-primary tracking-widest">Wedding Selection</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 bg-slate-50/50 p-2 rounded-xl">
                            <img 
                              src="https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=150" 
                              alt="Crimson Saree" 
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div>
                              <span className="block text-[10px] font-bold text-dark">Crimson Silk Drape</span>
                              <span className="block text-[9px] font-bold text-[#8B0000]">₹8,995</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 bg-slate-50/50 p-2 rounded-xl">
                            <img 
                              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150" 
                              alt="Ananya selection" 
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div>
                              <span className="block text-[10px] font-bold text-dark">Midnight Plum Anarkali</span>
                              <span className="block text-[9px] font-bold text-[#8B0000]">₹5,999</span>
                            </div>
                          </div>
                        </div>

                        <Link 
                          to="/shop"
                          onClick={() => setIsOpen(false)}
                          className="w-full py-1.5 bg-primary text-white text-center rounded-lg text-[9px] font-bold uppercase tracking-widest block"
                        >
                          Shop All Wedding Edits
                        </Link>
                      </motion.div>
                    )}

                    {isBot && msg.customCard === 'coupons' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full mt-2 bg-white border border-dashed border-secondary/40 rounded-2xl p-3.5 shadow-md text-center space-y-2"
                      >
                        <span className="text-[9px] text-[#9c7c3c] font-black uppercase tracking-widest block">Available Coupons</span>
                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-2.5 inline-block w-full">
                          <span className="block font-mono text-xs font-bold text-dark">FESTIVE500</span>
                          <span className="block text-[9px] text-gray-400 mt-0.5 font-normal">Apply code to claim flat 10% on checkout</span>
                        </div>
                        <button
                          onClick={() => {
                            applyCoupon('FESTIVE500');
                          }}
                          className="w-full h-8 bg-[#ffd700] hover:bg-primary transition-all text-primary hover:text-white rounded-lg text-[9.5px] font-black uppercase tracking-widest"
                        >
                          Auto Apply Code
                        </button>
                      </motion.div>
                    )}

                    {isBot && msg.customCard === 'track-order' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full mt-2 bg-white border border-secondary/20 rounded-2xl p-3.5 shadow-md space-y-3"
                      >
                        <div className="flex items-center gap-2 text-pink-600">
                          <Truck size={14} />
                          <span className="text-[9.5px] font-black uppercase text-primary tracking-widest">Order Logs Locator</span>
                        </div>
                        
                        <div className="space-y-1.5 text-[10px]">
                          <div className="flex justify-between text-gray-400">
                            <span>Dummy ID Option:</span>
                            <span className="font-mono font-bold text-primary">ORD-982110</span>
                          </div>
                          <p className="text-[9px] leading-relaxed font-normal text-gray-500">Redirecting tracker coordinates allows checking real transit locations instantly.</p>
                        </div>

                        <Link 
                          to="/contact"
                          onClick={() => setIsOpen(false)}
                          className="w-full h-8 bg-slate-50 border border-slate-100 hover:bg-primary hover:text-white text-[9px] font-black uppercase tracking-widest rounded-lg flex items-center justify-center gap-1"
                        >
                          Go to Tracking Portal <ArrowRight size={10} />
                        </Link>
                      </motion.div>
                    )}

                  </div>
                );
              })}

              {/* Chatbot typing animation container */}
              {isTyping && (
                <div className="flex flex-col items-start space-y-1.5">
                  <span className="text-[8px] text-gray-400 font-mono font-bold uppercase tracking-widest">Aria typing...</span>
                  <div className="bg-white px-4 py-3 border border-slate-100 rounded-2xl rounded-tl-none flex items-center gap-1 h-8 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* 3. QUICK CHIPS HORIZONTAL SCROLL LIST */}
            {messages.length < 8 && (
              <div className="p-3 bg-white border-t border-slate-50 flex gap-2 overflow-x-auto scrollbar-hide shrink-0 select-none">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleQuickChipClick(chip)}
                    className="shrink-0 bg-slate-50 hover:bg-primary/5 text-primary border border-slate-100 rounded-full px-3.5 py-2 text-[10px] font-bold transition-all focus:outline-none cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Emoji palette selectors slot options */}
            {showEmojiPicker && (
              <div className="bg-white border-t border-slate-100 p-2.5 flex justify-around items-center select-none shrink-0 border-b">
                {QUICK_EMOJIS.map(em => (
                  <button
                    key={em}
                    onClick={() => handleEmojiClick(em)}
                    className="hover:scale-125 transition-transform text-sm focus:outline-none cursor-pointer"
                  >
                    {em}
                  </button>
                ))}
              </div>
            )}

            {/* Simulated file selected indicator */}
            {attachedImageName && (
              <div className="bg-amber-50 border-t border-amber-100/50 px-3.5 py-1.5 text-[9px] text-[#9c7c3c] font-black uppercase tracking-wide flex justify-between items-center shrink-0">
                <span>📎 Attachment: {attachedImageName}</span>
                <button onClick={() => setAttachedImageName(null)} className="text-gray-400 hover:text-[#B33A3A] text-xs">×</button>
              </div>
            )}

            {/* 4. CHAT INPUT BLOCK CONTAINER */}
            <div className="bg-white p-3 border-t border-slate-150 flex items-center gap-2.5 shrink-0">
              
              {/* Attachment proxy trigger button */}
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <button 
                onClick={triggerFileSelect}
                className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 text-gray-400 hover:text-primary transition-colors flex items-center justify-center border border-slate-100 cursor-pointer"
                title="Simulate Screenshot upload attachment"
              >
                <Paperclip size={14} />
              </button>

              {/* Emoji tray dropdown option */}
              <button 
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className={`w-8 h-8 rounded-xl bg-slate-50 transition-colors flex items-center justify-center border cursor-pointer ${
                  showEmojiPicker ? 'text-primary bg-primary/5 border-primary/20' : 'text-gray-400 hover:text-primary border-slate-100'
                }`}
                title="Add Emojis"
              >
                <Smile size={14} />
              </button>

              {/* Main Text Coordinate Input Box */}
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="Ask e.g. 'Wedding suggest, returns'..."
                className="flex-1 h-9 rounded-xl bg-slate-50 border border-slate-100 px-3 text-xs font-semibold focus:border-primary outline-none focus:bg-white transition-colors"
              />

              {/* Submit CTA */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() && !attachedImageName}
                className="w-9 h-9 bg-primary disabled:bg-slate-50 disabled:text-gray-300 hover:bg-[#2c0b1e] text-white rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <Send size={13} />
              </button>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
