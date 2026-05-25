import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-white tracking-widest mb-2">ARIA</h3>
            <p className="text-sm text-accent font-accent italic tracking-widest mb-6">DRESS YOUR EVERY STORY</p>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Curating elegant, modern, and traditional apparel for the discerning Indian woman. 
              Quality craftsmanship meets timeless design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6 border-b border-white/10 pb-2 inline-block">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop" className="hover:text-secondary transition-colors">All Collections</Link></li>
              <li><Link to="/shop" className="hover:text-secondary transition-colors text-accent">Sale & Offers</Link></li>
              <li><Link to="/shop" className="hover:text-secondary transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-secondary transition-colors">Trending Now</Link></li>
              <li><Link to="/shop" className="hover:text-secondary transition-colors">The Heritage Edit</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6 border-b border-white/10 pb-2 inline-block">Help & Support</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact Us & Maps</Link></li>
              <li><Link to="/return-policy" className="hover:text-secondary transition-colors">Returns & Refunds Policy</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-secondary transition-colors">Shipping & Logistics Policy</Link></li>
              <li><Link to="/size-guide" className="hover:text-secondary transition-colors">Bespoke Size Guide</Link></li>
              <li><Link to="/faq" className="hover:text-secondary transition-colors">FAQs & Knowledge Center</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h4 className="text-white font-serif text-lg mb-6 border-b border-white/10 pb-2 inline-block">Stay in the Loop</h4>
             <p className="text-sm text-gray-400 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
             <form className="flex mb-8 relative">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 w-full text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors"
               />
               <button className="absolute right-1 top-1 bottom-1 bg-secondary text-dark rounded-full px-6 font-bold text-sm tracking-wide hover:bg-white transition-colors shadow-lg">
                 Join
               </button>
             </form>
             <p className="text-xs text-gray-500">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div className="flex gap-4 mb-4 md:mb-0">
             <span>© {new Date().getFullYear()} ARIA. All rights reserved.</span>
          </div>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <span>|</span>
            <Link to="/return-policy" className="hover:text-white transition-colors">Return Policy</Link>
          </div>
          <div className="flex gap-2">
            {/* Payment Icons Placeholder */}
            <div className="h-6 w-10 bg-white/10 rounded-sm"></div>
            <div className="h-6 w-10 bg-white/10 rounded-sm"></div>
            <div className="h-6 w-10 bg-white/10 rounded-sm"></div>
            <div className="h-6 w-10 bg-white/10 rounded-sm"></div>
          </div>
        </div>

      </div>
    </footer>
  );
}
