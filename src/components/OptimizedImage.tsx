import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface OptimizedImagePropsProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  placeholderColor?: string;
}

export const OptimizedImage: React.FC<OptimizedImagePropsProps> = ({
  src,
  alt,
  className = '',
  placeholderColor = 'bg-[#f4efe8]',
  ...rest
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string>('');

  useEffect(() => {
    // 1. Convert Unsplash links to modern highly compressed WebP format on the fly with custom bounds
    let finalUrl = src;
    if (src.includes('unsplash.com')) {
      const urlObj = new URL(src);
      urlObj.searchParams.set('fm', 'webp'); // WebP compressed format format on-the-fly
      urlObj.searchParams.set('q', '75');    // Super visual density with balanced quality
      if (!urlObj.searchParams.has('w')) {
        urlObj.searchParams.set('w', '800'); // Balanced dynamic width fallback
      }
      finalUrl = urlObj.toString();
    }
    
    // Reset loaded state for new sources
    setIsLoaded(false);

    // Preload image
    const imgObj = new Image();
    imgObj.src = finalUrl;
    imgObj.onload = () => {
      setCurrentSrc(finalUrl);
      setIsLoaded(true);
    };
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* 1. Shimmer/Blur Placeholder */}
      <AnimatePresence mode="wait">
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center ${placeholderColor}`}
          >
            {/* Soft breathing shimmer gradient */}
            <motion.div
              animate={{
                opacity: [0.65, 0.95, 0.65],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"
              style={{
                backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25) 50%, transparent)',
                backgroundSize: '200% 100%'
              }}
            />
            
            {/* Minimal SVG flower/geometry outline as blur center indicator */}
            <svg 
              className="w-8 h-8 text-secondary/20 animate-spin-slow duration-[10s]" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
            >
              <path d="M12 2v20M2 12h20M12 2c3.5 0 6 2.5 6 6s-2.5 6-6 6-6-2.5-6-6 2.5-6 6-6ZM12 22c3.5 0 6-2.5 6-6s-2.5-6-6-6-6 2.5-6 6 2.5 6 6 6Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Real Image */}
      {currentSrc && (
        <motion.img
          src={currentSrc}
          alt={alt}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0, 
            scale: isLoaded ? 1 : 1.03 
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover z-10`}
          {...rest}
        />
      )}
    </div>
  );
};

export default OptimizedImage;
