import { Instagram } from 'lucide-react';

export default function InstagramFeed() {
  const feed = [
    "/images/plum_anarkali.png",
    "/images/champagne_saree.png",
    "/images/satin_wrap.png",
    "/images/gold_lehenga.png",
    "/images/printed_tunic.png",
    "/images/midi_dress.png",
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl font-serif text-primary mb-3">@ARIA_STORIES</h2>
        <p className="text-gray-500 max-w-2xl mx-auto flex items-center justify-center gap-2">
           Follow us on Instagram to see how our community styles their look.
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 w-full gap-2 px-2">
        {feed.map((img, i) => (
          <div key={i} className="aspect-square relative group overflow-hidden bg-white rounded-2xl shadow-sm">
            <img 
              src={img} 
              alt="Instagram feed item" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
               <Instagram size={32} className="text-white transform scale-50 group-hover:scale-100 transition-transform duration-300" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
