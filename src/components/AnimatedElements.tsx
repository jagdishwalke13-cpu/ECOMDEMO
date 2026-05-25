import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

// 1. PAGE TRANSITIONS (Faded slip)
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
    >
      {children}
    </motion.div>
  );
};

// 2. SCROLL ANIMATIONS: Staggered Container for Cards
export const StaggerContainer: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1, // 100ms stagger delay as requested!
          },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 3. SCROLL ANIMATIONS: Card fade up + slight translateY
export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            type: 'spring',
            stiffness: 120,
            damping: 18,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Single fade up (for non-staggered cards to load elegantly)
export const ScrollFadeUp: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 4. SECTION HEADINGS: Text reveal with clip-path
export const ClipRevealHeading: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div' 
}> = ({ children, className = '', as: Component = 'h2' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' });

  return (
    <div ref={ref} className="overflow-hidden inline-block py-1">
      <motion.div
        initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)', y: '100%' }}
        animate={isInView ? { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', y: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

// 5. STATS: Count-up animation when in view
export const AnimatedStat: React.FC<{ 
  value: number; 
  suffix?: string; 
  prefix?: string; 
  duration?: number; // in ms
  className?: string;
  decimals?: number;
}> = ({ value, suffix = '', prefix = '', duration = 1500, className = '', decimals = 0 }) => {
  const [count, setCount] = useState<string | number>(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressPercent = Math.min(progress / duration, 1);
      
      // Quadratic out ease
      const easeProgress = 1 - (1 - progressPercent) * (1 - progressPercent);
      const currentVal = easeProgress * value;
      
      if (decimals > 0) {
        setCount(currentVal.toFixed(decimals));
      } else {
        setCount(Math.floor(currentVal));
      }

      if (progressPercent < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(decimals > 0 ? value.toFixed(decimals) : value);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, value, duration, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {typeof count === 'number' ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
};
