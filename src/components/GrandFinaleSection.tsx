import React from 'react';
import { ArrowRight, ExternalLink, Laptop } from 'lucide-react';
import { motion } from 'motion/react';
import { SCHOOL_IDENTITY } from '../lib/school';

export function GrandFinaleSection({
  onRequestAdmission,
  onOpenShowcase,
  onOpenAcademics,
}: {
  onRequestAdmission: () => void;
  onOpenShowcase: () => void;
  onOpenAcademics?: () => void;
}) {
  return (
    <section
      id="admissions-cta"
      className="relative text-white pt-24 pb-32 lg:pt-32 lg:pb-36 px-6 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, rgba(15,23,42,0.82) 0%, rgba(91,22,34,0.84) 36%, rgba(139,30,43,0.86) 74%, rgba(109,20,31,0.86) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 58% at 50% 42%, rgba(245,158,11,0.22) 0%, rgba(139,30,43,0.12) 55%, transparent 85%)',
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={{ rotate: [45, 55, 45] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] border border-[#F59E0B]/25"
      />

      <div className="relative z-20 max-w-[1320px] mx-auto space-y-16">
        {/* Admissions Spotlight */}
        <motion.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#FBBF24] mb-4">
            Admissions &amp; Class Fees
          </p>

          <h2
            className="font-display font-bold text-white text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.1rem)', lineHeight: 1.04 }}
          >
            Begin Your Journey at Samar Study Hall
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-lg sm:text-[19px] font-medium leading-[1.6] text-slate-100">
            Review grade-by-grade admission requirements, K–12 class fee schedules, and submit your
            admission request directly online.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.button
              type="button"
              whileHover={{
                scale: 1.05,
                y: -3,
                boxShadow: '0 0 34px rgba(245, 158, 11, 0.6)',
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onRequestAdmission}
              className="w-full sm:w-auto min-h-[54px] px-10 py-4 bg-[#F59E0B] text-[#0F172A] font-display font-bold text-base tracking-[0.1em] uppercase hover:bg-[#FBBF24] shadow-[0_14px_34px_rgba(245,158,11,0.34)] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Request Admission
            </motion.button>

            <motion.button
              type="button"
              whileHover={{
                scale: 1.04,
                y: -3,
                boxShadow: '0 0 28px rgba(251, 191, 36, 0.4)',
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenShowcase}
              className="group inline-flex items-center gap-3 px-6 py-4 bg-[#0F172A]/90 text-sm sm:text-base font-bold tracking-[0.08em] uppercase text-white border border-slate-700 hover:border-[#F59E0B] hover:text-[#FBBF24] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
            >
              <span>Explore Campus &amp; Projects</span>
              <ArrowRight
                className="w-5 h-5 text-[#FBBF24] transition-transform duration-200 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </motion.div>

        {/* Official Samar Study Hall In-House ERP Showcase Card */}
        <motion.div
          initial={{ opacity: 0.15, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className="ssh-glow-dark-card bg-[#0F172A]/86 backdrop-blur-sm border border-slate-700 hover:border-[#F59E0B] p-8 sm:p-10 shadow-[0_24px_60px_rgba(15,23,42,0.4)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
              <Laptop className="w-4 h-4" aria-hidden="true" />
              <span>Digital Governance</span>
            </div>
            <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white">
              Integrated In-House School ERP
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Streamlined communication between school, parents, and students. Access fee
              schedules, attendance reports, academic notifications, and Transfer Certificate records
              online through Samar Study Hall&apos;s digital portal.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SCHOOL_IDENTITY.erpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F59E0B] text-[#0F172A] text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#FBBF24] transition-colors"
              >
                <span>Open ERP Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenAcademics}
                className="inline-flex items-center px-5 py-2.5 border border-slate-600 text-slate-200 text-xs font-bold uppercase tracking-[0.08em] hover:border-[#F59E0B] hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                CBSE SARAS 7.0 &amp; TC Registry
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#1E293B] border border-slate-700 p-6 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              CBSE Affiliation Code
            </p>
            <p className="mt-2 font-mono-tabular font-bold text-4xl sm:text-5xl text-[#FBBF24]">
              {SCHOOL_IDENTITY.cbseAffiliationNo}
            </p>
            <p className="mt-2 text-xs font-medium text-slate-300">
              U.S. Nagar, Uttarakhand · School Code {SCHOOL_IDENTITY.cbseSchoolCode}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
