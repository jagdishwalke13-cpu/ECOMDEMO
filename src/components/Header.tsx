import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const { cart, wishlist } = useCart();
  const { user } = useAuth();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['New Arrivals', 'Traditional', 'Western', 'Sale'];

  return (
    <>
      <div className="bg-primary text-surface text-[10px] py-1 text-center tracking-[0.2em] font-medium uppercase">
        FESTIVE REVEAL: COMPLIMENTARY LUXE PACKAGING ON ALL ORDERS
      </div>
      
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-surface/80 backdrop-blur-md border-b border-secondary/20 shadow-sm py-3' : 'bg-surface/80 backdrop-blur-md border-b border-secondary/20 py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Mobile Menu Button & Search */}
            <div className="flex items-center gap-4 lg:hidden">
              <button onClick={() => setMobileMenuOpen(true)}>
                <Menu size={24} className="text-dark hover:text-primary transition-colors" />
              </button>
              <button>
                <Search size={20} className="text-dark hover:text-primary transition-colors" />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 lg:flex-1">
              <div className="w-6 h-6 border border-secondary rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-secondary rotate-45"></div>
              </div>
              <Link to="/" className="flex flex-col items-center group">
                <span className="font-serif text-3xl md:text-4xl tracking-[0.25em] text-primary font-bold">ARIA</span>
                <span className="font-accent text-[10px] md:text-xs tracking-[0.2em] text-secondary opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-4">DRESS YOUR EVERY STORY</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-center space-x-8 flex-1">
              {navItems.map((item) => {
                const linkMap: Record<string, string> = {
                  'New Arrivals': '/new-arrivals',
                  'Sale': '/sale',
                  'Traditional': '/shop',
                  'Western': '/shop'
                };
                const path = linkMap[item] || '/shop';
                
                return (
                  <div 
                    key={item}
                    className="relative group py-2"
                    onMouseEnter={() => setActiveMenu(item)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <Link to={path} className="text-[11px] font-semibold text-primary uppercase tracking-widest hover:text-secondary transition-colors">
                      {item}
                    </Link>
                    {/* Underline effect */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                    
                    {/* Mega Menu Placeholder */}
                    {activeMenu === item && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white shadow-xl p-8 rounded-b-xl flex gap-8 z-50"
                      >
                         <div className="flex-1">
                          <h4 className="font-serif mb-4 text-primary">Categories</h4>
                          <ul className="space-y-2">
                             <li><Link to="/shop" className="text-gray-500 hover:text-primary text-sm transition-colors">Dresses</Link></li>
                             <li><Link to="/shop" className="text-gray-500 hover:text-primary text-sm transition-colors">Tops & Blouses</Link></li>
                             <li><Link to="/shop" className="text-gray-500 hover:text-primary text-sm transition-colors">Kurta Sets</Link></li>
                             <li><Link to="/shop" className="text-gray-500 hover:text-primary text-sm transition-colors">Sarees</Link></li>
                          </ul>
                         </div>
                         <div className="w-[300px] h-48 bg-surface rounded-lg overflow-hidden relative group/img">
                            <img src="/images/champagne_saree.png" alt="Menu feature" className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <span className="text-white font-serif text-xl border-b border-white pb-1">Shop Collection</span>
                            </div>
                         </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Icons */}
            <div className="flex items-center justify-end space-x-4 md:space-x-6 lg:flex-1">
              <div className={`hidden lg:flex items-center overflow-hidden transition-all duration-300 bg-white/50 border border-secondary/30 rounded-full ${searchOpen ? 'w-64 px-4 py-1.5' : 'w-10 h-10 justify-center'}`}>
                <Search size={18} className="text-primary cursor-pointer flex-shrink-0 hover:text-dark transition-colors" onClick={() => setSearchOpen(!searchOpen)} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className={`bg-transparent outline-none ml-2 text-[10px] w-full text-gray-500 transition-opacity duration-300 ${searchOpen ? 'opacity-100' : 'opacity-0 hidden'}`}
                />
              </div>

              <Link to="/shop" className="relative group">
                <Heart size={20} className="text-primary group-hover:text-accent transition-colors" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">{wishlistCount}</span>
                )}
              </Link>
              <Link to="/cart" className="relative group">
                <ShoppingBag size={20} className="text-primary group-hover:text-dark transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">{cartCount}</span>
                )}
              </Link>
              <Link to={user ? "/account" : "/login"} className="hidden md:flex items-center gap-1.5 group cursor-pointer" aria-label="Account Profile">
                <User size={20} className={`${user ? 'text-secondary font-bold' : 'text-dark'} group-hover:text-secondary transition-colors`} />
                {user && (
                  <span className="text-[10px] font-bold text-primary max-w-[70px] truncate hidden xl:inline uppercase tracking-widest leading-none">
                    {user.name.split(' ')[0]}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-surface md:hidden overflow-y-auto"
          >
            <div className="p-4 flex justify-between items-center border-b border-gray-200">
               <span className="font-serif text-2xl tracking-widest text-primary font-bold">ARIA</span>
               <button onClick={() => setMobileMenuOpen(false)}>
                 <X size={24} className="text-dark" />
               </button>
            </div>
            <nav className="p-6 space-y-6">
              {navItems.map(item => {
                const linkMap: Record<string, string> = {
                  'New Arrivals': '/new-arrivals',
                  'Sale': '/sale',
                  'Traditional': '/shop',
                  'Western': '/shop'
                };
                const path = linkMap[item] || '/shop';
                
                return (
                  <div key={item} className="border-b border-gray-100 pb-4">
                    <Link to={path} onClick={() => setMobileMenuOpen(false)} className="text-xl font-serif text-dark">{item}</Link>
                  </div>
                );
              })}
              <div className="pt-6 space-y-4">
                <Link to={user ? "/account" : "/login"} onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 text-gray-600"><User size={20}/> {user ? `My Account (${user.name.split(' ')[0]})` : 'My Account / Log In'}</Link>
                <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 text-gray-600"><Heart size={20}/> Wishlist ({wishlistCount})</Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
