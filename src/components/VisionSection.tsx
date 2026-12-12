import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { VISION_PILLARS } from '../lib/school';
import { DecoGlyph } from './DecoPatterns';

export function VisionSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  return (
    <section
      id="vision"
      className="relative bg-[#F8FAFC]/65 text-[#0F172A] overflow-hidden"
    >
      {/* Creative Layered Transition: Crimson Sanctuary -> Crisp Slate Surface */}
      <div className="relative bg-[#8B1E2B]/88 backdrop-blur-[2px] text-white pt-16 pb-36 px-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 85% at 50% 18%, rgba(245,158,11,0.18) 0%, rgba(109,20,31,0.3) 55%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              'radial-gradient(ellipse 110% 100% at 50% 100%, #F8FAFC 0%, rgba(248,250,252,0.88) 36%, rgba(245,158,11,0.14) 70%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#F8FAFC]"
        />

        <div className="relative z-20 max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
              01 · Our Educational Vision
            </p>
            <h2
              className="mt-3 font-display font-bold text-white text-balance"
              style={{ fontSize: 'clamp(2.3rem, 4.2vw, 3.5rem)', lineHeight: 1.06 }}
            >
              Education Built for Depth &amp; Character
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="font-display font-bold italic text-2xl sm:text-3xl leading-[1.3] text-[#FEF3C7]">
              “Every student deserves teachers who know their mind, challenge their reach, and guide their voice.”
            </p>
            <p className="mt-4 text-[17px] sm:text-[18px] font-medium leading-[1.6] text-slate-100">
              Founded in 2005, Samar Study Hall pairs classic seminar study with modern laboratories.
              Move your mouse pointer over any pillar below for a closer look.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Staggered Left / Right Flashcards Flanking the Centered 3D School Logo */}
      <div className="relative z-20 ssh-slate-pattern pt-8 pb-24 lg:pb-32 px-6">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-14 items-start">
          {VISION_PILLARS.map((pillar, index) => {
            const isLeft = index % 2 === 0;
            const isActive = hoveredId === pillar.id || pinnedId === pillar.id;

            return (
              <motion.article
                key={pillar.id}
                data-testid={`vision-card-${pillar.id}`}
                onMouseEnter={() => setHoveredId(pillar.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === pillar.id ? null : prev))}
                initial={{ opacity: 0, x: isLeft ? -64 : 64 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.6, delay: 0.06 * index, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10, scale: 1.025 }}
                className={`ssh-glow-card group relative overflow-hidden bg-white/88 backdrop-blur-sm border border-slate-200 hover:border-[#F59E0B] p-8 lg:p-10 min-h-[300px] flex flex-col justify-between ${
                  isLeft ? 'lg:col-span-5 lg:col-start-1' : 'lg:col-span-5 lg:col-start-8 lg:-mt-8'
                }`}
              >
                <div>
                  <div className="flex items-start gap-5">
                    <div className="w-18 h-18 shrink-0 flex items-center justify-center bg-[#0F172A] shadow-[0_8px_22px_rgba(15,23,42,0.22)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                      <DecoGlyph kind={pillar.id} stroke="#FBBF24" className="w-10 h-10" />
                    </div>
                    <div>
                      <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#8B1E2B]">
                        0{index + 1} · Pillar
                      </p>
                      <h3 className="mt-1 font-display font-bold text-[28px] lg:text-[32px] leading-[1.12] text-[#0F172A]">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-6 text-[17px] lg:text-[18px] font-medium leading-[1.58] text-slate-700">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setPinnedId((prev) => (prev === pillar.id ? null : pillar.id))}
                    className="ssh-gold-underline py-1 text-xs font-bold tracking-[0.12em] uppercase text-[#8B1E2B] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
                  >
                    Hover or select to explain
                  </button>
                </div>

                {/* Instant Compositor-Only Mouse Hover Explanation Reveal */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      data-testid={`vision-explanation-${pillar.id}`}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-[#0F172A] text-white p-8 lg:p-10 flex flex-col justify-between border-t-4 border-[#F59E0B]"
                    >
                      <div>
                        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FBBF24]">
                          {pillar.title} · Inside Samar Study Hall
                        </p>
                        <p className="mt-4 text-[17px] sm:text-[18px] font-medium leading-[1.6] text-slate-100">
                          {pillar.explanation}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPinnedId(null);
                          setHoveredId(null);
                        }}
                        className="self-start text-xs font-semibold tracking-[0.12em] uppercase text-[#FBBF24] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                      >
                        Close explanation
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
