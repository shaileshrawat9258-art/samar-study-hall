import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Building2,
  Clock,
  FileCheck2,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BOARD_TOPPERS_X,
  BOARD_TOPPERS_XII,
  CBSE_MANDATORY_DISCLOSURE,
  SCHEDULE_AND_UNIFORM,
  SCHOOL_FACILITIES,
  SPORTS_SHINING_STARS,
  TC_GUIDELINES,
  searchTransferCertificates,
} from '../lib/school';

export type PortalTabId =
  | 'academics'
  | 'facilities'
  | 'schedule'
  | 'achievements'
  | 'cbse'
  | 'tc';

const PORTAL_TABS: readonly { id: PortalTabId; label: string }[] = [
  { id: 'academics', label: 'Academics & Curriculum' },
  { id: 'facilities', label: 'Facilities (9,105 Sq. M.)' },
  { id: 'schedule', label: 'Schedule & Uniform' },
  { id: 'achievements', label: 'Achievements & Toppers' },
  { id: 'cbse', label: 'CBSE SARAS 7.0' },
  { id: 'tc', label: 'TC Verification' },
];

export function AcademicsAndDisclosureSection({
  activeTab,
  onTabChange,
}: {
  activeTab: PortalTabId;
  onTabChange: (tab: PortalTabId) => void;
}) {
  const [tcSearchBy, setTcSearchBy] = useState<'admissionNo' | 'candidateName'>('admissionNo');
  const [tcQuery, setTcQuery] = useState('');
  const [tcSearched, setTcSearched] = useState(false);

  const tcMatches = searchTransferCertificates(tcQuery, tcSearchBy);

  const handleTcSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTcSearched(true);
  };

  return (
    <section
      id="academics-portal"
      aria-labelledby="academics-portal-heading"
      className="relative bg-[#0F172A]/80 text-white py-20 lg:py-24 px-6 lg:px-10 overflow-hidden"
    >
      <div className="relative z-20 max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
            Institutional Directory &amp; CBSE Transparency
          </p>
          <h2
            id="academics-portal-heading"
            className="mt-2 font-display font-bold text-white text-balance"
            style={{ fontSize: 'clamp(2.15rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
          >
            Academics, Facilities, Mandatory Disclosure &amp; TC Portal
          </h2>
          <p className="mt-4 text-base sm:text-[18px] text-slate-300 leading-[1.6]">
            Select any section below to inspect Senior Secondary CBSE streams, school timings,
            uniform code, board toppers, CBSE SARAS 7.0 documents, or verify a Transfer Certificate.
          </p>
        </motion.div>

        {/* Glowing Portal Tab Selector with Spring Background */}
        <div
          role="tablist"
          aria-label="School information sections"
          className="mt-8 flex flex-wrap gap-2.5 border-b border-slate-700 pb-5"
        >
          {PORTAL_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`portal-tab-${tab.id}`}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onTabChange(tab.id)}
                className={`relative min-h-[44px] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] border transition-all whitespace-nowrap shrink-0 hover:shadow-[0_0_22px_rgba(245,158,11,0.45)] ${
                  active
                    ? 'text-[#0F172A] border-[#F59E0B]'
                    : 'bg-slate-800/85 text-slate-200 border-slate-700 hover:border-[#F59E0B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="academics-portal-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-[#F59E0B]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Portal Panel */}
        <div className="mt-8" data-testid={`portal-panel-${activeTab}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26 }}
            >
              {activeTab === 'academics' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <motion.div
                    whileHover={{ y: -6, scale: 1.01 }}
                    className="ssh-glow-dark-card lg:col-span-5 bg-[#8B1E2B]/88 backdrop-blur-sm p-7 sm:p-8 border border-[#F59E0B]/45"
                  >
                    <div className="flex items-center gap-2.5 text-[#FBBF24]">
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.16em]">
                        NEP 2020 &amp; CBSE Framework
                      </span>
                    </div>
                    <h3 className="mt-3 font-display font-bold text-2xl text-white">
                      Curriculum &amp; Senior Secondary Streams
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-[1.68] text-slate-100">
                      {SCHEDULE_AND_UNIFORM.streams}
                    </p>
                    <div className="mt-6 pt-5 border-t border-white/20">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                        Prescribed Textbooks (Session 2026–27)
                      </p>
                      <p className="mt-2 text-sm text-slate-200">
                        Strictly aligned with NCERT prescribed textbooks and CBSE syllabus norms from
                        Pravesh Vatika (Pre-Primary) through Class XII.
                      </p>
                    </div>
                  </motion.div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {[
                      {
                        pillar: 'Students · Involve & Correlate',
                        title: 'Project-Based Interdisciplinary Study',
                        body: 'Learning extends beyond textbooks through experiential science, craft, painting, drama, instrumental/vocal music, dance, and rangoli.',
                      },
                      {
                        pillar: 'Teachers · Sharp Skills',
                        title: 'Dialogic Mentorship & Workshops',
                        body: 'Regular teacher capacity workshops and seminars ensure educators guide curiosity with Vision, Passion, Integrity, Connectivity, and Intelligence.',
                      },
                      {
                        pillar: 'Parents · Engage',
                        title: 'Home–School Camaraderie',
                        body: 'Sustained communication, term PTMs, and feedback form the backbone of high academic standards at Samar Study Hall.',
                      },
                    ].map((item) => (
                      <motion.article
                        key={item.title}
                        whileHover={{ y: -7, scale: 1.02 }}
                        className="ssh-glow-card bg-white/88 backdrop-blur-sm text-[#0F172A] p-6 border-t-4 border-t-[#8B1E2B] hover:border-[#F59E0B] flex flex-col justify-between"
                      >
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B1E2B]">
                            {item.pillar}
                          </p>
                          <h4 className="mt-2 font-display font-bold text-xl text-[#0F172A]">
                            {item.title}
                          </h4>
                          <p className="mt-3 text-sm leading-[1.6] text-slate-700">{item.body}</p>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'facilities' && (
                <div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8 bg-[#8B1E2B]/88 backdrop-blur-sm p-5 border border-[#F59E0B]/40">
                    {[
                      { v: '9,105 Sq. M.', k: 'Total Campus Area' },
                      { v: '42 Classrooms', k: '500 Sq. Ft. Each' },
                      { v: '06 Labs', k: 'Phy, Chem, Bio, CS, Math, AI' },
                      { v: '100 Mbps', k: 'High-Speed Fiber' },
                      { v: '36 Units', k: 'Girls & Boys Restrooms' },
                    ].map((m) => (
                      <div key={m.k} className="text-center sm:text-left">
                        <p className="font-display font-bold text-xl text-[#FBBF24] font-mono-tabular">
                          {m.v}
                        </p>
                        <p className="text-xs text-slate-100 uppercase tracking-[0.08em] mt-0.5">
                          {m.k}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {SCHOOL_FACILITIES.map((fac) => (
                      <motion.article
                        key={fac.id}
                        whileHover={{ y: -7, scale: 1.02 }}
                        className="ssh-glow-card group bg-white/88 backdrop-blur-sm text-[#0F172A] p-6 border border-slate-200 hover:border-[#F59E0B]"
                      >
                        <div className="flex items-center gap-2 text-[#8B1E2B] text-xs font-bold uppercase tracking-[0.12em]">
                          <Building2
                            className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform"
                            aria-hidden="true"
                          />
                          <span>{fac.kicker}</span>
                        </div>
                        <h3 className="mt-2 font-display font-bold text-lg text-[#0F172A]">
                          {fac.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-[1.58] text-slate-700">
                          {fac.summary}
                        </p>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'schedule' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="ssh-glow-card lg:col-span-5 bg-white/88 backdrop-blur-sm text-[#0F172A] p-7 border-t-4 border-t-[#8B1E2B] space-y-6"
                  >
                    <div>
                      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2B]">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        <span>School Schedule &amp; Office Hours</span>
                      </p>
                      <h3 className="mt-2 font-display font-bold text-2xl text-[#0F172A]">
                        Summer &amp; Winter Bell Timings
                      </h3>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0F172A]">
                        Monday – Saturday (Summer Schedule)
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                        {SCHEDULE_AND_UNIFORM.summerTiming.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-200">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0F172A]">
                        Monday – Saturday (Winter Schedule)
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                        {SCHEDULE_AND_UNIFORM.winterTiming.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-[#8B1E2B] text-white text-xs space-y-1.5 leading-relaxed">
                      <p className="font-bold text-[#FBBF24] uppercase tracking-[0.1em]">
                        Administrative &amp; Principal Visiting Hours
                      </p>
                      <p>{SCHEDULE_AND_UNIFORM.officeHours.timing}</p>
                      <p>Principal Meeting: {SCHEDULE_AND_UNIFORM.officeHours.principalHours}</p>
                      <p>{SCHEDULE_AND_UNIFORM.mondayNote}</p>
                    </div>
                  </motion.div>

                  <div className="lg:col-span-7 grid grid-cols-1 gap-5">
                    {SCHEDULE_AND_UNIFORM.uniforms.map((u) => (
                      <motion.article
                        key={u.title}
                        whileHover={{ y: -5, scale: 1.01 }}
                        className="ssh-glow-dark-card bg-slate-800/85 backdrop-blur-sm border border-slate-700 hover:border-[#F59E0B] p-6"
                      >
                        <h4 className="font-display font-bold text-xl text-[#FBBF24]">
                          {u.title}
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-200 list-disc pl-5">
                          {u.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="ssh-glow-card lg:col-span-4 bg-white/88 backdrop-blur-sm text-[#0F172A] p-6 border-t-4 border-t-[#8B1E2B]"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2B]">
                      100% CBSE Pass Record
                    </p>
                    <h3 className="mt-1 font-display font-bold text-2xl text-[#0F172A]">
                      Class XII Board Toppers
                    </h3>
                    <ul className="mt-4 divide-y divide-slate-100 text-sm">
                      {BOARD_TOPPERS_XII.map((t) => (
                        <li
                          key={t.name + t.session}
                          className="py-2.5 flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-bold text-[#0F172A]">{t.name}</p>
                            <p className="text-xs text-slate-500">Session {t.session}</p>
                          </div>
                          <span className="font-mono-tabular font-bold text-[#8B1E2B]">
                            {t.score}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -6 }}
                    className="ssh-glow-card lg:col-span-4 bg-white/88 backdrop-blur-sm text-[#0F172A] p-6 border-t-4 border-t-[#F59E0B]"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D97706]">
                      Secondary Scholars
                    </p>
                    <h3 className="mt-1 font-display font-bold text-2xl text-[#0F172A]">
                      Class X Board Toppers
                    </h3>
                    <ul className="mt-4 divide-y divide-slate-100 text-sm">
                      {BOARD_TOPPERS_X.map((t) => (
                        <li
                          key={t.name + t.session}
                          className="py-2.5 flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-bold text-[#0F172A]">{t.name}</p>
                            <p className="text-xs text-slate-500">Session {t.session}</p>
                          </div>
                          <span className="font-mono-tabular font-bold text-[#8B1E2B]">
                            {t.score}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -6 }}
                    className="ssh-glow-dark-card lg:col-span-4 bg-[#8B1E2B]/88 backdrop-blur-sm text-white p-6 border border-[#F59E0B]/45"
                  >
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>State &amp; National Honors</span>
                    </p>
                    <h3 className="mt-1 font-display font-bold text-2xl text-white">
                      Sports Shining Stars
                    </h3>
                    <ul className="mt-4 space-y-4 text-sm">
                      {SPORTS_SHINING_STARS.map((star) => (
                        <li
                          key={star.name}
                          className="pb-3 border-b last:border-b-0 border-white/15"
                        >
                          <p className="text-xs font-mono-tabular text-[#FBBF24]">
                            {star.year} · {star.discipline}
                          </p>
                          <p className="font-display font-bold text-lg text-white">{star.name}</p>
                          <p className="font-semibold text-slate-100">{star.achievement}</p>
                          <p className="text-xs text-slate-200 mt-0.5">{star.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              )}

              {activeTab === 'cbse' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="ssh-glow-card bg-white/88 backdrop-blur-sm text-[#0F172A] p-6 border-t-4 border-t-[#8B1E2B]"
                    >
                      <div className="flex items-center gap-2 text-[#8B1E2B] text-xs font-bold uppercase tracking-[0.14em]">
                        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                        <span>Section A · General Information (CBSE SARAS 7.0)</span>
                      </div>
                      <dl className="mt-4 divide-y divide-slate-200 text-sm">
                        {CBSE_MANDATORY_DISCLOSURE.generalInfo.map((row) => (
                          <div
                            key={row.item}
                            className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                          >
                            <dt className="font-semibold text-slate-600">{row.item}</dt>
                            <dd className="font-bold text-[#0F172A] sm:text-right">{row.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    </motion.div>

                    <motion.div
                      whileHover={{ y: -5 }}
                      className="ssh-glow-card bg-white/88 backdrop-blur-sm text-[#0F172A] p-6 border-t-4 border-t-[#F59E0B]"
                    >
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2B]">
                        Section D &amp; E · Teaching Staff Strength &amp; Infrastructure
                      </p>
                      <dl className="mt-4 divide-y divide-slate-200 text-sm">
                        {CBSE_MANDATORY_DISCLOSURE.staffSummary.map((row) => (
                          <div key={row.item} className="py-2 flex justify-between gap-2">
                            <dt className="font-semibold text-slate-600">{row.item}</dt>
                            <dd className="font-bold text-[#0F172A] text-right">{row.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    </motion.div>
                  </div>

                  <div className="bg-slate-800/86 backdrop-blur-sm border border-slate-700 p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                      Section B · Verified Statutory &amp; Safety Compliance Certificates
                    </p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                      {CBSE_MANDATORY_DISCLOSURE.complianceDocuments.map((doc) => (
                        <li key={doc} className="flex items-start gap-2">
                          <FileCheck2
                            className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'tc' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 bg-white/88 backdrop-blur-sm text-[#0F172A] p-7 border-t-4 border-t-[#8B1E2B]">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2B]">
                      Online Transfer Certificate Registry
                    </p>
                    <h3 className="mt-1 font-display font-bold text-2xl text-[#0F172A]">
                      Search &amp; Verify Transfer Certificate
                    </h3>

                    <form onSubmit={handleTcSearch} className="mt-5 space-y-4">
                      <div className="flex flex-wrap gap-4">
                        <label className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] cursor-pointer">
                          <input
                            type="radio"
                            name="tc-search-by"
                            checked={tcSearchBy === 'admissionNo'}
                            onChange={() => setTcSearchBy('admissionNo')}
                            className="accent-[#8B1E2B]"
                          />
                          <span>Admission No</span>
                        </label>
                        <label className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] cursor-pointer">
                          <input
                            type="radio"
                            name="tc-search-by"
                            checked={tcSearchBy === 'candidateName'}
                            onChange={() => setTcSearchBy('candidateName')}
                            className="accent-[#8B1E2B]"
                          />
                          <span>Candidate Name</span>
                        </label>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          value={tcQuery}
                          onChange={(e) => {
                            setTcQuery(e.target.value);
                            setTcSearched(false);
                          }}
                          placeholder={
                            tcSearchBy === 'admissionNo'
                              ? 'Enter Admission No (e.g. SSH/2021/1042)'
                              : 'Enter Student Name (e.g. Aarav or Kavya)'
                          }
                          aria-label="Search Transfer Certificate"
                          className="flex-1 bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#8B1E2B]"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#8B1E2B] text-white text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#0F172A] hover:text-[#FBBF24] hover:shadow-[0_0_20px_rgba(245,158,11,0.45)] transition-all whitespace-nowrap shrink-0"
                        >
                          <Search className="w-4 h-4" aria-hidden="true" />
                          <span>Search TC</span>
                        </button>
                      </div>
                    </form>

                    {tcSearched && (
                      <div className="mt-5" data-testid="tc-search-results">
                        {tcMatches.length > 0 ? (
                          <div className="space-y-3">
                            {tcMatches.map((rec) => (
                              <div
                                key={rec.tcNumber}
                                className="p-4 bg-slate-50 border border-slate-200 border-t-2 border-t-[#8B1E2B] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                              >
                                <div>
                                  <p className="font-mono-tabular text-xs font-bold text-[#8B1E2B]">
                                    {rec.admissionNo} · {rec.tcNumber}
                                  </p>
                                  <p className="font-display font-bold text-lg text-[#0F172A]">
                                    {rec.studentName} (S/D of {rec.fatherName})
                                  </p>
                                  <p className="text-xs text-slate-600">
                                    Completed: {rec.classCompleted} · Issued: {rec.issueDate}
                                  </p>
                                </div>
                                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#8B1E2B]">
                                  {rec.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="p-4 bg-slate-50 border border-slate-200 text-sm text-slate-700">
                            No online record matched &ldquo;{tcQuery}&rdquo;. Try specimen Admission
                            No <strong>SSH/2021/1042</strong> or contact the school office at{' '}
                            <strong>+91 6396448375</strong>.
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 bg-[#8B1E2B]/88 backdrop-blur-sm p-7 border border-[#F59E0B]/40">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                      CBSE Transfer Certificate Procedure
                    </p>
                    <h4 className="mt-2 font-display font-bold text-2xl text-white">
                      How to Obtain a Transfer Certificate
                    </h4>
                    <ul className="mt-5 space-y-3 text-sm text-slate-100 list-disc pl-5">
                      {TC_GUIDELINES.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
