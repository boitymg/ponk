import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onShopClick: () => void;
  onGalleryClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick, onGalleryClick }) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image - Dark Concrete/Wall Texture */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          src="https://images.unsplash.com/photo-1481349518771-20055b2a7b24?q=80&w=2600&auto=format&fit=crop"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-40 grayscale"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="text-xs md:text-sm uppercase tracking-[0.3em] font-light text-white/60 mb-2 md:mb-4"
        >
          Lucas Sergio Andriananja
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold uppercase tracking-[0.2em] ml-[0.2em] mb-4"
        >
          PONK
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="text-xs md:text-sm uppercase tracking-[0.4em] font-light text-white/80 mb-12"
        >
          The Art of Silence
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex gap-8 pointer-events-auto"
        >
          <button
            onClick={onGalleryClick}
            className="px-8 py-3 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.3em] transition-all"
          >
            Galerie
          </button>
          <button
            onClick={onShopClick}
            className="px-8 py-3 bg-white text-black text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white/90 transition-all"
          >
            Boutique
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <div className="w-full h-full bg-white animate-[slideDown_1.5s_ease-in-out_infinite]" />
        </div>
      </motion.div>

      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;