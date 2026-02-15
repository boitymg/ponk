import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import CV from './components/CV';
import DrawerMenu from './components/DrawerMenu';
import GrainOverlay from './components/GrainOverlay';
import AdminPanel from './components/AdminPanel';
import ArtworkModal from './components/ArtworkModal';
import Shop from './components/Shop';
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

  // View State
  const [currentView, setCurrentView] = useState<'gallery' | 'shop'>('gallery');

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

  // Maximum Security: Disable Right Click and common shortcuts
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, Ctrl+S
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'S'))
      ) {
        e.preventDefault();
        return false;
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink relative selection:bg-black selection:text-white">
      <GrainOverlay />

      {/* Sticky Header - Fades in after Hero */}
      <motion.header
        style={{ opacity: currentView === 'shop' ? 1 : headerOpacity }}
        className={`fixed top-0 left-0 right-0 p-8 z-40 flex justify-between items-center pointer-events-none ${(isScrolled || currentView === 'shop') ? 'flex' : 'hidden'}`}
      >
        <h1
          onClick={() => { setCurrentView('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="text-xl tracking-wideplus font-bold pointer-events-auto cursor-pointer mix-blend-difference text-white"
        >
          PONK
        </h1>

        <nav className="flex gap-8 pointer-events-auto mix-blend-difference text-white">
          <button
            onClick={() => setCurrentView('gallery')}
            className={`text-[10px] uppercase tracking-[0.2em] hover:opacity-50 transition-opacity ${currentView === 'gallery' ? 'border-b border-white pb-1' : ''}`}
          >
            Galerie
          </button>
          <button
            onClick={() => setCurrentView('shop')}
            className={`text-[10px] uppercase tracking-[0.2em] hover:opacity-50 transition-opacity ${currentView === 'shop' ? 'border-b border-white pb-1' : ''}`}
          >
            Boutique
          </button>
        </nav>

        {/* Placeholder for symmetry or extra link */}
        <div className="w-20 hidden md:block"></div>
      </motion.header>

      {/* Navigation */}
      <DrawerMenu artistImage={artistImage} onShopClick={() => setCurrentView('shop')} onGalleryClick={() => setCurrentView('gallery')} />

      <main>
        {currentView === 'gallery' ? (
          <>
            <Hero
              onShopClick={() => setCurrentView('shop')}
              onGalleryClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            />
            <div className="bg-paper relative z-10">
              <Gallery artworks={artworks} onSelect={setSelectedArtwork} />
            </div>
            <CV />
          </>
        ) : (
          <div className="pt-20">
            <Shop artworks={artworks} onBackClick={() => setCurrentView('gallery')} />
          </div>
        )}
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