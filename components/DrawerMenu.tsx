import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DrawerMenuProps {
  artistImage: string;
  onShopClick: () => void;
  onGalleryClick: () => void;
}

const DrawerMenu: React.FC<DrawerMenuProps> = ({ artistImage, onShopClick, onGalleryClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <button
        onClick={toggleMenu}
        className="fixed top-8 right-8 z-[60] text-xs uppercase tracking-wideplus hover:opacity-50 transition-opacity mix-blend-difference text-white cursor-pointer"
      >
        {isOpen ? 'Fermer' : 'A Propos'}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-[#0a0a0a] text-[#fafafa] z-50 overflow-y-auto"
          >
            <div className="min-h-screen flex flex-col items-center justify-start py-12 px-6 md:px-24 text-center max-w-4xl mx-auto">

              {/* Internal Navigation */}
              <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex gap-12 mb-16 border-b border-white/10 pb-6 w-full justify-center"
              >
                <button
                  onClick={() => { onGalleryClick(); setIsOpen(false); }}
                  className="text-[10px] uppercase tracking-[0.4em] text-white/60 hover:text-white transition-colors"
                >
                  Galerie
                </button>
                <button
                  onClick={() => { onShopClick(); setIsOpen(false); }}
                  className="text-[10px] uppercase tracking-[0.4em] text-white/60 hover:text-white transition-colors"
                >
                  Boutique
                </button>
              </motion.nav>

              {/* Artist Image */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-12"
              >
                <img
                  src={artistImage}
                  alt="Ponk"
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover mx-auto grayscale border border-white/20 shadow-2xl"
                />
              </motion.div>

              {/* Biography Section */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="w-full space-y-8 text-left md:text-justify text-white/80 font-light leading-relaxed mb-16"
              >
                <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest text-center text-white mb-10">
                  PONK, artiste peintre graffeur
                </h2>

                <p className="text-lg italic text-white/90">
                  « Fresquons ensemble ! », voilà la promesse de Ponk, artiste peintre et graffeur. Depuis des années, cet artiste sillonne les rues de la capitale qu’il connaît par cœur, et réalise de grandes fresques murales.
                </p>

                <p>
                  Au printemps 2021, Ponk se lance dans une tournée au sein de 6 Alliances Françaises du réseau de Madagascar. Cette tournée, soutenue par l’ambassade de France et qui vient de s’achever, a permis la réalisation de fresques collectives avec le jeune public des Alliances.
                </p>

                <h3 className="text-xl uppercase tracking-widest text-white mt-16 mb-6 border-b border-white/10 pb-2">
                  L’artiste
                </h3>

                <p>
                  Ponk, de son vrai nom Lucas Sergio Andriananja, est né en 1989 à Analavory Itasy, dans la Province d’Antananarivo. Passionné par le dessin depuis le plus jeune âge, Ponk s’exprime d’abord sur les dernières pages de ses cahiers de leçons. Il découvre rapidement les arts urbains, grâce aux talents des collectifs créés par les « grands frères » du quartier dans lequel il grandit, dans la capitale.
                </p>

                <p>
                  D’abord engagé dans des études de génie civil et d’architecture, occupant différents emplois en parallèle de ses études, Ponk décide finalement de se concentrer sur son appétence première, l’expression artistique. Au fil du temps, il affine sa pratique et se créée une place sur la scène artistique malagasy.
                </p>

                <blockquote className="border-l-2 border-white/40 pl-6 my-10 italic text-white/90 text-lg md:text-xl">
                  « Transmettre la culture et les traditions de mon pays. Dénoncer, conscientiser et sensibiliser aux réalités de Madagascar », voilà les objectifs que se donne Ponk.
                </blockquote>

                <h3 className="text-xl uppercase tracking-widest text-white mt-16 mb-6 border-b border-white/10 pb-2">
                  Sa pratique
                </h3>

                <p>
                  Ses œuvres, sensibles et détaillées, racontent l’histoire de celles et ceux qui y sont représentés : les joies et les peines, la surprise, la curiosité, la colère, la résilience… Ponk met en valeur par ses peintures ce que la Grande Île a de plus beau ; son regard, bienveillant mais réaliste, révèle aussi les défis de la société malagasy.
                </p>

                <p>
                  A travers ses grandes fresques murales en milieu urbain, l’artiste offre à ses messages une aura publique, mais il s’exprime aussi sous une forme plus intimiste par la réalisation de tableaux sur toiles. Quel que soit le support, Ponk a choisi le photoréalisme comme style de prédilection. Ce moyen lui permet de retranscrire le plus fidèlement possible les expressions de ses modèles et les détails de leurs vies, qui entourent leurs portraits.
                </p>

                <p>
                  L’outil privilégié par l’artiste, l’aérographe, est un pistolet à peinture de la taille d’un stylo. Sa spécificité est de ne pas toucher la surface lorsqu’il est en action : la peinture est projetée sur le support. Les œuvres ainsi réalisées mêlent la précision des détails et les zones de flou ; elles dégagent une impression de mouvement qui restitue la vie de leurs sujets.
                </p>

                <p>
                  Ces derniers sont des enfants, dont la vulnérabilité émeut l’artiste qui souhaite aussi souligner la force potentielle qu’ils dégagent et la promesse d’un avenir meilleur. Des aïeuls, aussi, dont les visages expriment leur résilience et regorgent de nombreux récits. Des personnages du quotidien et des scènes de vie à Madagascar, les différentes facettes de la Grande Île et ses contrastes.
                </p>
              </motion.div>

              {/* Contact Section */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-6 border-t border-white/10 pt-12 w-full max-w-xl mx-auto"
              >
                <h2 className="text-xs uppercase tracking-widest text-white/40 mb-4">Contact</h2>

                <div className="flex flex-col gap-4">
                  <a
                    href="mailto:lucasponknada@gmail.com"
                    className="text-2xl md:text-4xl hover:text-white/60 transition-colors tracking-wide"
                  >
                    lucasponknada@gmail.com
                  </a>
                  <p className="text-xl md:text-3xl font-light tracking-widest text-white/70">
                    033 17 209 61
                  </p>
                </div>
              </motion.div>

              {/* Close/Back Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                onClick={() => setIsOpen(false)}
                className="mt-24 text-[10px] uppercase tracking-wideplus text-white/40 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
              >
                Retour aux œuvres
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DrawerMenu;