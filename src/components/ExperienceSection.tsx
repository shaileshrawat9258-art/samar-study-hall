import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EXPERIENCE_PANELS, nextExperienceIndex } from '../lib/school';
import { DecoGlyph, SunburstCrest } from './DecoPatterns';

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [pinnedCardId, setPinnedCardId] = useState<string | null>(null);

  const activePanel = EXPERIENCE_PANELS[activeIndex];

  const stagePalette =
    activePanel.theme === 'navy'
      ? {
          baseBg: '#0F172A',
          radialGlow: 'rgba(245, 158, 11, 0.16)',
          secondaryGlow: 'rgba(139, 30, 43, 0.22)',
        }
      : activePanel.theme === 'emerald'
        ? {
            baseBg: '#8B1E2B',
            radialGlow: 'rgba(245, 158, 11, 0.2)',
            secondaryGlow: 'rgba(15, 23, 42, 0.38)',
          }
        : {
            baseBg: '#6D141F',
            radialGlow: 'rgba(245, 158, 11, 0.22)',
            secondaryGlow: 'rgba(15, 23, 42, 0.4)',
          };

  const handleStep = (direction: 1 | -1) => {
    setActiveIndex((prev) => nextExperienceIndex(prev, direction, EXPERIENCE_PANELS.length));
    setHoveredCardId(null);
    setPinnedCardId(null);
  };

  return (
    <section
      id="experience"
      className="relative bg-[#F8FAFC]/65 text-[#0F172A] pt-10"
    >
      <div className="relative z-20 max-w-[1320px] mx-auto px-6 lg:px-12 pb-12">
        {/* Bold Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B] mb-3">
            02 · Life at Samar Study Hall
          </p>
          <h2
            className="font-display font-bold text-[#0F172A] text-balance"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.75rem)', lineHeight: 1.06 }}
          >
            The Student Experience
          </h2>
          <p className="mt-4 text-[18px] sm:text-[20px] font-medium leading-[1.55] text-slate-700">
            Explore academics, campus arts, and student support. Move your mouse pointer onto any
            flashcard below to view its full explanation.
          </p>
        </motion.div>

        {/* Bold Carousel Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="School experience chapters"
            className="flex flex-wrap items-center gap-3"
          >
            {EXPERIENCE_PANELS.map((panel, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={panel.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setHoveredCardId(null);
                    setPinnedCardId(null);
                  }}
                  className={`relative min-h-[48px] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase border transition-all whitespace-nowrap shrink-0 hover:shadow-[0_0_20px_rgba(245,158,11,0.36)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E2B] ${
                    selected
                      ? 'text-white border-[#8B1E2B] shadow-[0_8px_22px_rgba(139,30,43,0.22)]'
                      : 'bg-white/90 text-[#0F172A] border-slate-200 hover:border-[#8B1E2B]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="experience-chapter-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#8B1E2B]"
                    />
                  )}
                  <span className="relative z-10">
                    {panel.roman}. {panel.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleStep(-1)}
              aria-label="Previous experience chapter"
              className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center bg-[#0F172A] text-[#FBBF24] hover:bg-[#8B1E2B] hover:text-white hover:shadow-[0_0_20px_rgba(245,158,11,0.45)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleStep(1)}
              aria-label="Next experience chapter"
              className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center bg-[#0F172A] text-[#FBBF24] hover:bg-[#8B1E2B] hover:text-white hover:shadow-[0_0_20px_rgba(245,158,11,0.45)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Architectural Stage with Sculpted Top & Bottom Thresholds */}
      <div
        data-testid={`experience-panel-${activePanel.id}`}
        className="relative w-full text-white transition-colors duration-700 overflow-hidden"
        style={{ backgroundColor: `${stagePalette.baseBg}D8` }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36"
          style={{
            background:
              'radial-gradient(ellipse 100% 95% at 50% 0%, #F8FAFC 0%, rgba(248,250,252,0.75) 28%, rgba(245,158,11,0.16) 62%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F8FAFC] to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${stagePalette.radialGlow} 0%, ${stagePalette.secondaryGlow} 48%, transparent 80%)`,
          }}
        />

        <div className="relative z-20 max-w-[1320px] mx-auto px-6 pt-28 pb-32 sm:px-10 lg:px-12 lg:pt-32 lg:pb-40">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10">
            <div>
              <span className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
                Chapter {activePanel.roman} · {activePanel.label}
              </span>
              <p className="mt-2 font-display font-bold italic text-2xl sm:text-3xl text-white">
                {activePanel.tagline}
              </p>
            </div>
            <span className="font-mono-tabular text-sm font-semibold tracking-[0.14em] uppercase text-[#FBBF24]">
              0{activeIndex + 1} / 0{EXPERIENCE_PANELS.length}
            </span>
          </div>

          {/* Staggered Left / Right Flashcards Flanking the Centered 3D School Crest */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePanel.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-12 items-start"
            >
              {activePanel.cards.map((card, cardIdx) => {
                const isLeft = cardIdx % 2 === 0;
                const isExplained = hoveredCardId === card.id || pinnedCardId === card.id;

                return (
                  <motion.article
                    key={card.id}
                    data-testid={`experience-card-${card.id}`}
                    onMouseEnter={() => setHoveredCardId(card.id)}
                    onMouseLeave={() =>
                      setHoveredCardId((prev) => (prev === card.id ? null : prev))
                    }
                    initial={{ opacity: 0, x: isLeft ? -70 : 70 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: cardIdx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -10, scale: 1.025 }}
                    className={`ssh-glow-dark-card group relative overflow-hidden bg-white/92 backdrop-blur-sm text-[#0F172A] p-9 lg:p-11 min-h-[370px] flex flex-col justify-between border-t-4 border-t-[#8B1E2B] ${
                      isLeft
                        ? 'lg:col-span-5 lg:col-start-1'
                        : 'lg:col-span-5 lg:col-start-8 lg:-mt-10'
                    }`}
                  >
                    <div>
                      <div className="relative h-12 mb-5 flex items-center justify-center overflow-hidden">
                        <SunburstCrest
                          strokeColor="#D97706"
                          className="w-52 h-auto opacity-85"
                        />
                      </div>

                      <div className="w-20 h-20 mx-auto bg-[#0F172A] flex items-center justify-center shadow-[0_10px_24px_rgba(15,23,42,0.25)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                        <DecoGlyph kind={card.iconKey} stroke="#FBBF24" className="w-11 h-11" />
                      </div>

                      <h3 className="mt-6 font-display font-bold text-[28px] lg:text-[32px] leading-[1.12] text-center text-[#0F172A]">
                        {card.title}
                      </h3>

                      <p className="mt-4 text-[17px] lg:text-[18px] font-medium leading-[1.55] text-center text-slate-700">
                        {card.summary}
                      </p>
                    </div>

                    <div className="mt-7 flex justify-center">
                      <button
                        type="button"
                        aria-expanded={isExplained}
                        onClick={() =>
                          setPinnedCardId((prev) => (prev === card.id ? null : card.id))
                        }
                        className="ssh-gold-underline py-1.5 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#8B1E2B] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
                      >
                        Learn more
                      </button>
                    </div>

                    {/* Instant Compositor-Only Mouse Hover Explanation Overlay */}
                    <AnimatePresence>
                      {isExplained && (
                        <motion.div
                          data-testid={`experience-explanation-${card.id}`}
                          initial={{ opacity: 0, y: 28 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0 bg-[#0F172A] text-white p-9 lg:p-11 flex flex-col justify-between border-t-4 border-[#F59E0B]"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#FBBF24]">
                                {activePanel.label}
                              </span>
                              <div className="w-10 h-10 bg-[#8B1E2B] flex items-center justify-center">
                                <DecoGlyph kind={card.iconKey} stroke="#FBBF24" className="w-6 h-6" />
                              </div>
                            </div>
                            <h4 className="mt-5 font-display font-bold text-2xl sm:text-3xl text-white">
                              {card.title}
                            </h4>
                            <p className="mt-5 text-[17px] sm:text-[18px] font-medium leading-[1.6] text-slate-200">
                              {card.expandedDetail}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPinnedCardId(null);
                              setHoveredCardId(null);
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
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Atmospheric Exit Veil into People Directory */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              'radial-gradient(ellipse 105% 100% at 50% 100%, #F8FAFC 0%, rgba(248,250,252,0.85) 32%, rgba(245,158,11,0.16) 64%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#F8FAFC]"
        />
      </div>
    </section>
  );
}
