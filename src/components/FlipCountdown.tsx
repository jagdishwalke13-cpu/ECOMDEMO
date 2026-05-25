import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FlipDigitProps {
  val: string;
  amber?: boolean;
}

export const FlipDigit: React.FC<FlipDigitProps> = ({ val, amber = false }) => {
  return (
    <div className={`relative overflow-hidden w-7 h-11 bg-[#1C1C1E] border border-white/10 rounded-lg flex items-center justify-center font-mono text-2xl sm:text-3xl font-bold shadow-lg ${amber ? 'text-[#ffd700]' : 'text-white'}`}>
      {/* Top half shine overlay */}
      <div className="absolute top-0 left-0 w-full h-[50%] bg-white/5 border-b border-black/20 pointer-events-none" />
      
      <AnimatePresence mode="popLayout">
        <motion.span
          key={val}
          initial={{ y: 26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -26, opacity: 0 }}
          transition={{ 
            type: 'spring',
            stiffness: 150,
            damping: 14
          }}
          className="absolute"
        >
          {val}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

interface FlipCountdownProps {
  hours: number;
  minutes: number;
  seconds: number;
}

export const FlipCountdown: React.FC<FlipCountdownProps> = ({ hours, minutes, seconds }) => {
  const pad = (num: number) => num.toString().padStart(2, '0');

  const hrStr = pad(hours);
  const minStr = pad(minutes);
  const secStr = pad(seconds);

  return (
    <div className="flex justify-center items-center gap-4 py-1">
      {/* Hours Group */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-1">
          {hrStr.split('').map((char, idx) => (
            <FlipDigit key={`h-${idx}`} val={char} />
          ))}
        </div>
        <span className="text-[9px] text-white/50 tracking-widest uppercase font-bold">HR</span>
      </div>

      <span className="text-xl font-bold text-[#ffd700] leading-none -translate-y-2 animate-pulse">:</span>

      {/* Minutes Group */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-1">
          {minStr.split('').map((char, idx) => (
            <FlipDigit key={`m-${idx}`} val={char} />
          ))}
        </div>
        <span className="text-[9px] text-white/50 tracking-widest uppercase font-bold">MIN</span>
      </div>

      <span className="text-xl font-bold text-[#ffd700] leading-none -translate-y-2 animate-pulse">:</span>

      {/* Seconds Group */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-1">
          {secStr.split('').map((char, idx) => (
            <FlipDigit key={`s-${idx}`} val={char} amber />
          ))}
        </div>
        <span className="text-[9px] text-white/50 tracking-widest uppercase font-bold">SEC</span>
      </div>
    </div>
  );
};
