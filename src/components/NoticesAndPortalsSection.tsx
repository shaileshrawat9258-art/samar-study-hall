import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';
import {
  CALENDAR_MILESTONES,
  SCHOOL_IDENTITY,
  SCHOOL_NOTICES,
  filterNotices,
  type NoticeCategory,
} from '../lib/school';

const NOTICE_FILTERS: readonly ('All' | NoticeCategory)[] = [
  'All',
  'Date Sheet',
  'Circular',
  'Compliance',
];

export function NoticesAndPortalsSection({
  onRequestAdmission,
  onJumpToDisclosure,
  onJumpToTC,
}: {
  onRequestAdmission: () => void;
  onJumpToDisclosure: () => void;
  onJumpToTC: () => void;
}) {
  const [noticeFilter, setNoticeFilter] = useState<'All' | NoticeCategory>('All');
  const visibleNotices = filterNotices(SCHOOL_NOTICES, noticeFilter);

  return (
    <section
      id="notices"
      aria-labelledby="notices-heading"
      className="relative bg-[#F8FAFC]/65 text-[#0F172A] py-16 lg:py-20 px-6 lg:px-10 border-b border-slate-200"
    >
      <div className="relative z-20 max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-9 items-start">
        {/* Left 7 Cols: Official Notices & Exam Date Sheets */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-white/82 backdrop-blur-[3px] border border-slate-200 p-6 sm:p-8 shadow-[0_14px_38px_rgba(15,23,42,0.06)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#8B1E2B]">
                <Megaphone className="w-4 h-4" aria-hidden="true" />
                <span>Latest Circulars &amp; Date Sheets</span>
              </p>
              <h2
                id="notices-heading"
                className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0F172A]"
              >
                Notices &amp; Examination Updates
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter school notices">
              {NOTICE_FILTERS.map((cat) => {
                const active = noticeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setNoticeFilter(cat)}
                    className={`relative px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] border transition-all whitespace-nowrap shrink-0 hover:shadow-[0_0_16px_rgba(245,158,11,0.35)] ${
                      active
                        ? 'text-white border-[#8B1E2B]'
                        : 'bg-slate-50/90 text-slate-700 border-slate-200 hover:border-[#8B1E2B] hover:text-[#8B1E2B]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="notice-filter-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 bg-[#8B1E2B]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-4 space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
            {visibleNotices.map((notice, idx) => (
              <motion.li
                key={notice.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="ssh-glow-card p-4 bg-white/85 border border-slate-200 hover:border-[#F59E0B] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular font-semibold">
                    <span className="text-[#8B1E2B]">{notice.dateLabel}</span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="uppercase tracking-[0.08em] text-[#D97706]">
                      {notice.category}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display font-bold text-lg text-[#0F172A]">
                    {notice.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{notice.summary}</p>
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#8B1E2B] whitespace-nowrap shrink-0">
                  {notice.hasDocument ? 'Official Notice' : 'Campus Circular'}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right 5 Cols: Quick Campus Portals + Upcoming Calendar */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          <div className="bg-[#0F172A]/86 backdrop-blur-[3px] text-white p-6 sm:p-8 border border-slate-800 shadow-[0_14px_38px_rgba(15,23,42,0.18)]">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#FBBF24]">
              Digital Campus Gateways
            </p>
            <h3 className="mt-1 font-display font-bold text-2xl text-white">
              Quick School Portals
            </h3>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <motion.button
                type="button"
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRequestAdmission}
                className="ssh-glow-dark-card text-left p-4 bg-[#8B1E2B]/90 border border-[#F59E0B]/50 hover:border-[#FBBF24] group"
              >
                <div className="flex items-center justify-between text-[#FBBF24]">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-display font-bold text-base text-white">
                  Admissions &amp; Fees
                </p>
                <p className="mt-0.5 text-xs text-slate-200">Apply online &amp; fee plan</p>
              </motion.button>

              <motion.a
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={SCHOOL_IDENTITY.erpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ssh-glow-dark-card text-left p-4 bg-slate-800/85 border border-slate-700 hover:border-[#F59E0B] group"
              >
                <div className="flex items-center justify-between text-[#FBBF24]">
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-display font-bold text-base text-white">
                  In-House ERP Portal
                </p>
                <p className="mt-0.5 text-xs text-slate-300">Student &amp; parent login</p>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onJumpToTC}
                className="ssh-glow-dark-card text-left p-4 bg-slate-800/85 border border-slate-700 hover:border-[#F59E0B] group"
              >
                <div className="flex items-center justify-between text-[#FBBF24]">
                  <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-display font-bold text-base text-white">
                  TC Verification
                </p>
                <p className="mt-0.5 text-xs text-slate-300">Search issued TCs online</p>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onJumpToDisclosure}
                className="ssh-glow-dark-card text-left p-4 bg-slate-800/85 border border-slate-700 hover:border-[#F59E0B] group"
              >
                <div className="flex items-center justify-between text-[#FBBF24]">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-display font-bold text-base text-white">
                  CBSE SARAS 7.0
                </p>
                <p className="mt-0.5 text-xs text-slate-300">Mandatory disclosure</p>
              </motion.button>
            </div>
          </div>

          <div className="bg-white/82 backdrop-blur-[3px] border border-slate-200 p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)]">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#8B1E2B]">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>Upcoming Academic Milestones</span>
            </p>
            <div className="mt-4 space-y-3">
              {CALENDAR_MILESTONES.map((ev) => (
                <motion.div
                  key={ev.id}
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="ssh-glow-card flex items-start gap-3.5 p-3 bg-white/85 border border-slate-100 hover:border-[#F59E0B]"
                >
                  <span className="px-2.5 py-1.5 bg-[#8B1E2B] text-[#FBBF24] font-mono-tabular text-xs font-bold uppercase shrink-0">
                    {ev.dateBadge}
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-base text-[#0F172A] leading-snug">
                      {ev.title}
                    </h4>
                    <p className="text-xs text-[#8B1E2B] font-semibold mt-0.5">{ev.timeAndVenue}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{ev.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
