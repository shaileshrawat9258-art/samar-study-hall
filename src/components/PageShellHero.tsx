import React from 'react';
import { ArrowLeft, ArrowRight, Compass, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DEDICATED_SCHOOL_DIRECTORY,
  SCHOOL_PAGE_META,
  type SchoolPageId,
} from '../lib/school';

interface PageShellHeroProps {
  pageId: SchoolPageId;
  onBackHome: () => void;
  onNavigatePage: (pageId: SchoolPageId) => void;
}

export function PageShellHero({
  pageId,
  onBackHome,
  onNavigatePage,
}: PageShellHeroProps) {
  const meta = SCHOOL_PAGE_META[pageId];

  return (
    <section
      data-testid={`dedicated-page-banner-${pageId}`}
      className="relative bg-[#0F172A] text-white py-14 sm:py-16 px-6 lg:px-10 border-b-4 border-b-[#F59E0B] overflow-hidden"
    >
      {/* Subtle Architectural Crimson-Gold Diagonal Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 82% 20%, rgba(139,30,43,0.42) 0%, rgba(245,158,11,0.1) 42%, transparent 72%)',
        }}
      />

      <div className="relative z-20 max-w-[1320px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <motion.button
            type="button"
            data-testid="page-back-home"
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to School Home</span>
          </motion.button>

          <div className="flex flex-wrap items-center gap-2.5">
            {pageId !== 'virtual-tour' && (
              <button
                type="button"
                onClick={() => onNavigatePage('virtual-tour')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-700 hover:border-[#F59E0B] text-xs font-bold uppercase tracking-[0.08em] text-slate-200 hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>360° Tour</span>
              </button>
            )}
            {pageId !== 'admissions' && (
              <button
                type="button"
                onClick={() => onNavigatePage('admissions')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0F172A] text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Request Admission</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end [text-shadow:0_2px_18px_rgba(15,23,42,0.96)]"
        >
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
              {meta.code} · {meta.eyebrow}
            </p>
            <h1
              className="mt-2 font-display font-bold text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.3rem)', lineHeight: 1.08 }}
            >
              {meta.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
              {meta.description}
            </p>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="inline-block bg-[#8B1E2B]/92 backdrop-blur-sm border border-[#F59E0B]/60 px-6 py-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                Dedicated Section
              </p>
              <p className="mt-0.5 font-display font-bold text-lg text-white">
                {meta.highlightMetric}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Dedicated Sub-Page Switcher Strip */}
        <div
          aria-label="Dedicated school pages"
          className="mt-8 pt-5 border-t border-slate-800 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {DEDICATED_SCHOOL_DIRECTORY.map((item) => {
            const active = item.id === pageId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigatePage(item.id)}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F59E0B] text-[#0F172A] border-[#F59E0B]'
                    : 'bg-slate-900/70 text-slate-300 border-slate-700 hover:border-[#F59E0B] hover:text-[#FBBF24]'
                }`}
              >
                {item.code} · {item.ctaLabel}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
