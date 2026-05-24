import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';

// Floating Hearts Background
export function FloatingHearts({ count = 12 }: { count?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: `${Math.random() * 100}%`,
            y: '110%',
            opacity: 0,
            scale: 0.3 + Math.random() * 0.5,
          }}
          animate={{
            y: '-10%',
            opacity: [0, 0.6, 0.3, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 8,
            ease: 'easeOut',
          }}
        >
          <Heart
            className="text-pink-300/40"
            fill="currentColor"
            style={{ width: `${12 + Math.random() * 16}px`, height: `${12 + Math.random() * 16}px` }}
          />
        </motion.div>
      ))}
    </div>
  );
}

// Sparkle Effect
export function SparkleEffect({ trigger }: { trigger: boolean }) {
  return (
    <AnimatePresence>
      {trigger && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: `${40 + Math.random() * 20}%`,
                y: `${40 + Math.random() * 20}%`,
                scale: 0,
                opacity: 1,
              }}
              animate={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                scale: [0, 1, 0],
                opacity: [1, 1, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 + Math.random() * 0.5, delay: Math.random() * 0.3 }}
            >
              <Star className="text-amber-400" fill="currentColor" style={{ width: `${6 + Math.random() * 8}px`, height: `${6 + Math.random() * 8}px` }} />
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

// Confetti Burst
export function ConfettiBurst({ trigger }: { trigger: boolean }) {
  const colors = ['bg-pink-400', 'bg-fuchsia-400', 'bg-amber-400', 'bg-sky-400', 'bg-emerald-400', 'bg-rose-400'];
  return (
    <AnimatePresence>
      {trigger && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 rounded-full ${colors[i % colors.length]}`}
              initial={{
                x: '50%',
                y: '50%',
                scale: 0,
              }}
              animate={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                scale: [0, 1.5, 0],
                rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 + Math.random() * 0.8, delay: Math.random() * 0.2 }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

// Floating Blobs
export function FloatingBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-96 h-96 bg-pink-200/20 rounded-full blur-3xl"
        animate={{ x: [0, 50, -30, 0], y: [0, -40, 20, 0], scale: [1, 1.1, 0.9, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '10%', left: '5%' }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-fuchsia-200/20 rounded-full blur-3xl"
        animate={{ x: [0, -40, 30, 0], y: [0, 30, -20, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{ bottom: '10%', right: '5%' }}
      />
      <motion.div
        className="absolute w-72 h-72 bg-rose-100/15 rounded-full blur-3xl"
        animate={{ x: [0, 30, -20, 0], y: [0, -30, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        style={{ top: '40%', left: '40%' }}
      />
    </div>
  );
}

// Scroll Reveal Wrapper
export function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Animated Card
export function AnimatedCard({ children, className = '', onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

// Glow Button
export function GlowButton({ children, className = '', onClick, disabled = false }: { children: React.ReactNode; className?: string; onClick?: () => void; disabled?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`relative group ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 via-fuchsia-400 to-pink-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
      <div className="relative">{children}</div>
    </motion.button>
  );
}

// Page Transition
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

// Typing Text Animation
export function TypingText({ text, className = '' }: { text: string; className?: string }) {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, 40 + Math.random() * 30);
      return () => clearTimeout(timer);
    }
  }, [index, text]);

  return (
    <span className={className}>
      {displayed}
      {index < text.length && <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }} className="inline-block w-0.5 h-5 bg-pink-500 ml-0.5 align-middle" />}
    </span>
  );
}

// Floating Quote
export function FloatingQuote({ quotes }: { quotes: string[] }) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % quotes.length);
  }, [quotes.length]);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={current}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.8 }}
        className="text-lg text-gray-500 italic text-center max-w-lg"
      >
        "{quotes[current]}"
      </motion.p>
    </AnimatePresence>
  );
}

// Sparkle Icon
export function SparkleIcon({ className = '' }: { className?: string }) {
  return (
    <motion.div
      animate={{ rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      className={className}
    >
      <Sparkles className="w-5 h-5" />
    </motion.div>
  );
}
