// Adding remaining components in sequence
import { useState, useEffect } from 'react';
import { FLASH_SALE_PRODUCTS } from '../data';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function FlashSale() {
  const { addToCart } = useCart();
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 45,
    seconds: 12
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  const pad = (num: number) => String(num).padStart(2, '0');

  return (
    <section className="py-20 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center">
          
          {/* Sale Info */}
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <h2 className="text-accent font-serif text-4xl md:text-5xl mb-4">Flash Sale</h2>
            <p className="text-gray-300 mb-8 max-w-md mx-auto lg:mx-0">
              Exclusive styles at up to 60% off. Hurry, deals disappear when the timer runs out!
            </p>
            
            {/* Timer */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-2xl w-20 text-center">
                <span className="block text-3xl font-mono tabular-nums">{pad(timeLeft.hours)}</span>
                <span className="text-xs text-white/60 uppercase tracking-widest mt-1 block">Hrs</span>
              </div>
              <span className="text-3xl font-serif mt-3">:</span>
              <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-2xl w-20 text-center">
                <span className="block text-3xl font-mono tabular-nums">{pad(timeLeft.minutes)}</span>
                <span className="text-xs text-white/60 uppercase tracking-widest mt-1 block">Min</span>
              </div>
              <span className="text-3xl font-serif mt-3">:</span>
              <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-2xl w-20 text-center">
                <span className="block text-3xl font-mono tabular-nums text-accent">{pad(timeLeft.seconds)}</span>
                <span className="text-xs text-white/60 uppercase tracking-widest mt-1 block">Sec</span>
              </div>
            </div>

            <Link to="/shop" className="inline-block bg-secondary text-dark rounded-full hover:bg-white transition-colors px-8 py-3 uppercase tracking-widest text-sm font-bold shadow-lg">
              View All Offers
            </Link>
          </div>

          {/* Sale Products Grid */}
          <div className="w-full lg:w-2/3">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {FLASH_SALE_PRODUCTS.map(product => (
                 <Link to={`/shop/product/${product.id}`} key={product.id} className="group cursor-pointer block">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-3 bg-white/5 shadow-sm">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                        -{Math.round((1 - product.price / (product.originalPrice || 1)) * 100)}%
                      </div>
                      
                      {/* Add button overlay */}
                      <div className="absolute bottom-3 left-0 w-full px-3 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button 
                          className="w-full bg-white/70 backdrop-blur-md border border-white/40 text-dark py-2 rounded-xl text-xs uppercase tracking-wider font-bold hover:bg-white transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer" 
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart({
                              id: product.id,
                              name: product.title,
                              price: product.price,
                              originalPrice: product.originalPrice,
                              size: 'S',
                              color: 'Golden Silk',
                              colorHex: '#DAA520',
                              image: product.image
                            });
                          }}
                        >
                          <ShoppingBag size={14} /> Add
                        </button>
                      </div>
                    </div>
                    <div className="text-center">
                      <h4 className="text-sm font-medium truncate mb-1">{product.title}</h4>
                      <div className="flex items-center justify-center gap-2 text-sm">
                        <span className="text-accent font-bold">{formatPrice(product.price)}</span>
                        <span className="text-gray-500 line-through text-xs">{formatPrice(product.originalPrice || 0)}</span>
                      </div>
                    </div>
                 </Link>
               ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
