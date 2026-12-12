import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Compass, Megaphone } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_SLIDES, SCHOOL_IDENTITY, SCHOOL_NOTICES } from '../lib/school';

export function HeroSection({
  onRequestAdmission,
  onOpenVirtualTour,
  onOpenNotices,
}: {
  onRequestAdmission: () => void;
  onOpenVirtualTour: () => void;
  onOpenNotices?: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[slideIdx];
  const imgBroken = failedSlides[slide.id];
  const marqueeNotices = [...SCHOOL_NOTICES, ...SCHOOL_NOTICES];

  return (
    <section
      id="hero"
      className="relative bg-[#0F172A] text-white flex flex-col justify-between overflow-hidden"
    >
      {/* Split Asymmetric Architectural Hero Stage (distinct from flat full-bleed banner) */}
      <div className="relative z-20 w-full max-w-[1360px] mx-auto px-6 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 6 Cols: Editorial Typography, Heritage Ledger & Primary Actions */}
        <div className="lg:col-span-6 [text-shadow:0_2px_16px_rgba(15,23,42,0.9)]">
          <motion.p
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#FBBF24]"
          >
            <span>Est. {SCHOOL_IDENTITY.stats[0].value}</span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span>CBSE Affiliation {SCHOOL_IDENTITY.cbseAffiliationNo}</span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span>{SCHOOL_IDENTITY.locationShort}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 font-display font-bold text-white text-balance"
            style={{
              fontSize: 'clamp(2.35rem, 4.7vw, 4.05rem)',
              lineHeight: 1.05,
            }}
          >
            {SCHOOL_IDENTITY.fullName}
          </motion.h1>

          <motion.div
            key={slide.id}
            initial={{ opacity: 0.92, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5"
          >
            <p className="font-display italic font-semibold text-xl sm:text-2xl text-[#FBBF24]">
              {slide.headline}
            </p>
            <p className="mt-3 text-base sm:text-[18px] leading-[1.6] text-slate-100 max-w-xl">
              {slide.subtitle}
            </p>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{
                scale: 1.05,
                y: -3,
                boxShadow: '0 0 32px rgba(245, 158, 11, 0.55)',
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onRequestAdmission}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0F172A] font-bold text-xs sm:text-sm tracking-[0.08em] uppercase shadow-[0_12px_28px_rgba(245,158,11,0.34)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request Admission</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{
                scale: 1.04,
                y: -3,
                boxShadow: '0 0 28px rgba(251, 191, 36, 0.42)',
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenVirtualTour}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#F59E0B]/60 bg-[#8B1E2B]/85 hover:bg-[#8B1E2B] text-white font-bold text-xs sm:text-sm tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
              <span>360° Campus Tour</span>
            </motion.button>
          </div>
        </div>

        {/* Right 6 Cols: Sculpted Multi-Frame Showcase Window with Hover Pop & Glow */}
        <div className="lg:col-span-6">
          <motion.div
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="ssh-glow-dark-card relative bg-[#0F172A]/80 backdrop-blur-sm border-2 border-[#F59E0B]/55 p-3 shadow-[0_28px_68px_rgba(0,0,0,0.5)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0.72, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                {!imgBroken ? (
                  <img
                    src={slide.imageUrl}
                    alt={slide.headline}
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#8B1E2B] to-[#6D141F]" />
                )}
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent"
              />

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-1 bg-[#8B1E2B]/90 border border-[#F59E0B]/40 font-mono-tabular font-bold text-[#FBBF24]">
                  Campus Highlights · 0{slideIdx + 1} / 0{HERO_SLIDES.length}
                </span>
                <span className="hidden sm:inline font-semibold text-white">
                  Kundeswari Road · 2-Acre Grounds
                </span>
              </div>
            </div>

            {/* Interactive Slide Strip */}
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Slide ${idx + 1}: ${s.headline}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`h-2.5 transition-all duration-300 ${
                        active ? 'w-10 bg-[#F59E0B]' : 'w-3 bg-slate-600 hover:bg-[#FBBF24]'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Previous campus slide"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="w-9 h-9 inline-flex items-center justify-center border border-slate-700 bg-slate-900 text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Next campus slide"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="w-9 h-9 inline-flex items-center justify-center border border-slate-700 bg-slate-900 text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Academic Gold LATEST UPDATES Continuous Marquee Ticker */}
      <div className="relative z-20 bg-[#F59E0B]/95 text-[#0F172A] border-y border-[#D97706] overflow-hidden">
        <div className="max-w-[1360px] mx-auto flex items-stretch">
          <div className="bg-[#8B1E2B] text-white px-4 sm:px-5 py-2.5 flex items-center gap-2 font-bold text-xs uppercase tracking-[0.1em] whitespace-nowrap shrink-0 z-10 shadow-md">
            <Megaphone className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
            <span>Latest Updates</span>
          </div>
          <div className="flex-1 overflow-hidden py-2.5 flex items-center">
            <div className="ssh-marquee-track text-xs sm:text-[13px] font-semibold">
              {marqueeNotices.map((notice, idx) => (
                <a
                  key={`${notice.id}-${idx}`}
                  href="/notices"
                  onClick={(e) => {
                    if (onOpenNotices) {
                      e.preventDefault();
                      onOpenNotices();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 hover:underline whitespace-nowrap shrink-0"
                >
                  <span className="font-mono-tabular font-bold text-[#8B1E2B]">
                    [{notice.dateLabel}]
                  </span>
                  <span>{notice.title}</span>
                  <span className="text-[#8B1E2B]/50 pl-4" aria-hidden="true">
                    •
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Glowing 4-Stat Institutional Strip */}
      <div className="relative z-20 bg-[#F8FAFC]/78 backdrop-blur-[2px] border-b border-slate-200 py-8 px-6 lg:px-10">
        <dl className="max-w-[1320px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {SCHOOL_IDENTITY.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -7, scale: 1.03 }}
              className="ssh-glow-card bg-white/88 backdrop-blur-sm border border-slate-200 hover:border-[#F59E0B] border-t-4 border-t-[#8B1E2B] p-5 text-center shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
            >
              <dd className="font-display font-bold text-2xl sm:text-3xl text-[#8B1E2B] font-mono-tabular">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-slate-600">
                {stat.label}
              </dt>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
