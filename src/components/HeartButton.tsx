import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

interface HeartButtonProps {
  isLiked: boolean;
  onClick: (e: React.MouseEvent) => void;
  size?: number;
  className?: string;
  buttonClassName?: string;
}

export const HeartButton: React.FC<HeartButtonProps> = ({ 
  isLiked, 
  onClick, 
  size = 18, 
  className = "",
  buttonClassName = ""
}) => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  const triggerBurst = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClick(e);

    if (!isLiked) { // Only explode particles on like
      const newParticles = Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8;
        const rad = (angle * Math.PI) / 180;
        const distance = 28 + Math.random() * 15;
        return {
          id: Date.now() + i,
          x: Math.cos(rad) * distance,
          y: Math.sin(rad) * distance,
          color: i % 2 === 0 ? '#C9A96E' : '#B33A3A' // Gold and Aria Crimson Brand hues
        };
      });
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 600);
    }
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.button
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.85 }}
        onClick={triggerBurst}
        className={buttonClassName || `w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm focus:outline-none cursor-pointer relative z-10 ${
          isLiked 
            ? 'bg-accent text-white' 
            : 'bg-white/80 backdrop-blur-md text-dark hover:bg-accent hover:text-white'
        }`}
        type="button"
      >
        <Heart 
          size={size} 
          className={isLiked ? 'fill-current stroke-current scale-110' : 'stroke-current'} 
        />
      </motion.button>

      {/* Particles effect overlay */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, scale: 1.2, x: 0, y: 0 }}
            animate={{ 
              opacity: 0, 
              scale: 0.1, 
              x: p.x, 
              y: p.y 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
