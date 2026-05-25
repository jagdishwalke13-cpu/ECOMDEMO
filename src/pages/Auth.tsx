import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  Check, 
  Smartphone, 
  Mail, 
  Lock, 
  User as UserIcon, 
  Gift, 
  Calendar,
  MessageSquare,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

type AuthMode = 'login' | 'signup' | 'forgot-email' | 'forgot-otp' | 'signup-otp' | 'new-password';

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState<AuthMode>('login');
  
  const { 
    login, 
    signup, 
    verifyOTP, 
    resendOTP, 
    requestPasswordReset, 
    resetPassword,
    activeOtpCode,
    user,
    setUser
  } = useAuth();
  
  const { addToast } = useCart();

  // Form states
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Signup states
  const [name, setName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [gender, setGender] = useState<string>('');
  const [birthday, setBirthday] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  // OTP Verification states
  const [otpValues, setOtpValues] = useState<string[]>(['', '', '', '', '', '']);
  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];
  
  // Timer for Resend
  const [timer, setTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);

  // Redirection handling if user is logged in
  useEffect(() => {
    if (user) {
      // Redirect back or to account
      const from = (location.state as any)?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [user, navigate, location]);

  // Handle countdown timer
  useEffect(() => {
    let interval: any;
    if ((mode === 'forgot-otp' || mode === 'signup-otp') && timer > 0) {
      setCanResend(false);
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer, mode]);

  // Alert/Prompt user with code for verification purposes
  useEffect(() => {
    if ((mode === 'forgot-otp' || mode === 'signup-otp') && activeOtpCode) {
      addToast(
        `[ARIA SECURITY] OTP sent! Your verification code is ${activeOtpCode}.`,
        "Copy Code",
        () => {
          navigator.clipboard.writeText(activeOtpCode);
          addToast("OTP Copied to Clipboard!");
        }
      );
    }
  }, [activeOtpCode, mode]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone.trim() || !password) {
      addToast("Please enter both email/phone and password.");
      return;
    }

    const res = login(emailOrPhone, password);
    if (res.success) {
      addToast(res.message);
      navigate('/');
    } else {
      addToast(res.message);
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !signupEmail.trim() || !signupPhone.trim() || !signupPassword) {
      addToast("Please fill out all required fields.");
      return;
    }

    if (signupPassword !== confirmPassword) {
      addToast("Passwords do not match. Please verify.");
      return;
    }

    if (signupPassword.length < 6) {
      addToast("Password must be at least 6 characters long.");
      return;
    }

    const res = signup({
      name,
      email: signupEmail,
      phone: signupPhone,
      password: signupPassword,
      gender,
      birthday,
      whatsappOptIn
    });

    if (res.success) {
      setTimer(45);
      setOtpValues(['', '', '', '', '', '']);
      setMode('signup-otp');
    } else {
      addToast(res.message);
    }
  };

  const handleOtpChange = (index: number, val: string) => {
    // Only allow digits
    const cleanVal = val.replace(/[^0-9]/g, '');
    if (!cleanVal) {
      const updated = [...otpValues];
      updated[index] = '';
      setOtpValues(updated);
      return;
    }

    const singleChar = cleanVal.slice(-1);
    const updated = [...otpValues];
    updated[index] = singleChar;
    setOtpValues(updated);

    // Auto focus next box
    if (index < 5 && otpRefs[index + 1].current) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!otpValues[index] && index > 0 && otpRefs[index - 1].current) {
        // Clear previous box and focus it
        const updated = [...otpValues];
        updated[index - 1] = '';
        setOtpValues(updated);
        otpRefs[index - 1].current?.focus();
      } else {
        const updated = [...otpValues];
        updated[index] = '';
        setOtpValues(updated);
      }
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otpValues.join('');
    if (code.length < 6) {
      addToast("Please enter the complete 6-digit OTP code.");
      return;
    }

    const res = verifyOTP(code);
    if (res.success) {
      addToast(res.message);
      if (mode === 'forgot-otp') {
        setMode('new-password');
      } else {
        navigate('/');
      }
    } else {
      addToast(res.message);
    }
  };

  const handleResendClick = () => {
    if (!canResend) return;
    resendOTP();
    setTimer(45);
    setCanResend(false);
  };

  const handleForgotEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone.trim()) {
      addToast("Please enter an email or phone number.");
      return;
    }

    const res = requestPasswordReset(emailOrPhone);
    if (res.success) {
      setTimer(45);
      setOtpValues(['', '', '', '', '', '']);
      setMode('forgot-otp');
    } else {
      addToast(res.message);
    }
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      addToast("Please enter a new password.");
      return;
    }

    if (password !== confirmPassword) {
      addToast("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      addToast("Password must be at least 6 characters.");
      return;
    }

    const res = resetPassword(password);
    if (res.success) {
      addToast(res.message);
      navigate('/');
    } else {
      addToast(res.message);
    }
  };

  const handleGoogleLogin = () => {
    addToast("Connecting securely to Google Accounts...");
    setTimeout(() => {
      // Simulate OAuth redirect or direct login
      const res = signup({
        name: 'Google User',
        email: 'google.user@gmail.com',
        phone: '1112223333',
        gender: 'Prefer not to say',
        whatsappOptIn: false
      });
      
      // Auto-populate or log in
      if (res.success || !res.success) {
        // If it returns false because email exists, check and log in
        const exists = login('google.user@gmail.com', ''); // Google accounts don't need password trigger
        setUser({
          name: 'Google User',
          email: 'google.user@gmail.com',
          phone: '1112223333',
          whatsappOptIn: false
        });
        addToast("Successfully authenticated via Google Accounts!");
        navigate('/');
      }
    }, 1500);
  };

  // Image source based on view for extra richness
  const getBannerImage = () => {
    switch (mode) {
      case 'signup':
        return "https://images.unsplash.com/photo-1583391733958-d25e07fac0b3?auto=format&fit=crop&q=80&w=1000";
      case 'signup-otp':
      case 'forgot-otp':
        return "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000";
      default:
        return "https://images.unsplash.com/photo-1595967734970-c102b713917e?auto=format&fit=crop&q=80&w=1000";
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-surface text-dark -mt-16 pt-16 md:-mt-20 md:pt-20">
      
      {/* Editorial Banner Left - Hidden on Mobile */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-primary items-center justify-center border-r border-secondary/15">
        <div className="absolute inset-0 z-0">
          <motion.img 
            key={mode}
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1.05, opacity: 0.55 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            src={getBannerImage()}
            alt="ARIA Premium Editorial Collection" 
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/45 to-transparent"></div>
        </div>

        {/* Brand Text Elements Overlay */}
        <div className="relative z-10 max-w-lg px-12 text-center text-surface flex flex-col items-center">
          <motion.div 
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-12 h-12 border border-surface/30 rounded-full flex items-center justify-center mb-6"
          >
            <Sparkles className="text-secondary w-5 h-5 animate-pulse" />
          </motion.div>
          
          <motion.h2 
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-serif text-4xl xl:text-5xl tracking-widest leading-tight uppercase font-bold"
          >
            DRESS YOUR EVERY STORY
          </motion.h2>

          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-6 text-sm md:text-base font-light tracking-widest text-[#FFFDD0]/80 leading-relaxed uppercase"
          >
            A high-craft visual collection celebrating traditional heritage infused with western ease. Authentic fabrics, tailored fits, and memories in the making.
          </motion.p>
          
          {/* Subtle logo marking bottom */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute bottom-12 flex items-center gap-2"
          >
            <span className="font-serif text-sm tracking-[0.4em] font-bold">ARIA</span>
            <span className="text-xs font-light tracking-[0.2em] uppercase">Est. 2026</span>
          </motion.div>
        </div>
      </div>

      {/* Auth Interaction Panel Right */}
      <div className="col-span-1 lg:col-span-6 flex flex-col justify-center px-4 sm:px-12 md:px-20 lg:px-16 xl:px-24 py-12 md:py-20 bg-surface">
        <div className="w-full max-w-md mx-auto">
          
          <AnimatePresence mode="wait">
            {/* LOGIN STATE */}
            {mode === 'login' && (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold tracking-wide mb-2 uppercase">Welcome Back</h1>
                  <p className="text-gray-500 text-xs md:text-sm tracking-wide">Enter your credentials to manage orders, wishlists, and curated designs.</p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5 font-sans">
                      Email address or Phone
                    </label>
                    <div className="relative">
                      <input 
                        type="text"
                        required
                        placeholder="e.g. user@aria.com or 9876543210"
                        value={emailOrPhone}
                        onChange={(e) => setEmailOrPhone(e.target.value)}
                        className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-sm transition-colors bg-white font-medium"
                      />
                      <Smartphone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest font-sans">
                        Password
                      </label>
                      <button 
                        type="button"
                        onClick={() => setMode('forgot-email')}
                        className="text-[10px] font-bold text-secondary tracking-widest hover:text-primary transition-colors uppercase"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <input 
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full h-12 pl-10 pr-11 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-sm transition-colors bg-white font-medium"
                      />
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-12 mt-2 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/95 transition-colors shadow-lg shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Log In <ArrowRight size={14} />
                  </button>
                </form>

                <div className="my-8 flex items-center justify-between text-gray-400 text-xs">
                  <span className="w-full h-px bg-gray-200"></span>
                  <span className="px-4 text-[10px] font-bold tracking-widest uppercase text-gray-400 min-w-max">OR PROVIDER</span>
                  <span className="w-full h-px bg-gray-200"></span>
                </div>

                <button 
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full h-12 border border-gray-200 rounded-xl hover:bg-gray-50 text-dark font-bold uppercase tracking-widest text-[10px] transition-colors flex items-center justify-center gap-2.5 bg-white cursor-pointer shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Sign In with Google
                </button>

                <p className="mt-8 text-center text-xs text-gray-500 tracking-wide">
                  New to Aria?{' '}
                  <button 
                    onClick={() => setMode('signup')}
                    className="font-bold text-secondary hover:text-primary transition-colors hover:underline underline-offset-4"
                  >
                    Create Account
                  </button>
                </p>
              </motion.div>
            )}

            {/* SIGNUP STATE */}
            {mode === 'signup' && (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6">
                  <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold tracking-wide mb-2 uppercase">Create Account</h1>
                  <p className="text-gray-500 text-xs md:text-sm tracking-wide">Curate your personal sizing, bespoke fitting guidelines, and custom reward access.</p>
                </div>

                <form onSubmit={handleSignupSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Priya Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                      />
                      <UserIcon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                        Email Address *
                      </label>
                      <div className="relative">
                        <input 
                          type="email"
                          required
                          placeholder="priya@domain.com"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                        />
                        <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <input 
                          type="tel"
                          required
                          placeholder="e.g. 9876543210"
                          value={signupPhone}
                          onChange={(e) => setSignupPhone(e.target.value)}
                          className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                        />
                        <Smartphone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Password */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                        Password *
                      </label>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="Min 6 characters"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          className="w-full h-11 pl-10 pr-10 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                        />
                        <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                        >
                          {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <input 
                          type={showConfirmPassword ? "text" : "password"}
                          required
                          placeholder="Re-enter password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full h-11 pl-10 pr-10 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                        />
                        <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <button 
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Gender (Optional) */}
                  <div>
                    <span className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Gender (Optional, for fit personalization)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['Female', 'Male', 'Non-binary', 'Prefer not to say'].map((gen) => (
                        <button
                          key={gen}
                          type="button"
                          onClick={() => setGender(gen)}
                          className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase border-2 transition-all cursor-pointer ${
                            gender === gen 
                              ? 'border-secondary bg-secondary/10 text-secondary' 
                              : 'border-slate-100 hover:border-gray-200 text-gray-500 hover:bg-gray-50'
                          }`}
                        >
                          {gen}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Birthday (Optional) */}
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      <Gift size={12} className="text-secondary" /> Birthday (Optional, for exclusive offers)
                    </label>
                    <div className="relative">
                      <input 
                        type="date"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white text-gray-600 font-medium font-mono"
                      />
                      <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  {/* Whatsapp updates preference */}
                  <div className="pt-1 select-none">
                    <label className="flex items-start gap-3 text-xs text-gray-600 hover:text-dark cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={whatsappOptIn}
                        onChange={(e) => setWhatsappOptIn(e.target.checked)}
                        className="mt-0.5 rounded border-gray-300 text-secondary focus:ring-secondary accent-primary w-4 h-4 cursor-pointer"
                      />
                      <span className="text-[11px] leading-relaxed -mt-0.5 font-medium">
                        Send me curation lists, VIP preview events, and express shipping alerts via WhatsApp.
                      </span>
                    </label>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-12 mt-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/95 transition-colors shadow-lg shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Create Account
                  </button>
                </form>

                <p className="mt-6 text-center text-xs text-gray-500 tracking-wide">
                  Already have an account?{' '}
                  <button 
                    onClick={() => setMode('login')}
                    className="font-bold text-secondary hover:text-primary transition-colors hover:underline underline-offset-4"
                  >
                    Login
                  </button>
                </p>
              </motion.div>
            )}

            {/* FORGOT PASSWORD: EMAIL INPUT */}
            {mode === 'forgot-email' && (
              <motion.div
                key="forgot-email"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <button 
                  onClick={() => setMode('login')}
                  className="inline-flex items-center gap-2 text-[10px] font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors mb-6"
                >
                  <ArrowLeft size={14} /> Back to Login
                </button>

                <div className="mb-8">
                  <h1 className="font-serif text-3xl text-primary font-bold tracking-wide mb-2 uppercase">Recover Password</h1>
                  <p className="text-gray-500 text-xs md:text-sm tracking-wide">Enter the email address or phone linked with your Aria profile, and we will dispatch a secure 6-digit passcode.</p>
                </div>

                <form onSubmit={handleForgotEmailSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Email address or Phone
                    </label>
                    <div className="relative">
                      <input 
                        type="text"
                        required
                        placeholder="e.g. user@aria.com or 9876543210"
                        value={emailOrPhone}
                        onChange={(e) => setEmailOrPhone(e.target.value)}
                        className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-sm transition-colors bg-white font-medium"
                      />
                      <Smartphone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-12 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/95 transition-colors shadow-lg shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Send OTP Verification
                  </button>
                </form>
              </motion.div>
            )}

            {/* OTP VERIFICATION VIEW (Unified for Signup and Forgot Password verification) */}
            {(mode === 'forgot-otp' || mode === 'signup-otp') && (
              <motion.div
                key="otp-verification"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 text-center lg:text-left">
                  <div className="w-12 h-12 mx-auto lg:mx-0 bg-secondary/15 rounded-full flex items-center justify-center mb-5">
                    <MessageSquare className="text-secondary w-5 h-5" />
                  </div>
                  <h1 className="font-serif text-3xl text-primary font-bold tracking-wide mb-2 uppercase">Verify Account</h1>
                  <p className="text-gray-500 text-xs md:text-sm tracking-wide leading-relaxed">
                    We've sent a 6-digit secure key. Please type the digits in order to verify your login identity.
                  </p>
                </div>

                <form onSubmit={handleOtpSubmit} className="space-y-6">
                  {/* OTP Digits Row */}
                  <div className="flex justify-between items-center gap-2.5 max-w-sm mx-auto lg:mx-0">
                    {otpValues.map((value, idx) => (
                      <input 
                        key={idx}
                        ref={otpRefs[idx]}
                        type="text"
                        pattern="[0-9]*"
                        inputMode="numeric"
                        maxLength={1}
                        required
                        value={value}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="w-12 h-14 text-center text-xl font-bold rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none transition-colors bg-white font-mono shadow-sm"
                      />
                    ))}
                  </div>

                  <div className="flex flex-col items-center lg:items-start gap-4 pt-2">
                    {/* Countdown view */}
                    {!canResend ? (
                      <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-full">
                        Resend Code in <span className="font-mono text-secondary">{timer}s</span>
                      </span>
                    ) : (
                      <button 
                        type="button"
                        onClick={handleResendClick}
                        className="text-[11px] font-bold text-secondary hover:text-primary tracking-widest uppercase transition-colors flex items-center gap-1 hover:underline underline-offset-4"
                      >
                        Resend OTP Code
                      </button>
                    )}

                    <button 
                      type="submit"
                      className="w-full h-12 mt-2 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/95 transition-colors shadow-lg shadow-primary/10 cursor-pointer"
                    >
                      Verify Security Key
                    </button>
                    
                    <button 
                      type="button"
                      onClick={() => setMode('login')}
                      className="w-full text-center lg:text-left text-xs text-gray-400 hover:text-dark transition-colors font-medium mt-1"
                    >
                      Cancel and Return to Login
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* NEW PASSWORD CREATION STATE */}
            {mode === 'new-password' && (
              <motion.div
                key="new-password"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h1 className="font-serif text-3xl text-primary font-bold tracking-wide mb-2 uppercase">New Password</h1>
                  <p className="text-gray-500 text-xs md:text-sm tracking-wide">Set a strong, resilient password for your Aria luxury profile.</p>
                </div>

                <form onSubmit={handleResetPasswordSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      New Password *
                    </label>
                    <div className="relative">
                      <input 
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="Must match sizing credentials"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full h-11 pl-10 pr-10 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                      />
                      <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                      >
                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">
                      Confirm New Password *
                    </label>
                    <div className="relative">
                      <input 
                        type={showConfirmPassword ? "text" : "password"}
                        required
                        placeholder="Match password exactly"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full h-11 pl-10 pr-10 rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary/30 outline-none text-xs transition-colors bg-white font-medium"
                      />
                      <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <button 
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-12 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/95 transition-colors shadow-lg shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Save & Initialize Profile
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>

    </div>
  );
}
