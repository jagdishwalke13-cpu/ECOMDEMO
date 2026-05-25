import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    id: 1,
    title: "The Heritage Collection",
    subtitle: "Embrace Traditional Elegance",
    image: "/images/hero_heritage.png",
    cta: "Shop Traditional",
  },
  {
    id: 2,
    title: "Urban Sophisticate",
    subtitle: "Modern Western Styles for the Every Day",
    image: "/images/hero_urban.png",
    cta: "Explore Western",
  },
  {
    id: 3,
    title: "Effortless Charm",
    subtitle: "Breezy Casuals for Perfect Weekends",
    image: "/images/hero_casual.png",
    cta: "Discover Casuals",
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[85vh] md:h-[calc(100vh-8rem)] w-full md:w-[calc(100%-2rem)] md:mx-auto md:my-4 md:rounded-2xl overflow-hidden shadow-2xl bg-black group">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Image */}
          <div className="absolute inset-0">
             <img 
               src={SLIDES[currentSlide].image} 
               alt={SLIDES[currentSlide].title}
               className="w-full h-full object-cover object-top opacity-80"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent z-10" />
             <div className="absolute inset-0 bg-secondary/10" />
          </div>
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-32 text-center px-4 z-20">
             <motion.span 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.3, duration: 0.6 }}
               className="text-secondary font-accent italic text-lg md:text-2xl mb-4 tracking-widest"
             >
               {SLIDES[currentSlide].subtitle}
             </motion.span>
             
             <motion.h1 
               initial={{ y: 30, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.5, duration: 0.7 }}
               className="text-4xl md:text-6xl lg:text-8xl text-white font-serif mb-8 max-w-4xl leading-tight"
             >
               {SLIDES[currentSlide].title}
             </motion.h1>
             
             <div className="flex gap-4 justify-center">
               <motion.div 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.7, duration: 0.6 }}
               >
                 <Link to="/shop" className="inline-block px-8 py-3 bg-secondary text-dark font-bold tracking-widest uppercase text-xs rounded-full hover:bg-white transition-colors duration-300 shadow-xl">
                   {SLIDES[currentSlide].cta}
                 </Link>
               </motion.div>
               <motion.button 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.8, duration: 0.6 }}
                 className="px-8 py-3 border border-white/50 backdrop-blur-sm text-white font-bold tracking-widest uppercase text-xs rounded-full hover:bg-white/20 transition-colors duration-300"
               >
                 View Film
               </motion.button>
             </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? "bg-secondary w-8" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
