import React from 'react';
import { motion } from 'motion/react';
import { 
  Leaf, 
  Sparkles, 
  Compass, 
  Award, 
  Heart, 
  Percent, 
  ShieldCheck, 
  Users 
} from 'lucide-react';
import { PageTransition, ClipRevealHeading, AnimatedStat, ScrollFadeUp } from '../components/AnimatedElements';

interface ValueCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const VALUES: ValueCard[] = [
  {
    title: "Sustainability",
    description: "Conscious decisions at every thread. Crafted with organic materials, responsibly dyed, minimizing ecological impact.",
    icon: <Leaf className="text-emerald-600" size={24} />
  },
  {
    title: "Inclusive Sizing",
    description: "Bespoke design logic tailored across XS to 4XL. Standardizing measurements that respect real Indian body silhouettes.",
    icon: <Users className="text-pink-600" size={24} />
  },
  {
    title: "Artisan Craft",
    description: "Empowering 12 legacy weavers groups. Every pattern, block-print, and zari embroidery carries generational legacy.",
    icon: <Sparkles className="text-amber-500" size={24} />
  },
  {
    title: "Affordable Luxury",
    description: "Bypassing heavy retail intermediaries to offer heritage craftsmanship at luxury standards but pragmatic prices.",
    icon: <Percent className="text-blue-500" size={24} />
  },
  {
    title: "Made in India",
    description: "Sourced locally, manufactured locally, celebrated globally. Deep roots within standard Indian craftsmanship hubs.",
    icon: <Compass className="text-rose-500" size={24} />
  }
];

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-0 px-0">
        
        {/* Cinematic Full-Width Header Hero Image Section */}
        <div className="relative h-[65vh] w-full overflow-hidden bg-black">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0.5 }}
            animate={{ scale: 1.0, opacity: 0.65 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1595967734970-c102b713917e?q=80&w=1920" 
            alt="Artisan Craftsmanship" 
            className="w-full h-full object-cover filter saturate-[0.85] brightness-[0.7]" 
          />
          
          {/* Soft atmospheric gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/40"></div>
          
          {/* Alignment Container */}
          <div className="absolute inset-0 flex flex-col justify-end items-center text-center pb-20 px-4">
            <div className="space-y-4 max-w-3xl">
              <span className="inline-block bg-[#ffd700]/15 text-[#ffd700] rounded-full px-5 py-1.5 text-[10px] font-bold tracking-widest uppercase border border-[#ffd700]/25">
                The Heritage Chronicles
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-wide uppercase leading-tight">
                Our Story
              </h1>
              <p className="text-white/80 font-serif text-sm sm:text-lg italic font-light tracking-wide max-w-2xl mx-auto">
                "Weaving together timeless legacy and the voice of the modern Indian woman."
              </p>
            </div>
          </div>
        </div>

        {/* Main Structural Layout Width Wrapper */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
          
          {/* SECTION 1: Brand Story & Belief */}
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <ScrollFadeUp className="space-y-6">
              <span className="text-accent uppercase tracking-[0.25em] text-[11px] font-black inline-block">The Inception</span>
              <ClipRevealHeading as="h2" className="text-3xl sm:text-4xl font-extrabold text-primary mb-6 leading-snug">
                Celebrating Every Shade of Her Journey
              </ClipRevealHeading>
              
              <p className="font-serif text-lg sm:text-2xl text-primary/90 italic leading-relaxed font-light select-none">
                "Aria was born from a simple belief — every Indian woman deserves fashion that celebrates her."
              </p>
              
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto font-medium">
                We recognized a compromise in modern retail: apparel either discarded cultural depth for generic sizing, or buried convenience in astronomical pricing. Aria takes a different stance. We construct bridges between legacy Indian weaving communities and standard premium designs to present a wardrobe that fits your body, honors your heritage, and respects your daily story.
              </p>
            </ScrollFadeUp>
          </div>

          {/* SECTION 2: Our Core Values Grid */}
          <div className="space-y-12">
            <div className="text-center space-y-2">
              <span className="text-accent uppercase tracking-widest text-[10px] font-black">Our Foundation</span>
              <ClipRevealHeading as="h3" className="text-2xl sm:text-3xl font-extrabold text-primary uppercase">
                The Aria Values
              </ClipRevealHeading>
              <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto font-medium">Commitments engraved in every step from design sketch to premium delivery parcel.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {VALUES.map((val, idx) => (
                <ScrollFadeUp
                  key={val.title}
                  delay={idx * 0.08}
                  className="bg-white border border-secondary/15 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100/50">
                      {val.icon}
                    </div>
                    <h4 className="font-serif text-base font-bold text-primary uppercase tracking-wide">{val.title}</h4>
                    <p className="text-[11px] sm:text-xs text-gray-500 font-semibold leading-relaxed">{val.description}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-50 mt-4 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Verified Metric</span>
                  </div>
                </ScrollFadeUp>
              ))}
            </div>
          </div>

          {/* SECTION 3: Animated Statistics Counters (Scroll-triggered!) */}
          <ScrollFadeUp>
            <div className="bg-primary hover:bg-neutral-900 border border-secondary/10 rounded-3xl p-8 sm:p-12 text-white shadow-xl transition-all duration-300">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10 items-center">
                
                <div className="pt-4 lg:pt-0">
                  <AnimatedStat 
                    value={2.4} 
                    suffix="M+" 
                    decimals={1}
                    className="block font-mono text-3xl sm:text-5xl font-extrabold tracking-tight text-[#ffd700]" 
                  />
                  <span className="block text-[10px] sm:text-xs text-white/70 uppercase tracking-widest font-black mt-2">
                    Happy Customers
                  </span>
                </div>

                <div className="pt-4 lg:pt-0">
                  <AnimatedStat 
                    value={500} 
                    suffix="+" 
                    className="block font-mono text-3xl sm:text-5xl font-extrabold tracking-tight text-[#ffd700]" 
                  />
                  <span className="block text-[10px] sm:text-xs text-white/70 uppercase tracking-widest font-black mt-2">
                    Festive Styles Craft
                  </span>
                </div>

                <div className="pt-4 lg:pt-0">
                  <AnimatedStat 
                    value={28} 
                    className="block font-mono text-3xl sm:text-5xl font-extrabold tracking-tight text-[#ffd700]" 
                  />
                  <span className="block text-[10px] sm:text-xs text-white/70 uppercase tracking-widest font-black mt-2">
                    States Reached Daily
                  </span>
                </div>

                <div className="pt-4 lg:pt-0">
                  <AnimatedStat 
                    value={4.8} 
                    suffix="★" 
                    decimals={1}
                    className="block font-mono text-3xl sm:text-5xl font-extrabold tracking-tight text-[#ffd700]" 
                  />
                  <span className="block text-[10px] sm:text-xs text-white/70 uppercase tracking-widest font-black mt-2">
                    Average Rating Feed
                  </span>
                </div>

              </div>
            </div>
          </ScrollFadeUp>

          {/* SECTION 4: Team Section - Founder photo + Quote */}
          <ScrollFadeUp>
            <div className="bg-[#2c0b1e]/[0.02] rounded-3xl border border-[#2c0b1e]/10 p-8 sm:p-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Founder visual */}
                <div className="md:col-span-12 lg:col-span-5 relative">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-md">
                    <img 
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800" 
                      alt="Founder Ananya Sen" 
                      className="w-full h-full object-cover grayscale brightness-95"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-[#ffd700] text-primary rounded-xl px-4 py-3 border border-[#ffd700]/25 shadow-lg max-w-[200px]">
                    <span className="block text-[9px] font-black uppercase tracking-wider">Aria Craft Guild</span>
                    <span className="block text-xs font-bold font-serif whitespace-nowrap">Founded in Bengaluru</span>
                  </div>
                </div>

                {/* Quote details */}
                <div className="md:col-span-12 lg:col-span-7 space-y-6">
                  <span className="text-[#9c7c3c] uppercase tracking-widest text-[10px] font-black inline-block">Founder Note</span>
                  <ClipRevealHeading as="h3" className="text-2xl sm:text-3xl font-extrabold text-primary uppercase">
                    Preserving Legacies
                  </ClipRevealHeading>
                  
                  <p className="font-serif text-base sm:text-lg text-primary/80 leading-relaxed italic">
                    "We do not design mere clothing; we compile stories. Every thread we align supports a quiet loom weaver in Rajasthan, Madhya Pradesh, or Andhra, while celebrating the identity of the woman who wears it."
                  </p>

                  <div className="space-y-1">
                    <span className="block text-sm font-bold text-dark font-mono uppercase">Ananya Sen</span>
                    <span className="block text-[10px] text-gray-400 font-extrabold tracking-widest uppercase">CEO & Chief Weaver Curator</span>
                  </div>
                </div>

              </div>
            </div>
          </ScrollFadeUp>

          {/* SECTION 5: Press Mentions Logo Marquee */}
          <div className="space-y-6 overflow-hidden relative">
            <div className="text-center space-y-1">
              <span className="text-accent uppercase tracking-widest text-[9px] font-black">Featured Journeys</span>
              <h4 className="font-serif text-sm em:text-base font-bold text-primary uppercase tracking-wider">Press & Media Logs</h4>
            </div>

            <div className="flex relative w-full overflow-hidden py-4 border-y border-slate-150 bg-white shadow-inner">
              <div className="flex space-x-12 animate-marquee whitespace-nowrap shrink-0 min-w-full justify-around">
                {['VOGUE INDIA', 'FEMINA', 'COSMOPOLITAN', 'ELLE INDIA', 'GRAZIA', 'GRAZIA GOLD', 'BAZAAR'].map((logo, i) => (
                  <span key={i} className="text-sm tracking-[0.35em] font-serif font-black text-gray-300 hover:text-primary transition-colors cursor-default">
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 6: Certifications Segment with 2 Columns */}
          <ScrollFadeUp className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white border border-secondary/15 rounded-3xl p-8 sm:p-12 shadow-sm">
            <div className="space-y-4">
              <span className="text-emerald-600 uppercase tracking-widest text-[10px] font-black flex items-center gap-1.5">
                <ShieldCheck size={14} /> Legitimate & Organic Verification
              </span>
              <ClipRevealHeading as="h3" className="text-2xl font-bold uppercase text-primary">
                Certified Integrity
              </ClipRevealHeading>
              <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                We uphold transparency values with continuous certifications matching local laws and weaver codes. Every purchase logs authentic, verified lineage.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="border border-slate-50 p-4 rounded-xl hover:shadow-sm transition-all flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-600 shrink-0">
                  <Award size={16} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-primary uppercase">MSME Register</span>
                  <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Verified Small Enterprise supporting artisanal cottage guilds.</p>
                </div>
              </div>

              <div className="border border-slate-50 p-4 rounded-xl hover:shadow-sm transition-all flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
                  <Leaf size={16} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-primary uppercase">India Made Verified</span>
                  <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Certified authentic local looms across verified states.</p>
                </div>
              </div>

              <div className="border border-slate-50 p-4 rounded-xl hover:shadow-sm transition-all flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#2c0b1e]/10 flex items-center justify-center text-[#2c0b1e] shrink-0">
                  <Heart size={16} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-primary uppercase">Handloom Mark</span>
                  <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Assuring hand-woven heritage heritage luxury without industrial slop.</p>
                </div>
              </div>

              <div className="border border-slate-50 p-4 rounded-xl hover:shadow-sm transition-all flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#ffd700]/10 flex items-center justify-center text-[#9c7c3c] shrink-0">
                  <Award size={16} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-primary uppercase">Bespoke Fitting Code</span>
                  <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Rigorous fitting audits with full responsive design standard sizes.</p>
                </div>
              </div>

            </div>
          </ScrollFadeUp>

        </div>
      </div>
    </PageTransition>
  );
}
