import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Artwork } from '../types';

interface ShopProps {
    artworks: Artwork[];
    onBackClick: () => void;
}

const Shop: React.FC<ShopProps> = ({ artworks, onBackClick }) => {
    const shopItems = artworks.filter(art => art.isForSale);
    const [selectedItem, setSelectedItem] = useState<Artwork | null>(null);

    const formatPrice = (price?: number) => {
        if (!price) return 'Sur demande';
        return new Intl.NumberFormat('fr-MG', {
            style: 'currency',
            currency: 'MGA',
            minimumFractionDigits: 0
        }).format(price).replace('MGA', 'Ar');
    };

    return (
        <section id="boutique" className="py-24 px-6 md:px-12 bg-white min-h-screen relative">
            <div className="max-w-7xl mx-auto">
                <header className="mb-20 text-center relative">
                    <button
                        onClick={onBackClick}
                        className="absolute left-0 top-0 text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors flex items-center gap-2 group"
                    >
                        <span className="text-lg transition-transform group-hover:-translate-x-1">←</span> Retour
                    </button>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold uppercase tracking-[0.2em] text-ink"
                    >
                        Boutique
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-6 text-gray-500 uppercase tracking-widest text-xs"
                    >
                        Œuvres originales disponibles à l'acquisition
                    </motion.p>
                </header>

                {shopItems.length === 0 ? (
                    <div className="text-center py-40 border border-dashed border-gray-200 rounded-lg">
                        <p className="text-gray-400 uppercase tracking-widest text-sm">Aucune œuvre disponible pour le moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
                        {shopItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group cursor-pointer"
                                onClick={() => setSelectedItem(item)}
                            >
                                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-6 group-hover:shadow-2xl transition-all duration-700">
                                    <motion.img
                                        src={item.imageUrl}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                    {/* Security Shield */}
                                    <div
                                        className="absolute inset-0 z-10 select-none"
                                        onContextMenu={(e) => e.preventDefault()}
                                        onDragStart={(e) => e.preventDefault()}
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/60 to-transparent">
                                        <button className="w-full py-3 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors duration-300">
                                            Voir Détails
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="text-lg font-bold uppercase tracking-wider text-ink">{item.title}</h3>
                                        <span className="text-sm font-light text-gray-600 italic">{item.year}</span>
                                    </div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">{item.technique}</p>
                                    <div className="pt-4 flex justify-between items-center border-t border-gray-100">
                                        <span className="text-lg font-bold tracking-tighter text-ink">{formatPrice(item.price)}</span>
                                        <span className="text-[10px] uppercase tracking-widest text-gray-400">{item.dimensions}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Product Detail Modal */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-12"
                    >
                        <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSelectedItem(null)} />

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="relative bg-white w-full max-w-6xl h-full md:h-auto md:max-h-[90vh] overflow-hidden md:rounded-sm shadow-2xl flex flex-col md:flex-row"
                        >
                            {/* Close Button Mobile & Desktop */}
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center bg-black/20 hover:bg-black/40 md:bg-white/20 md:hover:bg-white/40 backdrop-blur rounded-full transition-colors"
                            >
                                <svg className="w-6 h-6 text-white md:text-ink md:group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            {/* Image Section */}
                            <div className="w-full md:w-[60%] bg-gray-100 flex items-center justify-center overflow-hidden h-[50vh] md:h-auto relative">
                                <img
                                    src={selectedItem.imageUrl}
                                    alt={selectedItem.title}
                                    className="w-full h-full object-cover md:object-contain relative z-0"
                                />
                                {/* Security Shield */}
                                <div
                                    className="absolute inset-0 z-10 select-none"
                                    onContextMenu={(e) => e.preventDefault()}
                                    onDragStart={(e) => e.preventDefault()}
                                />
                            </div>

                            {/* Info Section */}
                            <div className="w-full md:w-[40%] p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
                                <div className="mb-12">
                                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-400 mb-4 block">Authentic Artwork</span>
                                    <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-widest text-ink mb-2">
                                        {selectedItem.title}
                                    </h2>
                                    <p className="text-gray-500 font-light italic mb-8">{selectedItem.technique}, {selectedItem.year}</p>

                                    <div className="space-y-6 text-gray-700 font-light leading-relaxed">
                                        <p className="text-sm">
                                            {selectedItem.description || "Une pièce unique réalisée avec passion par PONK. Chaque détail a été travaillé pour capturer l'essence et l'émotion du sujet dans un style photoréaliste saisissant."}
                                        </p>
                                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                                            <div>
                                                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-1">Dimensions</span>
                                                <span className="text-sm">{selectedItem.dimensions}</span>
                                            </div>
                                            <div>
                                                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-1">Technique</span>
                                                <span className="text-sm">{selectedItem.technique}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto space-y-6">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400">Prix de l'œuvre</span>
                                        <span className="text-3xl font-bold tracking-tighter">{formatPrice(selectedItem.price)}</span>
                                    </div>

                                    <button
                                        onClick={() => {
                                            const subject = encodeURIComponent(`DEMANDE D'ACQUISITION : ${selectedItem.title.toUpperCase()}`);
                                            const body = encodeURIComponent(
                                                `Bonjour PONK,\n\nJe souhaite acquerir l'oeuvre suivante :\n\n- Titre : ${selectedItem.title}\n- Prix : ${formatPrice(selectedItem.price)}\n- Technique : ${selectedItem.technique}\n\nVeuillez m'informer des modalites de paiement et de livraison.\n\nMerci.`
                                            );
                                            window.open(`mailto:lucasponknada@gmail.com?subject=${subject}&body=${body}`, '_self');
                                        }}
                                        className="block w-full text-center py-4 bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gray-800 transition-all duration-300 transform active:scale-[0.98] cursor-pointer"
                                    >
                                        Acquérir cette œuvre
                                    </button>
                                    <p className="text-[9px] text-center text-gray-400 uppercase tracking-widest">
                                        Livraison sécurisée disponible • Certificat d'authenticité inclus
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Shop;
