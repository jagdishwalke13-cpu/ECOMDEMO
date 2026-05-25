import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Verified Buyer",
    text: "The fabric quality of the Midnight Plum Anarkali is just exceptionally rich. It falls beautifully and feels so luxurious. Absolutely in love with ARIA's craftsmanship.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=200"
  },
  {
    id: 2,
    name: "Ananya Patel",
    role: "Verified Buyer",
    text: "Received my Champagne Zari Saree yesterday. It looks even more beautiful in person! The packaging was premium and the delivery was so fast.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200"
  },
  {
    id: 3,
    name: "Riya Desai",
    role: "Verified Buyer",
    text: "Perfect fit for my western top. Their size guide is very accurate. Will definitely be shopping here again for my office wear wardrobe.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=200"
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-primary text-surface relative overflow-hidden">
      {/* Decorative large quotes */}
      <div className="absolute top-10 left-10 opacity-10 text-9xl font-serif">"</div>
      
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-secondary font-accent italic text-2xl mb-12">Loved by Women Across India</h2>
        
        <div className="relative min-h-[250px]">
          {REVIEWS.map((review, idx) => (
            <div 
              key={review.id}
              className={`absolute top-0 left-0 w-full transition-all duration-700 ${
                idx === active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
              }`}
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className={i < review.rating ? 'text-secondary fill-secondary' : 'text-gray-500'} />
                ))}
              </div>
              <p className="font-serif text-xl md:text-3xl leading-relaxed mb-8 max-w-3xl mx-auto">
                "{review.text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full object-cover border-2 border-secondary/30" />
                <div className="text-left">
                  <h4 className="font-medium text-white">{review.name}</h4>
                  <span className="text-xs text-secondary uppercase tracking-wider">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-12 relative z-10">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${idx === active ? 'bg-secondary w-8' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
