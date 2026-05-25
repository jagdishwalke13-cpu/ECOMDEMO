import { TRENDING_PRODUCTS } from '../data';
import { ShoppingBag } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ClipRevealHeading, StaggerContainer, StaggerItem } from './AnimatedElements';
import { HeartButton } from './HeartButton';

export default function TrendingNow() {
  const { addToCart, toggleWishlist, wishlist, triggerFlyToCart } = useCart();
  const scrollRef = useRef<HTMLDivElement>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10">
          <div>
            <span className="text-accent font-accent italic text-lg mb-2 block">Curated for you</span>
            <ClipRevealHeading as="h2" className="text-3xl md:text-4xl font-serif text-dark tracking-tight">
              Trending Now
            </ClipRevealHeading>
          </div>
          <Link to="/shop" className="hidden md:inline-block text-sm font-semibold uppercase tracking-wider text-primary relative pb-1 overflow-hidden group/link after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:transform after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100 transition-colors">
            View All Products
          </Link>
        </div>

        {/* Horizontal Scroll Container wrapped in responsive staggered reveal */}
        <StaggerContainer className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide">
          {TRENDING_PRODUCTS.map((product) => (
            <StaggerItem key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start group cursor-pointer block">
              {/* Image Container with lift effect */}
              <div className="relative aspect-[3/4] overflow-hidden bg-surface mb-4 rounded-2xl shadow-sm group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-[1.04]"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                  {product.isNew && <span className="bg-white text-dark text-[10px] uppercase tracking-wider px-2 py-1 font-semibold shadow-sm rounded">New</span>}
                  {product.isSale && <span className="bg-accent text-white text-[10px] uppercase tracking-wider px-2 py-1 font-semibold shadow-sm rounded">Sale</span>}
                  {product.isBestseller && <span className="bg-secondary text-white text-[10px] uppercase tracking-wider px-2 py-1 font-semibold shadow-sm rounded">Bestseller</span>}
                </div>

                {/* Quick Actions using HeartButton particle bursts */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <HeartButton
                    isLiked={wishlist.includes(product.id)}
                    onClick={() => toggleWishlist(product.id)}
                    size={16}
                  />
                </div>
                
                <div className="absolute bottom-4 left-0 w-full px-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                   <button 
                     onClick={(e) => {
                       e.preventDefault();
                       e.stopPropagation();
                       triggerFlyToCart(product.image, e.clientX, e.clientY);
                       addToCart({
                         id: product.id,
                         name: product.title,
                         price: product.price,
                         originalPrice: product.originalPrice,
                         size: 'M',
                         color: 'Classic Saffron',
                         colorHex: '#DA3333',
                         image: product.image
                       });
                     }}
                     className="w-full bg-white/80 hover:bg-white backdrop-blur-md border border-white/50 text-dark font-bold py-3 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-transform duration-200 active:scale-95 shadow-lg cursor-pointer"
                   >
                     <ShoppingBag size={16} /> Quick Add
                   </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center group-hover:translate-y-0.5 transition-transform duration-300">
                <h3 className="text-lg font-serif text-dark mb-1 group-hover:text-primary transition-colors">{product.title}</h3>
                <div className="flex items-center justify-center gap-3">
                  <span className="font-semibold text-dark">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through text-sm">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
