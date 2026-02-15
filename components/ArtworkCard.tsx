import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Artwork } from '../types';

interface ArtworkCardProps {
  artwork: Artwork;
  index: number;
  onSelect: () => void;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork, index, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="mb-12 md:mb-16 break-inside-avoid"
    >
      <div
        className="relative cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onSelect}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100">
          <div className={`transition-opacity duration-1000 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <img
              src={artwork.imageUrl}
              alt={artwork.title}
              onLoad={() => setIsLoaded(true)}
              className={`
                w-full h-auto object-cover transition-all duration-700 ease-out
                ${isHovered ? 'scale-[1.05] grayscale-0' : 'scale-100 grayscale'}
              `}
              loading="lazy"
            />
          </div>

          {/* Security Shield Overlay */}
          <div
            className="absolute inset-0 z-[5] select-none"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />

          {!isLoaded && (
            <div
              className="absolute inset-0 bg-gray-100 animate-pulse"
              style={{ paddingBottom: `${100 / artwork.aspectRatio}%` }}
            />
          )}

          {/* Hover Overlay - Circular Button */}
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 w-32 h-32 rounded-full border border-white/40 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center text-white"
            >
              <div className="w-4 h-4 border-t border-r border-white rotate-45 mb-1 -ml-1" />
              <span className="text-[10px] tracking-widest uppercase mt-2 font-medium">Voir l'œuvre</span>
            </motion.div>
          </div>
        </div>

        {/* Info below image */}
        <div className="mt-6 flex justify-between items-start opacity-70 group-hover:opacity-100 transition-opacity duration-500">
          <div>
            <h3 className="text-xs uppercase tracking-widest text-ink font-bold">{artwork.title}</h3>
            <p className="text-[10px] text-gray-500 mt-1 tracking-wide">{artwork.technique}</p>
          </div>
          <span className="text-[10px] text-gray-400 tabular-nums">{artwork.year}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtworkCard;