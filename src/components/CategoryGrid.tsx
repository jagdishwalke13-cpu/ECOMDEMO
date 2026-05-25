import { CATEGORIES } from '../data';
import { Link } from 'react-router-dom';

export default function CategoryGrid() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-dark mb-4">Shop by Category</h2>
        <p className="text-gray-500 font-sans max-w-2xl mx-auto">Discover pieces thoughtfully designed for every mood, occasion, and season.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {CATEGORIES.map((category, idx) => (
          <Link to="/shop" key={idx} className="relative group overflow-hidden rounded-2xl shadow-lg aspect-[4/5] cursor-pointer block">
            <img 
              src={category.image} 
              alt={category.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
            
            <div className="absolute bottom-6 left-6 z-20 flex flex-col items-start">
              <h3 className="text-white font-serif text-2xl md:text-3xl drop-shadow-md mb-2 transform group-hover:-translate-y-1 transition-transform duration-500">
                {category.name}
              </h3>
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:bg-secondary transition-colors opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
