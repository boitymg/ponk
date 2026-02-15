import React from 'react';
import { Artwork } from '../types';
import ArtworkCard from './ArtworkCard';

interface GalleryProps {
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
}

const Gallery: React.FC<GalleryProps> = ({ artworks, onSelect }) => {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-12 md:py-24 min-h-screen">
      <div className="columns-1 md:columns-2 xl:columns-3 gap-8 md:gap-12 lg:gap-16 space-y-8 md:space-y-12 lg:space-y-16">
        {artworks.map((artwork, i) => (
          <ArtworkCard 
            key={artwork.id} 
            artwork={artwork} 
            index={i} 
            onSelect={() => onSelect(artwork)}
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;