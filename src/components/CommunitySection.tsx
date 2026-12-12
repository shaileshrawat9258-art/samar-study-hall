import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HOUSE_CABINETS,
  MANAGING_COMMITTEE,
  SCHOOL_PEOPLE,
  type SchoolPersonCategory,
} from '../lib/school';

const ROLE_FILTERS: readonly ('All' | SchoolPersonCategory)[] = [
  'All',
  'Teachers',
  'Students',
  'Staff',
];

export function CommunitySection({
  activeDirectoryTab,
  onDirectoryTabChange,
}: {
  activeDirectoryTab?: 'people' | 'smc' | 'cabinets';
  onDirectoryTabChange?: (tab: 'people' | 'smc' | 'cabinets') => void;
}) {
  const [internalTab, setInternalTab] = useState<'people' | 'smc' | 'cabinets'>('people');
  const directoryTab = activeDirectoryTab ?? internalTab;
  const setDirectoryTab = (next: 'people' | 'smc' | 'cabinets') => {
    setInternalTab(next);
    onDirectoryTabChange?.(next);
  };

  const [roleFilter, setRoleFilter] = useState<'All' | SchoolPersonCategory>('All');
  const [selectedPersonId, setSelectedPersonId] = useState(SCHOOL_PEOPLE[0].id);
  const [hoveredPersonId, setHoveredPersonId] = useState<string | null>(null);
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});

  const visiblePeople =
    roleFilter === 'All'
      ? SCHOOL_PEOPLE
      : SCHOOL_PEOPLE.filter((person) => person.category === roleFilter);

  const selectedPerson =
    SCHOOL_PEOPLE.find((person) => person.id === selectedPersonId) ?? SCHOOL_PEOPLE[0];

  return (
    <section
      id="people"
      className="relative bg-[#F8FAFC]/68 text-[#0F172A] pt-20 pb-28 lg:pt-24 lg:pb-36 overflow-hidden"
    >
      {/* Smooth Masked Geometric Lattice Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ssh-lattice-bg"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 78%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 78%, transparent 100%)',
        }}
      />

      <div className="relative z-20 max-w-[1320px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B] mb-3">
            03 · Governance, Faculty &amp; Student Leadership
          </p>
          <h2
            className="font-display font-bold text-[#0F172A] text-balance"
            style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)', lineHeight: 1.06 }}
          >
            Faculty, Managing Committee &amp; House Cabinets
          </h2>
          <p className="mt-4 text-[17px] sm:text-[18px] font-medium leading-[1.6] text-slate-700">
            Meet our Patron, Principal, veteran faculty including Mr. Tanzeem Khan &amp; Mrs. Runa
            Tabazzum, our 16-member CBSE Managing Committee, and the four Student House Cabinets.
          </p>

          {/* Primary Directory Switcher */}
          <div
            role="tablist"
            aria-label="Community directory tabs"
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            {[
              { id: 'people' as const, label: 'Teachers, Staff & Students' },
              { id: 'smc' as const, label: 'Managing Committee (16)' },
              { id: 'cabinets' as const, label: 'Student Cabinets (4 Houses)' },
            ].map((tab) => {
              const active = directoryTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setDirectoryTab(tab.id)}
                  className={`relative min-h-[44px] px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] border transition-all whitespace-nowrap shrink-0 hover:shadow-[0_0_20px_rgba(245,158,11,0.38)] ${
                    active
                      ? 'text-white border-[#8B1E2B]'
                      : 'bg-white/90 text-[#0F172A] border-slate-200 hover:border-[#8B1E2B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="directory-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#8B1E2B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {directoryTab === 'people' && (
          <>
            {/* Role Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter school directory by role"
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              {ROLE_FILTERS.map((tab) => {
                const active = roleFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setRoleFilter(tab);
                      const firstInGroup =
                        tab === 'All'
                          ? SCHOOL_PEOPLE[0]
                          : SCHOOL_PEOPLE.find((p) => p.category === tab);
                      if (firstInGroup) setSelectedPersonId(firstInGroup.id);
                    }}
                    className={`relative min-h-[40px] px-4 py-1.5 text-xs font-bold tracking-[0.08em] uppercase border transition-all whitespace-nowrap shrink-0 hover:shadow-[0_0_16px_rgba(245,158,11,0.32)] ${
                      active
                        ? 'text-white border-[#0F172A]'
                        : 'bg-white/90 text-slate-700 border-slate-200 hover:border-[#8B1E2B]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="role-filter-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 bg-[#0F172A]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            {/* Portraits Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visiblePeople.map((person, idx) => {
                const isSelected = person.id === selectedPersonId;
                const isHovered = person.id === hoveredPersonId;
                const imgFailed = failedPortraits[person.id];

                return (
                  <motion.button
                    key={person.id}
                    type="button"
                    data-testid={`person-card-${person.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onClick={() => setSelectedPersonId(person.id)}
                    onMouseEnter={() => {
                      setHoveredPersonId(person.id);
                      setSelectedPersonId(person.id);
                    }}
                    onMouseLeave={() =>
                      setHoveredPersonId((prev) => (prev === person.id ? null : prev))
                    }
                    aria-pressed={isSelected}
                    className="group flex flex-col items-center text-center p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
                  >
                    <div
                      className={`relative w-40 h-40 rounded-full p-[5px] ssh-crest-ring transition-all duration-200 ${
                        isSelected || isHovered
                          ? 'shadow-[0_0_34px_rgba(245,158,11,0.75)] scale-[1.06]'
                          : 'shadow-[0_10px_22px_rgba(15,23,42,0.16)]'
                      }`}
                    >
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#0F172A] border-2 border-white">
                        {!imgFailed ? (
                          <img
                            src={person.portraitUrl}
                            alt={`${person.name}, ${person.role} at Samar Study Hall`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedPortraits((prev) => ({ ...prev, [person.id]: true }))
                            }
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-108"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#8B1E2B] text-[#FBBF24] font-display text-3xl">
                            {person.name
                              .split(' ')
                              .map((part) => part[0])
                              .slice(0, 2)
                              .join('')}
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`ssh-glow-card relative overflow-hidden mt-4 w-full min-h-[120px] px-5 py-4 bg-white/88 backdrop-blur-sm border border-slate-200 flex flex-col justify-center ${
                        isSelected || isHovered
                          ? 'border-[#F59E0B]'
                          : ''
                      }`}
                    >
                      <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#8B1E2B]">
                        {person.category} · {person.sinceLabel}
                      </span>
                      <span className="mt-1 block font-display font-bold text-xl text-[#0F172A] leading-tight">
                        {person.name}
                      </span>
                      <span className="mt-1 block text-xs font-semibold text-[#D97706]">
                        {person.role}
                      </span>

                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            data-testid={`person-hover-explanation-${person.id}`}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-0 bg-[#8B1E2B] text-white px-5 py-3 flex flex-col justify-center text-left border-t-4 border-[#F59E0B]"
                          >
                            <p className="text-[13px] font-medium leading-[1.45] text-white">
                              {person.biography}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Person Dossier */}
            <motion.div
              data-testid="school-person-dossier"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="ssh-glow-dark-card mt-12 max-w-4xl mx-auto bg-[#0F172A]/88 backdrop-blur-sm text-white p-8 lg:p-10 shadow-[0_24px_60px_rgba(15,23,42,0.22)] border-t-4 border-t-[#F59E0B]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-700">
                <div>
                  <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#FBBF24]">
                    {selectedPerson.category} · {selectedPerson.department}
                  </span>
                  <h3 className="mt-1 font-display font-bold text-3xl text-white">
                    {selectedPerson.name}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-300">
                    {selectedPerson.role}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                  {selectedPerson.sinceLabel}
                </span>
              </div>
              <p className="mt-5 text-[17px] leading-[1.65] text-slate-200">
                {selectedPerson.biography}
              </p>
              <p className="mt-3 text-sm text-[#FBBF24]">
                Campus Focus:{' '}
                <span className="text-white font-medium">{selectedPerson.focusHighlight}</span>
              </p>
            </motion.div>
          </>
        )}

        {directoryTab === 'smc' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 bg-white/88 backdrop-blur-sm border border-slate-200 p-6 sm:p-8 shadow-sm overflow-x-auto"
          >
            <h3 className="font-display font-bold text-2xl text-[#0F172A] mb-2">
              School Managing Committee (Constituted per CBSE Affiliation By-Laws)
            </h3>
            <table className="mt-4 w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-xs uppercase tracking-[0.1em] text-[#8B1E2B]">
                  <th className="py-3 pr-4">#</th>
                  <th className="py-3 pr-4">Member Name</th>
                  <th className="py-3 pr-4">Designation in SMC</th>
                  <th className="py-3">Address &amp; Background</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MANAGING_COMMITTEE.map((m) => (
                  <tr key={m.sno} className="hover:bg-amber-50/70 transition-colors">
                    <td className="py-3 pr-4 font-mono-tabular text-slate-500">{m.sno}</td>
                    <td className="py-3 pr-4 font-bold text-[#0F172A]">{m.name}</td>
                    <td className="py-3 pr-4 font-semibold text-[#8B1E2B]">{m.designation}</td>
                    <td className="py-3 text-slate-600">{m.background}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {directoryTab === 'cabinets' && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOUSE_CABINETS.map((house, idx) => (
              <motion.article
                key={house.houseName}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="ssh-glow-card bg-white/88 backdrop-blur-sm border border-slate-200 hover:border-[#F59E0B] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-[0.16em]"
                      style={{ color: house.colorHex }}
                    >
                      {house.colorName}
                    </p>
                    <h3 className="mt-1 font-display font-bold text-2xl text-[#0F172A]">
                      {house.houseName}
                    </h3>
                  </div>
                  <span
                    className="w-6 h-6 border border-slate-300"
                    style={{ backgroundColor: house.colorHex }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-slate-500">
                      House Captain
                    </p>
                    <p className="font-bold text-[#8B1E2B]">{house.captain}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-slate-500">
                      House Vice-Captain
                    </p>
                    <p className="font-bold text-[#0F172A]">{house.viceCaptain}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#8B1E2B] mb-2">
                    House Prefects ({house.prefects.length})
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {house.prefects.join(' · ')}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Smooth Transition into School Stories Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            'radial-gradient(ellipse 100% 95% at 50% 100%, #0F172A 0%, rgba(15,23,42,0.45) 50%, transparent 100%)',
        }}
      />
    </section>
  );
}
