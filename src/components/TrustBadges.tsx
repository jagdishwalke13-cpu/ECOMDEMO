import { Package, Truck, ShieldCheck, HeadphonesIcon } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    { icon: <Truck size={32} className="mb-4 text-primary" />, title: "Free Shipping", desc: "On orders above ₹3999" },
    { icon: <Package size={32} className="mb-4 text-primary" />, title: "Easy Returns", desc: "15-day return policy" },
    { icon: <ShieldCheck size={32} className="mb-4 text-primary" />, title: "100% Authentic", desc: "Handcrafted quality" },
    { icon: <HeadphonesIcon size={32} className="mb-4 text-primary" />, title: "24/7 Support", desc: "Dedicated assistance" },
  ];

  return (
    <section className="py-8 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white/40 backdrop-blur-md shadow-xl border border-white/40 p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="transform transition-transform duration-300 group-hover:-translate-y-1">
                {badge.icon}
              </div>
              <h4 className="font-serif text-lg font-semibold text-dark mb-1">{badge.title}</h4>
              <p className="text-sm text-gray-500">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
