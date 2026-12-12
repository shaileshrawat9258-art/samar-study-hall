import React, { useState } from 'react';
import { BookOpenCheck, Quote, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEADERSHIP_MESSAGES, SCHOOL_IDENTITY, type LeadershipMessage } from '../lib/school';

export function AboutAndLeadershipSection() {
  const [showAnthem, setShowAnthem] = useState(false);
  const [activeMessage, setActiveMessage] = useState<LeadershipMessage | null>(null);
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});

  return (
    <section
      id="about"
      aria-labelledby="about-school-heading"
      className="relative bg-white/60 text-[#0F172A] py-20 lg:py-24 px-6 lg:px-10 border-b border-slate-200 overflow-hidden"
    >
      <div className="relative z-20 max-w-[1320px] mx-auto">
        {/* Top Asymmetric Dossier Split: Heritage Manifesto + Samarian Anthem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 border-b border-slate-200">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white/80 backdrop-blur-[3px] p-7 sm:p-9 border border-slate-200 shadow-[0_12px_32px_rgba(15,23,42,0.05)]"
          >
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B]">
              About Our Institution · Since {SCHOOL_IDENTITY.stats[0].value}
            </p>
            <h2
              id="about-school-heading"
              className="mt-2 font-display font-bold text-[#0F172A] text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)', lineHeight: 1.08 }}
            >
              2-Acre Serene, Pollution-Free Campus in Kashipur
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-[1.7] text-slate-700 max-w-2xl">
              {SCHOOL_IDENTITY.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="ssh-glow-dark-card lg:col-span-5 bg-[#0F172A]/86 backdrop-blur-[3px] text-white p-7 sm:p-8 border-t-4 border-t-[#F59E0B] shadow-[0_18px_46px_rgba(15,23,42,0.18)]"
          >
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#FBBF24]">
              Our School Ethos &amp; Heritage
            </p>
            <blockquote className="mt-3 font-display italic text-xl leading-[1.45] text-white">
              “{SCHOOL_IDENTITY.ethosStatement}”
            </blockquote>

            <div className="mt-6 pt-5 border-t border-slate-700">
              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                aria-expanded={showAnthem}
                onClick={() => setShowAnthem((prev) => !prev)}
                className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FBBF24] hover:text-white transition-colors"
              >
                <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  {showAnthem ? 'Hide Samarian School Anthem' : 'Read Samarian School Anthem'}
                </span>
              </motion.button>

              <AnimatePresence>
                {showAnthem && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-4 bg-[#8B1E2B]/55 border border-[#F59E0B]/35 font-serif italic text-sm leading-relaxed text-slate-100 space-y-1">
                      {SCHOOL_IDENTITY.anthemLines.map((line, i) =>
                        line === '' ? <div key={i} className="h-2" /> : <p key={i}>{line}</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Leadership Desks */}
        <div className="pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8B1E2B]">
                Messages From School Leadership
              </p>
              <h3 className="mt-1 font-display font-bold text-3xl text-[#0F172A]">
                President&apos;s Desk &amp; Principal&apos;s Message
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              Guiding thoughts from the leadership of {SCHOOL_IDENTITY.fullName}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {LEADERSHIP_MESSAGES.map((leader, idx) => {
              const broken = failedPortraits[leader.id];
              return (
                <motion.article
                  key={leader.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="ssh-glow-card bg-[#F8FAFC]/85 backdrop-blur-[3px] text-[#0F172A] p-7 sm:p-8 border border-slate-200 hover:border-[#F59E0B] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-5 pb-5 border-b border-slate-200">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden border-2 border-[#8B1E2B] shadow-[0_6px_18px_rgba(139,30,43,0.2)] bg-slate-900">
                        {!broken ? (
                          <img
                            src={leader.portraitUrl}
                            alt={`${leader.name}, ${leader.roleLabel}`}
                            onError={() =>
                              setFailedPortraits((prev) => ({ ...prev, [leader.id]: true }))
                            }
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#8B1E2B] text-[#FBBF24] font-display font-bold text-xl">
                            {leader.name
                              .split(' ')
                              .map((p) => p[0])
                              .slice(0, 2)
                              .join('')}
                          </div>
                        )}
                      </div>

                      <div>
                        <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#8B1E2B]">
                          {leader.roleLabel}
                        </p>
                        <h4 className="mt-1 font-display font-bold text-2xl text-[#0F172A]">
                          {leader.name}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold text-[#D97706]">
                          {leader.qualification}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-start gap-3">
                      <Quote className="w-5 h-5 text-[#8B1E2B] shrink-0 mt-1" aria-hidden="true" />
                      <p className="text-base leading-[1.65] text-slate-700 italic">
                        {leader.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-600">{leader.signOff}</span>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveMessage(leader)}
                      className="px-4 py-2 bg-[#8B1E2B] text-white text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#0F172A] hover:text-[#FBBF24] hover:shadow-[0_0_20px_rgba(245,158,11,0.45)] transition-all whitespace-nowrap shrink-0"
                    >
                      Read Full Message
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full Leadership Message Reader Modal */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leader-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/82 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative w-full max-w-2xl bg-white text-[#0F172A] p-7 sm:p-10 border-t-4 border-t-[#8B1E2B] shadow-2xl my-auto"
            >
              <button
                type="button"
                onClick={() => setActiveMessage(null)}
                aria-label="Close message"
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#0F172A] text-[#FBBF24] hover:bg-[#8B1E2B] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8B1E2B] pr-12">
                {activeMessage.roleLabel}
              </p>
              <h4
                id="leader-modal-title"
                className="mt-1 font-display font-bold text-3xl text-[#0F172A]"
              >
                {activeMessage.name}
              </h4>
              <p className="mt-1 text-xs font-semibold text-[#D97706]">
                {activeMessage.qualification}
              </p>

              <div className="mt-6 space-y-4 text-base leading-[1.75] text-slate-700">
                {activeMessage.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <p className="mt-6 pt-4 border-t border-slate-200 font-display font-bold text-base text-[#8B1E2B]">
                {activeMessage.signOff}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
