export default function StyleOccasions() {
  const occasions = [
    { title: "Office", image: "/images/ivory_kurti.png" },
    { title: "Party", image: "/images/party_occasion.png" },
    { title: "Festive", image: "/images/gold_lehenga.png" },
    { title: "Casual", image: "/images/printed_tunic.png" },
    { title: "Date Night", image: "/images/satin_wrap.png" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-primary">Shop by Occasion</h2>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {occasions.map((occ, idx) => (
            <a key={idx} href="#" className="flex flex-col items-center group">
              <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden mb-4 relative shadow-md">
                <img 
                  src={occ.image} 
                  alt={occ.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300"></div>
              </div>
              <span className="font-serif text-lg text-dark group-hover:text-primary transition-colors">
                {occ.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
