import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function MobileNav() {
  const location = useLocation();
  const { cart, wishlist } = useCart();
  
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const tabs = [
    { id: 'home', icon: Home, label: 'Home', path: '/' },
    { id: 'shop', icon: Search, label: 'Shop', path: '/shop' },
    { id: 'wishlist', icon: Heart, label: 'Wishlist', badge: wishlistCount, path: '/shop' },
    { id: 'cart', icon: ShoppingBag, label: 'Cart', badge: cartCount, path: '/cart' },
    { id: 'profile', icon: User, label: 'Profile', path: '/account' },
  ];

  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-white/70 backdrop-blur-xl border border-white/50 rounded-full px-6 py-3 z-50 shadow-2xl">
      <div className="flex justify-between items-center">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <Link 
              key={tab.id}
              to={tab.path}
              className={`flex flex-col items-center justify-center py-1 transition-colors ${isActive ? 'text-primary animate-pulse' : 'text-gray-500 hover:text-primary'}`}
            >
              <div className="relative">
                <tab.icon size={22} className={isActive ? 'fill-primary/10' : ''} />
                {tab.badge > 0 && (
                  <span className="absolute -top-1 -right-2 bg-accent text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
