import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown, Mail, Phone, ShieldCheck } from 'lucide-react';
import {
  SCHOOL_CONTACT_CHANNELS,
  SCHOOL_IDENTITY,
  type SchoolPageId,
  type VirtualTourViewpoint,
} from '../lib/school';
import type { PortalTabId } from './AcademicsAndDisclosureSection';
import type { GalleryCategory } from '../lib/school';

export type MegaMenuId =
  | 'about'
  | 'notices'
  | 'admissions'
  | 'academics'
  | 'gallery'
  | 'faculty';

export interface HeaderNavigationIntent {
  page: SchoolPageId;
  portalTab?: PortalTabId;
  tourViewId?: VirtualTourViewpoint['id'];
  galleryCategory?: GalleryCategory;
  directoryTab?: 'people' | 'smc' | 'cabinets';
}

interface MenuLinkItem {
  label: string;
  caption: string;
  intent: HeaderNavigationIntent;
}

const HEADER_MENUS: {
  id: MegaMenuId;
  label: string;
  defaultPage: SchoolPageId;
  items: MenuLinkItem[];
}[] = [
  {
    id: 'about',
    label: 'About & Leadership',
    defaultPage: 'about',
    items: [
      {
        label: '2-Acre Kashipur Campus',
        caption: 'Dedicated About page: grounds & institutional ethos since 2005',
        intent: { page: 'about' },
      },
      {
        label: "President's Desk (Mrs. Mukta Singh)",
        caption: 'Patron message & 40+ years of educational vision',
        intent: { page: 'about' },
      },
      {
        label: "Principal's Message (Mr. Anuj Bhatia)",
        caption: 'CBSE Master Trainer holistic academic manifesto',
        intent: { page: 'about' },
      },
      {
        label: 'Educational Vision & Experience',
        caption: '3 foundational pillars & student life chapters',
        intent: { page: 'about' },
      },
    ],
  },
  {
    id: 'notices',
    label: 'Notices',
    defaultPage: 'notices',
    items: [
      {
        label: 'Latest School Circulars',
        caption: 'Dedicated Notices page: timings & session notifications',
        intent: { page: 'notices' },
      },
      {
        label: 'Term 1 & Annual Date Sheets',
        caption: 'Classes I–XII CBSE examination timetables',
        intent: { page: 'notices' },
      },
      {
        label: 'Academic Calendar & PTM',
        caption: 'Upcoming exams, PTM & orientation dates',
        intent: { page: 'notices' },
      },
      {
        label: 'Parent Helpline & Query Desk',
        caption: 'Dedicated Contact page: +91 1234567890 & online form',
        intent: { page: 'contact' },
      },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    defaultPage: 'admissions',
    items: [
      {
        label: 'Request Admission Online',
        caption: 'Dedicated Admissions page with Google Sheets sync',
        intent: { page: 'admissions' },
      },
      {
        label: 'K–12 Class Fee Structure',
        caption: 'Interactive fee calculator from Pravesh Vatika to Class XII',
        intent: { page: 'admissions' },
      },
      {
        label: 'Required Documents & Eligibility',
        caption: 'Birth certificate, Aadhaar, Transfer Certificate rules',
        intent: { page: 'admissions' },
      },
      {
        label: 'Student Experience & Pedagogy',
        caption: 'Explore Academics, Campus Arts & Student Care chapters',
        intent: { page: 'about' },
      },
    ],
  },
  {
    id: 'academics',
    label: 'Academics & CBSE',
    defaultPage: 'academics',
    items: [
      {
        label: 'Curriculum & Senior Secondary Streams',
        caption: 'Dedicated Academics page: Science, Commerce & Humanities',
        intent: { page: 'academics', portalTab: 'academics' },
      },
      {
        label: 'Facilities (9,105 Sq. M.)',
        caption: '6 Science/AI labs, 42 classrooms & sports infrastructure',
        intent: { page: 'academics', portalTab: 'facilities' },
      },
      {
        label: 'Schedule & Uniform Code',
        caption: 'Summer/winter bell timings & house uniforms',
        intent: { page: 'academics', portalTab: 'schedule' },
      },
      {
        label: 'CBSE SARAS 7.0 Disclosure',
        caption: 'Mandatory statutory records & staff summary (3530263)',
        intent: { page: 'academics', portalTab: 'cbse' },
      },
      {
        label: 'Transfer Certificate (TC) Search',
        caption: 'Verify official Transfer Certificates online',
        intent: { page: 'academics', portalTab: 'tc' },
      },
    ],
  },
  {
    id: 'gallery',
    label: 'Gallery & 360° Tour',
    defaultPage: 'virtual-tour',
    items: [
      {
        label: '360° Tour: Central Research Library',
        caption: 'Dedicated Virtual Tour page with panoramic hotspots',
        intent: { page: 'virtual-tour', tourViewId: 'library' },
      },
      {
        label: '360° Tour: Science & Robotics Labs',
        caption: 'Inspect Physics, Chemistry, Biology & Robotics bays',
        intent: { page: 'virtual-tour', tourViewId: 'science-labs' },
      },
      {
        label: '360° Tour: 2-Acre Sports Grounds',
        caption: 'View cricket oval, 400m athletics track & courts',
        intent: { page: 'virtual-tour', tourViewId: 'sports-grounds' },
      },
      {
        label: 'Campus Photo Albums (16) & Videos',
        caption: 'Dedicated Gallery page: fests, achievers & Stargazing',
        intent: { page: 'gallery' },
      },
    ],
  },
  {
    id: 'faculty',
    label: 'Faculty',
    defaultPage: 'faculty',
    items: [
      {
        label: 'Faculty & Veteran Department Chairs',
        caption: 'Dedicated Faculty page: Mr. Tanzeem Khan & Mrs. Runa Tabazzum',
        intent: { page: 'faculty', directoryTab: 'people' },
      },
      {
        label: 'Managing Committee (16 Members)',
        caption: 'CBSE constituted School Managing Committee roster',
        intent: { page: 'faculty', directoryTab: 'smc' },
      },
      {
        label: 'Student Cabinets (4 Houses)',
        caption: 'Gulmohar, Amaltash, Kachnar & Kaner House Prefects',
        intent: { page: 'faculty', directoryTab: 'cabinets' },
      },
      {
        label: 'Direct Contact & Digital Channels',
        caption: 'Dedicated Contact page: Gmail, WhatsApp & Instagram',
        intent: { page: 'contact' },
      },
    ],
  },
];

export function Header({
  currentPage,
  onNavigateIntent,
  onNavigateHome,
  onNavigateAdmissions,
}: {
  currentPage: SchoolPageId;
  onNavigateIntent: (intent: HeaderNavigationIntent) => void;
  onNavigateHome: () => void;
  onNavigateAdmissions: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<MegaMenuId | null>(null);

  const handleIntentClick = (intent: HeaderNavigationIntent) => {
    setOpenMenuId(null);
    setMobileOpen(false);
    onNavigateIntent(intent);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-[0_6px_28px_rgba(15,23,42,0.12)]">
      {/* Top Dark Slate Institutional Bar */}
      <div className="hidden lg:block bg-[#0F172A] text-slate-200 text-xs py-1.5 border-b border-slate-800">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <a
              href={SCHOOL_CONTACT_CHANNELS.officePhoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{SCHOOL_CONTACT_CHANNELS.officePhoneDisplay}</span>
            </a>
            <a
              href={SCHOOL_CONTACT_CHANNELS.officialEmailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>{SCHOOL_CONTACT_CHANNELS.officialEmail}</span>
            </a>
            <span className="text-slate-400">
              CBSE Affiliation No: <strong className="text-white">{SCHOOL_IDENTITY.cbseAffiliationNo}</strong> (Code: {SCHOOL_IDENTITY.cbseSchoolCode})
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SCHOOL_IDENTITY.erpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-0.5 bg-slate-800 hover:bg-[#8B1E2B] hover:text-white text-[#FBBF24] font-semibold transition-all whitespace-nowrap shrink-0"
            >
              School ERP
            </a>
            <button
              type="button"
              onClick={() => handleIntentClick({ page: 'contact' })}
              className="hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Helpline: {SCHOOL_CONTACT_CHANNELS.mobileDisplay}
            </button>
          </div>
        </div>
      </div>

      {/* Main White Masthead */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E2B]"
          >
            {!logoFailed ? (
              <motion.img
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
                transition={{ duration: 0.45 }}
                src={SCHOOL_IDENTITY.logoUrl}
                alt="Samar Study Hall crest"
                onError={() => setLogoFailed(true)}
                className="w-10 h-10 object-contain shrink-0"
              />
            ) : (
              <span className="w-10 h-10 inline-flex items-center justify-center bg-[#8B1E2B] text-[#FBBF24] font-display font-bold text-xs">
                SSH
              </span>
            )}
            <div className="leading-tight">
              <span className="block font-display font-bold text-base sm:text-lg tracking-[0.06em] uppercase text-[#8B1E2B]">
                Samar Study Hall
              </span>
              <span className="hidden sm:block text-[10px] font-semibold tracking-[0.12em] uppercase text-slate-600">
                Sr. Sec. School · Kashipur (U.S. Nagar)
              </span>
            </div>
          </a>

          {/* Right Action Strip */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleIntentClick({
                  page: 'academics',
                  portalTab: 'cbse',
                })
              }
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-50 border border-amber-200 text-slate-900 hover:bg-amber-100 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              <div className="text-left leading-tight">
                <span className="block text-[11px] font-bold text-slate-900">CBSE SARAS 7.0</span>
                <span className="block text-[10px] text-amber-800">Mandatory Disclosure</span>
              </div>
            </button>

            {currentPage === 'admissions' ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onNavigateHome}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase bg-[#0F172A] text-[#FBBF24] hover:bg-[#8B1E2B] hover:text-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to School
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={onNavigateAdmissions}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase bg-[#8B1E2B] text-white hover:bg-[#6D141F] shadow-[0_6px_20px_rgba(139,30,43,0.34)] hover:shadow-[0_0_24px_rgba(245,158,11,0.45)] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                Request Admission
              </motion.button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex flex-col items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] bg-[#8B1E2B] text-white"
            >
              <span
                className={`block w-5 h-[1.5px] bg-white transition-transform duration-200 ${
                  mobileOpen ? 'translate-y-[4.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-5 h-[1.5px] bg-white transition-opacity duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block w-5 h-[1.5px] bg-white transition-transform duration-200 ${
                  mobileOpen ? '-translate-y-[4.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Crimson Glowing Hover Navigation Bar + Interactive Mega-Dropdowns (All Dedicated Pages) */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:block relative bg-[#8B1E2B] text-white border-b border-[#6D141F]"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-12 flex items-center justify-between text-[13px] font-semibold tracking-[0.04em]">
          <div className="flex items-center justify-between w-full gap-4">
            <ul className="flex items-center gap-1 lg:gap-3">
              <li>
                <button
                  type="button"
                  data-testid="nav-trigger-home"
                  onClick={onNavigateHome}
                  className={`ssh-glow-nav px-3 py-2 text-[13px] font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 cursor-pointer ${
                    currentPage === 'home'
                      ? 'bg-[#0F172A] text-[#FBBF24]'
                      : 'text-white hover:bg-[#0F172A]/75 hover:text-[#FBBF24]'
                  }`}
                >
                  Home
                </button>
              </li>

              {HEADER_MENUS.map((menu) => {
                const isOpen = openMenuId === menu.id;
                const isActiveRoute =
                  (menu.id === 'about' && currentPage === 'about') ||
                  (menu.id === 'notices' && currentPage === 'notices') ||
                  (menu.id === 'admissions' && currentPage === 'admissions') ||
                  (menu.id === 'academics' && currentPage === 'academics') ||
                  (menu.id === 'gallery' &&
                    (currentPage === 'virtual-tour' || currentPage === 'gallery')) ||
                  (menu.id === 'faculty' && currentPage === 'faculty');

                return (
                  <li
                    key={menu.id}
                    className="relative"
                    onMouseEnter={() => setOpenMenuId(menu.id)}
                    onMouseLeave={() => setOpenMenuId((prev) => (prev === menu.id ? null : prev))}
                  >
                    <button
                      type="button"
                      data-testid={`nav-trigger-${menu.id}`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => handleIntentClick({ page: menu.defaultPage })}
                      className={`ssh-glow-nav inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 cursor-pointer ${
                        isOpen || isActiveRoute
                          ? 'bg-[#0F172A] text-[#FBBF24]'
                          : 'text-white hover:bg-[#0F172A]/75 hover:text-[#FBBF24]'
                      }`}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#FBBF24]' : 'opacity-80'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Glowing Spring Dropdown Menu */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          data-testid={`nav-dropdown-${menu.id}`}
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-0 top-full pt-1 z-50 w-80"
                        >
                          <div className="bg-[#0F172A]/95 backdrop-blur-md border border-[#F59E0B]/60 border-t-4 border-t-[#F59E0B] p-2.5 shadow-[0_24px_56px_rgba(15,23,42,0.55),0_0_26px_rgba(245,158,11,0.3)]">
                            <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBBF24] border-b border-slate-800 mb-1.5">
                              Open Dedicated Page
                            </p>
                            <div className="space-y-1">
                              {menu.items.map((item) => (
                                <button
                                  key={item.label}
                                  type="button"
                                  onClick={() => handleIntentClick(item.intent)}
                                  className="group w-full text-left px-3 py-2.5 border border-transparent hover:border-[#F59E0B]/50 hover:bg-[#8B1E2B]/80 transition-all flex items-start justify-between gap-2 cursor-pointer"
                                >
                                  <div>
                                    <p className="font-display font-bold text-sm text-white group-hover:text-[#FBBF24] transition-colors">
                                      {item.label}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-slate-300 leading-snug">
                                      {item.caption}
                                    </p>
                                  </div>
                                  <ArrowRight
                                    className="w-3.5 h-3.5 text-[#FBBF24] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0 mt-1"
                                    aria-hidden="true"
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}

              <li>
                <button
                  type="button"
                  data-testid="nav-trigger-contact"
                  onClick={() => handleIntentClick({ page: 'contact' })}
                  className={`ssh-glow-nav px-3 py-2 text-[13px] font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 cursor-pointer ${
                    currentPage === 'contact'
                      ? 'bg-[#0F172A] text-[#FBBF24]'
                      : 'text-white hover:bg-[#0F172A]/75 hover:text-[#FBBF24]'
                  }`}
                >
                  Contact
                </button>
              </li>
            </ul>

            <button
              type="button"
              onClick={() =>
                handleIntentClick({
                  page: 'academics',
                  portalTab: 'tc',
                })
              }
              className="ssh-glow-nav px-3.5 py-1.5 bg-[#F59E0B] text-[#0F172A] font-bold text-xs uppercase tracking-[0.06em] hover:bg-[#FBBF24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              TC Search
            </button>
          </div>
        </div>
      </nav>

      {/* Responsive Mobile Drawer (Dedicated Sub-Pages) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-t border-slate-200 px-6 py-4 flex flex-col gap-2 overflow-hidden"
          >
            {[
              { page: 'home' as SchoolPageId, label: 'School Home' },
              { page: 'about' as SchoolPageId, label: 'About, Leadership & Vision' },
              { page: 'notices' as SchoolPageId, label: 'Notices & Date Sheets' },
              { page: 'virtual-tour' as SchoolPageId, label: '360° Virtual Campus Tour' },
              { page: 'gallery' as SchoolPageId, label: 'Photo & Video Gallery' },
              { page: 'academics' as SchoolPageId, label: 'Academics, CBSE & TC' },
              { page: 'faculty' as SchoolPageId, label: 'Faculty, SMC & Prefects' },
              { page: 'contact' as SchoolPageId, label: 'Contact & Channels' },
            ].map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleIntentClick({ page: item.page })}
                className={`py-2.5 text-left text-sm font-semibold uppercase tracking-[0.06em] border-b border-slate-100 ${
                  currentPage === item.page ? 'text-[#8B1E2B]' : 'text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateAdmissions();
              }}
              className="mt-2 w-full py-3 text-xs font-bold uppercase tracking-[0.1em] bg-[#8B1E2B] text-white"
            >
              Request Admission
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
