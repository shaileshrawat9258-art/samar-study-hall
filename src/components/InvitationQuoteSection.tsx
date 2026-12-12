import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SCHOOL_STORIES } from '../lib/school';
import { SunburstCrest } from './DecoPatterns';

export function InvitationQuoteSection() {
  const [storyIdx, setStoryIdx] = useState(0);
  const activeStory = SCHOOL_STORIES[storyIdx];

  return (
    <section
      id="stories"
      className="relative bg-[#0F172A]/82 text-white pt-20 pb-36 lg:pt-28 lg:pb-40 px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] max-w-none opacity-45">
        <SunburstCrest strokeColor="#F59E0B" className="w-full h-auto" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -5 }}
        className="ssh-glow-dark-card relative z-20 max-w-4xl mx-auto text-center bg-[#0F172A]/82 backdrop-blur-md px-6 py-12 sm:px-12 sm:py-16 border-t-4 border-t-[#8B1E2B] border border-slate-700/70 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
      >
        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24] mb-8">
          04 · Stories of Samar Study Hall
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStory.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="font-display font-bold italic text-2xl sm:text-4xl lg:text-[40px] leading-[1.28] text-[#FEF3C7] text-balance">
              “{activeStory.quote}”
            </blockquote>

            <div className="mt-10 flex items-center justify-center gap-4" aria-hidden="true">
              <span className="h-px w-14 bg-[#8B1E2B]" />
              <span className="w-3 h-3 rotate-45 bg-[#F59E0B]" />
              <span className="h-px w-14 bg-[#8B1E2B]" />
            </div>

            <p className="mt-7 font-display font-bold text-2xl text-white">
              {activeStory.author}
            </p>
            <p className="mt-1.5 text-base font-medium text-slate-300">{activeStory.role}</p>
            <p className="mt-2 font-mono-tabular text-xs sm:text-sm tracking-[0.14em] uppercase text-[#FBBF24]">
              {activeStory.categoryLabel}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Interactive Story Switcher */}
        <div
          role="tablist"
          aria-label="School community stories"
          className="mt-10 flex items-center justify-center gap-3"
        >
          {SCHOOL_STORIES.map((item, idx) => {
            const active = idx === storyIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStoryIdx(idx)}
                className={`relative min-w-[48px] min-h-[48px] px-4 text-sm font-mono-tabular font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                  active
                    ? 'bg-[#8B1E2B] text-[#FBBF24] border border-[#F59E0B] scale-105'
                    : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                }`}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
