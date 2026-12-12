import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Camera,
  Compass,
  GraduationCap,
  Megaphone,
  PhoneCall,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  DEDICATED_SCHOOL_DIRECTORY,
  type SchoolPageId,
} from '../lib/school';

const PAGE_ICONS: Record<Exclude<SchoolPageId, 'home'>, React.ComponentType<{ className?: string }>> = {
  about: Building2,
  notices: Megaphone,
  admissions: GraduationCap,
  'virtual-tour': Compass,
  academics: BookOpen,
  gallery: Camera,
  faculty: Users,
  contact: PhoneCall,
};

export function HomeDirectorySection({
  onNavigatePage,
}: {
  onNavigatePage: (pageId: SchoolPageId) => void;
}) {
  return (
    <section
      id="school-directory"
      data-testid="home-directory-section"
      aria-labelledby="home-directory-heading"
      className="relative bg-white/75 backdrop-blur-[2px] text-[#0F172A] py-16 lg:py-20 px-6 lg:px-10 border-b border-slate-200"
    >
      <div className="relative z-20 max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B]">
              Dedicated Campus Portals
            </p>
            <h2
              id="home-directory-heading"
              className="mt-1.5 font-display font-bold text-[#0F172A] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', lineHeight: 1.08 }}
            >
              Explore Every Department on Its Own Page
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Select any portal below to open its full dedicated section—leadership desks, 360° campus
            panoramas, fee schedules, CBSE disclosure, faculty profiles, or parent helpline.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEDICATED_SCHOOL_DIRECTORY.map((item, idx) => {
            const Icon = PAGE_ICONS[item.id as Exclude<SchoolPageId, 'home'>];
            const isHighlighted = item.tone === 'gold' || item.tone === 'crimson';

            return (
              <motion.button
                key={item.id}
                type="button"
                data-testid={`directory-card-${item.id}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                whileHover={{ y: -7, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigatePage(item.id)}
                className={`group text-left p-6 border transition-all flex flex-col justify-between cursor-pointer ${
                  isHighlighted
                    ? 'ssh-glow-dark-card bg-[#0F172A] text-white border-slate-700 hover:border-[#F59E0B]'
                    : 'ssh-glow-card bg-[#F8FAFC] text-[#0F172A] border-slate-200 hover:border-[#8B1E2B]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 border ${
                        isHighlighted
                          ? 'bg-[#8B1E2B] text-[#FBBF24] border-[#F59E0B]/50'
                          : 'bg-white text-[#8B1E2B] border-slate-200 group-hover:bg-[#8B1E2B] group-hover:text-white transition-colors'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono-tabular text-xs font-bold tracking-[0.14em] ${
                        isHighlighted ? 'text-[#FBBF24]' : 'text-[#8B1E2B]'
                      }`}
                    >
                      {item.code}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display font-bold text-xl leading-snug ${
                      isHighlighted ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-3.5 border-t flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.08em] ${
                    isHighlighted
                      ? 'border-slate-700 text-[#FBBF24]'
                      : 'border-slate-200 text-[#8B1E2B]'
                  }`}
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
