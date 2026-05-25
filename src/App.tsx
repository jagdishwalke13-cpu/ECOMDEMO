/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';
import ScrollToTop from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

// Lazy-loaded chunk pages for high-performance Bundle Splitting
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Auth = lazy(() => import('./pages/Auth'));
const Account = lazy(() => import('./pages/Account'));
const Sale = lazy(() => import('./pages/Sale'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

// Lazy-loaded Legal Documents Pages
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const ReturnPolicy = lazy(() => import('./pages/ReturnPolicy'));
const ShippingPolicy = lazy(() => import('./pages/ShippingPolicy'));
const SizeGuidePage = lazy(() => import('./pages/SizeGuidePage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));

// Chatbot Assistant & Diagnostics
import AriaBot from './components/AriaBot';
import InteractiveModals from './components/InteractiveModals';

export default function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <div className="min-h-screen bg-surface font-sans text-dark pb-16 md:pb-0">
          <ScrollToTop />
          <Header />
          
          <Suspense fallback={
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3 bg-surface">
              <div className="w-10 h-10 border-2 border-[#C9A96E] border-t-transparent rounded-full animate-spin" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#9c7c3c] font-black animate-pulse">
                Weaving heritage Collections...
              </span>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Auth />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/account" element={<Account />} />
              <Route path="/sale" element={<Sale />} />
              <Route path="/offers" element={<Sale />} />
              <Route path="/new-arrivals" element={<Sale />} />
              <Route path="/about" element={<About />} />
              <Route path="/about-us" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/contact-us" element={<Contact />} />
              
              {/* Legal Documents Pages */}
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/return-policy" element={<ReturnPolicy />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/size-guide" element={<SizeGuidePage />} />
              <Route path="/faq" element={<FAQPage />} />
            </Routes>
          </Suspense>

          <Footer />
          <MobileNav />
          <AriaBot />
          <InteractiveModals />
        </div>
      </AuthProvider>
    </CartProvider>
  );
}

