import React from 'react';
import { motion } from 'framer-motion';
import { Exhibition } from '../types';
import { ARTIST_STATEMENT_PARAGRAPHS, EXHIBITIONS } from '../constants';

const CV: React.FC = () => {
  return (
    <section className="bg-ink text-paper py-24 md:py-32 relative" id="about">
      <div className="px-6 md:px-12 lg:px-24">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">

          {/* Section 1: Manifesto */}
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm uppercase tracking-wideplus text-white/40 mb-12">Manifesto</h2>
              <div className="space-y-8">
                {ARTIST_STATEMENT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index} className="text-xl md:text-2xl leading-relaxed font-light text-white/90">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Section 2: CV */}
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-sm uppercase tracking-wideplus text-white/40 mb-12">CV</h2>
              <ul className="space-y-8">
                {EXHIBITIONS.map((ex, i) => (
                  <li key={i} className="group cursor-default">
                    <div className="flex flex-col border-l border-white/10 pl-6 transition-all duration-300 group-hover:border-white/40 group-hover:pl-8">
                      <span className="text-lg font-medium tracking-wide text-white">{ex.title}</span>
                      <div className="flex gap-4 mt-2 text-sm text-white/50 tracking-wider">
                        <span>{ex.year}</span>
                        <span>—</span>
                        <span>{ex.location}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-16 pl-6">
                <a href="mailto:lucasponknada@gmail.com" className="inline-flex items-center gap-4 text-sm tracking-widest text-white/60 hover:text-white transition-colors group">
                  <span className="w-8 h-[1px] bg-white/40 group-hover:w-12 transition-all"></span>
                  CONTACT ARTIST
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Big Footer Typography */}
        <div className="mt-48 border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-end">
          <div>
            <h2 className="text-[12vw] leading-none font-bold tracking-tighter text-white mix-blend-exclusion">
              PONK.ART
            </h2>
            <h3 className="text-[4vw] leading-none font-light tracking-widest text-white/30 ml-2 -mt-2 md:-mt-4">
              COLLABORATION
            </h3>

            <div className="mt-12 flex gap-8">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/40 hover:text-white transition-colors"
              >
                ↑ Retour en haut
              </button>
            </div>
          </div>

          <div className="flex flex-col items-end text-right mt-12 md:mt-0 text-[10px] uppercase tracking-widest text-white/40">
            <a href="mailto:lucasponknada@gmail.com" className="hover:text-white transition-colors mb-1">lucasponknada@gmail.com</a>
            <span className="mb-2 block">033 17 209 61</span>
            <span>© 2026 Ponk. All rights reserved.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CV;