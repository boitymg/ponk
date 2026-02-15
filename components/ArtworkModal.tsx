import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Artwork } from '../types';

interface ArtworkModalProps {
  initialArtwork: Artwork;
  artworks: Artwork[];
  onClose: () => void;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
};

// Brush Stroke Icons Components
const BrushArrowLeft = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M70 20 C 60 20, 40 40, 20 50 C 40 60, 60 80, 70 80" className="opacity-80" />
    <path d="M75 25 C 65 25, 45 45, 25 50 C 45 55, 65 75, 75 75" className="opacity-40" strokeWidth="1" />
  </svg>
);

const BrushArrowRight = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M30 20 C 40 20, 60 40, 80 50 C 60 60, 40 80, 30 80" className="opacity-80" />
    <path d="M25 25 C 35 25, 55 45, 75 50 C 55 55, 35 75, 25 75" className="opacity-40" strokeWidth="1" />
  </svg>
);

const ArtworkModal: React.FC<ArtworkModalProps> = ({ initialArtwork, artworks, onClose }) => {
  // Find initial index
  const initialIndex = artworks.findIndex(a => a.id === initialArtwork.id);
  const [currentIndex, setCurrentIndex] = useState(initialIndex !== -1 ? initialIndex : 0);
  const [direction, setDirection] = useState(0);

  const currentArtwork = artworks[currentIndex];

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = artworks.length - 1;
      if (nextIndex >= artworks.length) nextIndex = 0;
      return nextIndex;
    });
  }, [artworks.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, paginate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#fafafa]/98 backdrop-blur-xl"
    >

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 md:top-10 md:right-10 z-50 text-ink hover:opacity-50 transition-opacity p-4"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>

      {/* Navigation Buttons (Brush Style) - Visible on Mobile now */}
      <button
        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-50 p-4 md:p-6 text-ink hover:scale-110 transition-transform cursor-pointer opacity-60 hover:opacity-100"
        onClick={(e) => { e.stopPropagation(); paginate(-1); }}
      >
        <div className="scale-75 md:scale-100">
          <BrushArrowLeft />
        </div>
      </button>

      <button
        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-50 p-4 md:p-6 text-ink hover:scale-110 transition-transform cursor-pointer opacity-60 hover:opacity-100"
        onClick={(e) => { e.stopPropagation(); paginate(1); }}
      >
        <div className="scale-75 md:scale-100">
          <BrushArrowRight />
        </div>
      </button>

      {/* Content Area */}
      <div className="w-full h-full relative flex flex-col items-center justify-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 p-6 md:p-24"
          >
            {/* Image Side */}
            <div className="flex-1 w-full h-[50vh] md:h-full flex items-center justify-center md:justify-end relative group/modalimg">
              <img
                src={currentArtwork.imageUrl}
                alt={currentArtwork.title}
                className="max-w-full max-h-full object-contain shadow-2xl"
              />
              <div
                className="absolute inset-0 z-10 select-none cursor-default"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>

            {/* Info Side */}
            <div className="w-full md:w-1/3 flex flex-col items-start justify-center text-ink pb-12 md:pb-0">
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter leading-[0.9] mb-6"
                >
                  {currentArtwork.title}
                </motion.h2>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-2 text-xs md:text-sm uppercase tracking-widest font-medium text-gray-500 border-l-2 border-black pl-4"
              >
                <p className="text-black font-bold">{currentArtwork.technique}</p>
                <p>{currentArtwork.dimensions}</p>
                <p>{currentArtwork.year}</p>
                {currentArtwork.isForSale && (
                  <div className="pt-4 mt-2 border-t border-gray-100">
                    <p className="text-black font-bold text-lg tracking-tighter">
                      {currentArtwork.price ? new Intl.NumberFormat('fr-MG', { style: 'currency', currency: 'MGA', minimumFractionDigits: 0 }).format(currentArtwork.price).replace('MGA', 'Ar') : 'Sur demande'}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-widest italic">Disponible en boutique</p>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Counter / Pagination Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-4 text-[10px] font-bold tracking-widest">
        <span>{String(currentIndex + 1).padStart(2, '0')}</span>
        <span className="w-8 h-[1px] bg-black/20"></span>
        <span className="text-gray-400">{String(artworks.length).padStart(2, '0')}</span>
      </div>

    </motion.div>
  );
};

export default ArtworkModal;