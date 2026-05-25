import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export default function BrandStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-2xl">
              <img 
                src="/images/brand_story.png" 
                alt="Brand Story"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2" ref={ref}>
            <motion.div
              style={{
                transform: isInView ? "none" : "translateY(40px)",
                opacity: isInView ? 1 : 0,
                transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s"
              }}
            >
              <span className="text-secondary font-accent italic text-xl md:text-2xl mb-4 block">
                Our Philosophy
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary mb-8 leading-tight">
                Dress Your Every Story
              </h2>
              <p className="text-gray-600 font-sans leading-relaxed text-lg mb-8">
                ARIA was born from the belief that every woman's wardrobe is an anthology of her life. 
                From the quiet moments of daily routine to the grand celebrations that define generations, 
                our garments are crafted to be the beautiful pages upon which your memories are written.
              </p>
              <p className="text-gray-600 font-sans leading-relaxed text-lg mb-10">
                We blend traditional Indian craftsmanship with modern urban sensibilities, 
                creating pieces that honor our heritage while celebrating your individuality.
              </p>

               <a href="#" className="inline-flex items-center gap-3 text-primary font-medium uppercase tracking-widest text-sm group">
                <span className="border-b border-primary pb-1">Discover Our Process</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
