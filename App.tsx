import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import CV from './components/CV';
import DrawerMenu from './components/DrawerMenu';
import GrainOverlay from './components/GrainOverlay';
import AdminPanel from './components/AdminPanel';
import ArtworkModal from './components/ArtworkModal';
import { ARTWORKS, DEFAULT_ARTIST_IMAGE } from './constants';
import { Artwork } from './types';

const App: React.FC = () => {
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 500], [0, 1]);
  const [isScrolled, setIsScrolled] = useState(false);

  // CMS State
  const [artworks, setArtworks] = useState<Artwork[]>(ARTWORKS);
  const [artistImage, setArtistImage] = useState<string>(DEFAULT_ARTIST_IMAGE);
  const [isCMSOpen, setIsCMSOpen] = useState(false);

  // Modal State
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  // Load from LocalStorage on mount to persist changes
  useEffect(() => {
    // Load Artworks
    const savedArtworks = localStorage.getItem('ponk-artworks');
    if (savedArtworks) {
      try {
        setArtworks(JSON.parse(savedArtworks));
      } catch (e) {
        console.error("Failed to parse saved artworks", e);
      }
    }

    // Load Artist Image
    const savedArtistImage = localStorage.getItem('ponk-artist-image');
    if (savedArtistImage) {
      setArtistImage(savedArtistImage);
    }
  }, []);

  // Save to LocalStorage whenever artworks change
  useEffect(() => {
    localStorage.setItem('ponk-artworks', JSON.stringify(artworks));
  }, [artworks]);

  // Save to LocalStorage whenever artist image changes
  useEffect(() => {
    localStorage.setItem('ponk-artist-image', artistImage);
  }, [artistImage]);

  // Sync state across tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'ponk-artworks' && e.newValue) {
        try {
          setArtworks(JSON.parse(e.newValue));
        } catch (err) {
          console.error("Failed to sync artworks", err);
        }
      }
      if (e.key === 'ponk-artist-image' && e.newValue) {
        setArtistImage(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 500);
    });
  }, [scrollY]);

  return (
    <div className="min-h-screen bg-paper text-ink relative selection:bg-black selection:text-white">
      <GrainOverlay />

      {/* Sticky Header - Fades in after Hero */}
      <motion.header
        style={{ opacity: headerOpacity }}
        className={`fixed top-0 left-0 right-0 p-8 z-40 flex justify-between items-start pointer-events-none ${isScrolled ? 'block' : 'hidden'}`}
      >
        <h1 className="text-xl tracking-wideplus font-bold pointer-events-auto cursor-default mix-blend-difference text-white">
          PONK
        </h1>
      </motion.header>

      {/* Navigation */}
      <DrawerMenu artistImage={artistImage} />

      <main>
        <Hero />

        <div className="bg-paper relative z-10">
          <Gallery artworks={artworks} onSelect={setSelectedArtwork} />
        </div>

        <CV />
      </main>

      {/* CMS Trigger Button */}
      <button
        onClick={() => setIsCMSOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-black text-white px-5 py-2 text-xs uppercase tracking-widest font-bold hover:bg-gray-800 transition-all rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1"
      >
        Art
      </button>

      {/* CMS Panel */}
      <AnimatePresence>
        {isCMSOpen && (
          <AdminPanel
            isOpen={isCMSOpen}
            onClose={() => setIsCMSOpen(false)}
            artworks={artworks}
            setArtworks={setArtworks}
            artistImage={artistImage}
            setArtistImage={setArtistImage}
          />
        )}
      </AnimatePresence>

      {/* Artwork Modal */}
      <AnimatePresence>
        {selectedArtwork && (
          <ArtworkModal
            initialArtwork={selectedArtwork}
            artworks={artworks}
            onClose={() => setSelectedArtwork(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;