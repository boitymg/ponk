import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Artwork } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  artworks: Artwork[];
  setArtworks: (artworks: Artwork[]) => void;
  artistImage: string;
  setArtistImage: (url: string) => void;
}

const emptyArtwork: Artwork = {
  id: '',
  title: '',
  year: new Date().getFullYear().toString(),
  technique: '',
  dimensions: '',
  imageUrl: '',
  aspectRatio: 1,
  description: '',
  price: 0,
  isForSale: false,
};

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, artworks, setArtworks, artistImage, setArtistImage }) => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // CMS State
  const [view, setView] = useState<'list' | 'edit'>('list');
  const [editingArtwork, setEditingArtwork] = useState<Artwork>(emptyArtwork);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isLoadingImage, setIsLoadingImage] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);

  // Reset state when opening/closing
  useEffect(() => {
    if (!isOpen) {
      // Optional: Reset auth on close if you want them to log in every time
      // setIsAuthenticated(false);
      setPassword('');
      setAuthError('');
      setView('list');
      setEditingArtwork(emptyArtwork);
    }
  }, [isOpen]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'PONK') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect Password');
    }
  };

  const handleEdit = (artwork: Artwork) => {
    setEditingArtwork(artwork);
    setImagePreview(artwork.imageUrl);
    setView('edit');
  };

  const handleAddNew = () => {
    setEditingArtwork({ ...emptyArtwork, id: Date.now().toString() });
    setImagePreview('');
    setView('edit');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this artwork?')) {
      const updated = artworks.filter(a => a.id !== id);
      setArtworks(updated);
    }
  };

  const handleImageChange = (url: string) => {
    setEditingArtwork(prev => ({ ...prev, imageUrl: url }));
    if (url) {
      setIsLoadingImage(true);
      const img = new Image();
      img.src = url;
      img.onload = () => {
        const ratio = img.naturalWidth / img.naturalHeight;
        setEditingArtwork(prev => ({ ...prev, imageUrl: url, aspectRatio: ratio }));
        setImagePreview(url);
        setIsLoadingImage(false);
      };
      img.onerror = () => {
        setIsLoadingImage(false);
      };
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoadingImage(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // RESIZE & COMPRESS LOGIC
        // To allow storage of ~100 images in localStorage, we must compress.
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1000; // Limit width to 1000px
        const MAX_HEIGHT = 1000;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);

          // Compress to JPEG with 0.7 quality
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          const ratio = width / height;

          setEditingArtwork(prev => ({
            ...prev,
            imageUrl: dataUrl,
            aspectRatio: ratio
          }));
          setImagePreview(dataUrl);
        }
        setIsLoadingImage(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Dedicated handler for Profile Image Upload
  const handleProfileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_DIM = 800; // Smaller max dim for profile
        let width = img.width;
        let height = img.height;

        // Square Crop Logic or maintain aspect? Let's maintain aspect but limit size.
        // Usually profiles are square, but CSS handles radius.

        if (width > height) {
          if (width > MAX_DIM) {
            height *= MAX_DIM / width;
            width = MAX_DIM;
          }
        } else {
          if (height > MAX_DIM) {
            width *= MAX_DIM / height;
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setArtistImage(dataUrl);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if updating existing or adding new
    const exists = artworks.find(a => a.id === editingArtwork.id);

    if (exists) {
      setArtworks(artworks.map(a => a.id === editingArtwork.id ? editingArtwork : a));
    } else {
      setArtworks([editingArtwork, ...artworks]);
    }

    setView('list');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Main Panel */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative bg-white w-full max-w-4xl h-[85vh] sm:h-[80vh] sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden text-ink"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-widest">Ponk CMS</h2>
            <p className="text-[10px] text-gray-400 uppercase tracking-wide">Content Management System</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-6">

          {!isAuthenticated ? (
            // LOGIN VIEW
            <div className="h-full flex flex-col items-center justify-center space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold uppercase tracking-widest">Restricted Access</h3>
                <p className="text-sm text-gray-500">Please identify yourself to manage the archive.</p>
              </div>
              <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-xs">
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="p-3 text-center tracking-widest border border-gray-200 rounded focus:outline-none focus:border-black transition-colors"
                  autoFocus
                />
                <button type="submit" className="bg-black text-white py-3 text-xs uppercase font-bold tracking-widest rounded hover:bg-gray-800 transition-colors">
                  Access
                </button>
                {authError && <p className="text-red-500 text-xs text-center font-bold">{authError}</p>}
              </form>
            </div>
          ) : (
            // LOGGED IN VIEWS
            <>
              {view === 'list' ? (
                <div className="space-y-6">

                  {/* Artist Profile Image Section */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-24 h-24 rounded-full overflow-hidden border border-gray-200 bg-gray-100 flex-shrink-0">
                      <img src={artistImage} className="w-full h-full object-cover grayscale" alt="Profile" />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-sm font-bold uppercase tracking-wide mb-1">Artist Profile Image</h3>
                      <p className="text-xs text-gray-500 mb-4">This image appears in the "A Propos" section.</p>
                      <button
                        onClick={() => profileInputRef.current?.click()}
                        className="text-xs border border-gray-300 hover:border-black hover:bg-black hover:text-white px-4 py-2 rounded transition-all uppercase tracking-wide"
                      >
                        Change Photo
                      </button>
                      <input
                        ref={profileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleProfileUpload}
                      />
                    </div>
                  </div>

                  {/* Header & Add Button */}
                  <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">Inventory ({artworks.length})</h3>
                    <button
                      onClick={handleAddNew}
                      className="bg-black text-white px-6 py-2 text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors rounded-sm"
                    >
                      + Add New Art
                    </button>
                  </div>

                  {/* List */}
                  <div className="grid grid-cols-1 gap-4 mb-20">
                    {artworks.map(art => (
                      <div key={art.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex gap-4 items-center group hover:border-black/20 transition-all">
                        <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0 relative">
                          <img src={art.imageUrl} className="w-full h-full object-cover" alt="" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm truncate">{art.title}</h4>
                          <p className="text-xs text-gray-500">{art.technique} — {art.year}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleEdit(art)} className="px-3 py-1 text-xs border border-gray-200 hover:bg-gray-50 rounded">Edit</button>
                          <button onClick={() => handleDelete(art.id)} className="px-3 py-1 text-xs border border-red-100 text-red-500 hover:bg-red-50 rounded">Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 sm:relative sm:p-0 sm:border-0 sm:mt-8">
                    <button
                      onClick={onClose}
                      className="w-full py-4 bg-gray-100 text-gray-600 font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all rounded-sm"
                    >
                      Fermer le Panel
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSave} className="max-w-2xl mx-auto space-y-6">
                  <div className="flex items-center justify-between mb-6">
                    <button type="button" onClick={() => setView('list')} className="text-xs text-gray-500 hover:text-black flex items-center gap-2">
                      ← Back to List
                    </button>
                    <span className="text-xs uppercase font-bold tracking-widest text-gray-400">Editor</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold tracking-wide">Title</label>
                        <input required type="text" value={editingArtwork.title} onChange={e => setEditingArtwork({ ...editingArtwork, title: e.target.value })} className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors" placeholder="e.g. INNER GAZE" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold tracking-wide">Year</label>
                          <input required type="text" value={editingArtwork.year} onChange={e => setEditingArtwork({ ...editingArtwork, year: e.target.value })} className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold tracking-wide">Dimensions</label>
                          <input type="text" value={editingArtwork.dimensions} onChange={e => setEditingArtwork({ ...editingArtwork, dimensions: e.target.value })} className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold tracking-wide">Technique</label>
                        <input required type="text" value={editingArtwork.technique} onChange={e => setEditingArtwork({ ...editingArtwork, technique: e.target.value })} className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors" placeholder="e.g. Charcoal on Paper" />
                      </div>

                      {/* Boutique Section */}
                      <div className="space-y-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <label className="text-[10px] uppercase font-bold tracking-wide text-ink">Disponibilité Boutique</label>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={editingArtwork.isForSale}
                              onChange={e => setEditingArtwork({ ...editingArtwork, isForSale: e.target.checked })}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                            <span className="ms-3 text-xs font-bold uppercase tracking-wider text-gray-500">Mettre en vente</span>
                          </label>
                        </div>

                        {editingArtwork.isForSale && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="space-y-4 overflow-hidden"
                          >
                            <div className="space-y-1">
                              <label className="text-[10px] uppercase font-bold tracking-wide">Prix (Ariary)</label>
                              <input
                                type="number"
                                value={editingArtwork.price}
                                onChange={e => setEditingArtwork({ ...editingArtwork, price: parseFloat(e.target.value) })}
                                className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors"
                                placeholder="Ex: 500000"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] uppercase font-bold tracking-wide">Description Boutique</label>
                              <textarea
                                value={editingArtwork.description}
                                onChange={e => setEditingArtwork({ ...editingArtwork, description: e.target.value })}
                                className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors min-h-[100px]"
                                placeholder="Détails sur l'oeuvre, l'histoire, le cadre etc..."
                              />
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Image Input Section */}
                      <div className="space-y-3 pt-2 border-t border-gray-100">
                        <label className="text-[10px] uppercase font-bold tracking-wide">Artwork Image</label>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded text-xs font-bold uppercase tracking-wide transition-colors flex items-center justify-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                            Upload File
                          </button>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleFileUpload}
                          />
                        </div>

                        <div className="text-center text-[10px] text-gray-400 uppercase font-bold tracking-wider">- OR -</div>

                        <input
                          type="text"
                          value={editingArtwork.imageUrl}
                          onChange={e => handleImageChange(e.target.value)}
                          className="w-full p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-black transition-colors"
                          placeholder="Paste Image URL..."
                        />
                      </div>
                    </div>

                    {/* Preview Column */}
                    <div className="bg-gray-200 rounded-lg overflow-hidden relative aspect-square flex items-center justify-center border border-gray-300">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className={`max-w-full max-h-full object-contain ${isLoadingImage ? 'opacity-50' : 'opacity-100'} transition-opacity`} />
                      ) : (
                        <span className="text-gray-400 text-xs uppercase tracking-widest">No preview</span>
                      )}
                      {isLoadingImage && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[1px]">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                      <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded backdrop-blur-sm">
                        Ratio: {editingArtwork.aspectRatio.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex justify-end">
                    <button type="submit" className="bg-black text-white px-8 py-3 text-sm uppercase tracking-widest font-bold hover:bg-gray-800 transition-all rounded-sm">
                      Save Changes
                    </button>
                  </div>
                </form>
              )}
            </>
          )}

        </div>
      </motion.div>
    </div>
  );
};

export default AdminPanel;