import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { CAMPUS_HIGHLIGHTS } from '../lib/school';

const CATEGORIES = ['All', 'Science Wing', 'Arts Hall', 'Student Research', 'Athletics'] as const;

export function PortfolioModal({
  open,
  onClose,
  onRequestAdmission,
}: {
  open: boolean;
  onClose: () => void;
  onRequestAdmission: () => void;
}) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const visibleHighlights =
    filter === 'All'
      ? CAMPUS_HIGHLIGHTS
      : CAMPUS_HIGHLIGHTS.filter((item) => item.category === filter);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="campus-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/82 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative w-full max-w-3xl bg-[#F8FAFC] text-[#0F172A] border-t-4 border-t-[#8B1E2B] p-7 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.5)] my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close campus showcase"
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#0F172A] text-[#FBBF24] hover:bg-[#8B1E2B] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="pr-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B1E2B]">
                Samar Study Hall Facilities &amp; Student Work
              </p>
              <h3
                id="campus-modal-title"
                className="mt-2 font-display font-bold text-3xl text-[#0F172A]"
              >
                Campus &amp; Projects Showcase
              </h3>
            </div>

            {/* Interactive Campus Category Filter Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CATEGORIES.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                        : 'bg-white text-[#0F172A] border-slate-300 hover:border-[#8B1E2B]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {visibleHighlights.map((work) => (
                <article
                  key={work.id}
                  className="border border-slate-200 bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#8B1E2B] tracking-[0.08em] uppercase">
                      <span>{work.category}</span>
                      <span className="font-mono-tabular">{work.year}</span>
                    </div>
                    <h4 className="mt-2 font-display font-bold text-xl text-[#0F172A]">
                      {work.title}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-[#D97706]">
                      {work.leader} · {work.location}
                    </p>
                    <p className="mt-3 text-sm leading-[1.6] text-slate-700">{work.description}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                    Equipped With: {work.highlights}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-600">
                In-person campus tours are hosted every Tuesday and Saturday morning.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestAdmission();
                }}
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-[0.1em] bg-[#8B1E2B] text-white hover:bg-[#0F172A] hover:text-[#FBBF24] transition-colors"
              >
                Request Admission
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
