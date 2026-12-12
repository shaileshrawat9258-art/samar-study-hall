import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  SCHOOL_CONTACT_CHANNELS,
  SCHOOL_IDENTITY,
  type SchoolPageId,
} from '../lib/school';

export function Footer({
  onNavigatePage,
  onNavigateAdmissions,
  onReplayIntro,
}: {
  onNavigatePage: (pageId: SchoolPageId) => void;
  onNavigateAdmissions: () => void;
  onReplayIntro?: () => void;
}) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="relative z-20 bg-[#0F172A]/90 backdrop-blur-sm text-slate-300 border-t border-slate-800">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: School Identity & Campus Address */}
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('home');
            }}
            className="inline-flex items-center gap-3"
          >
            {!logoFailed ? (
              <img
                src={SCHOOL_IDENTITY.logoUrl}
                alt="Samar Study Hall crest"
                onError={() => setLogoFailed(true)}
                className="w-10 h-10 object-contain bg-white p-1"
              />
            ) : (
              <span className="w-10 h-10 inline-flex items-center justify-center bg-[#8B1E2B] text-[#FBBF24] font-display font-bold text-xs">
                SSH
              </span>
            )}
            <span className="font-display font-bold text-lg tracking-[0.06em] uppercase text-white">
              {SCHOOL_IDENTITY.fullName}
            </span>
          </a>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {SCHOOL_IDENTITY.tagline} · Affiliated to CBSE New Delhi (Affiliation No:{' '}
            {SCHOOL_IDENTITY.cbseAffiliationNo}, School Code: {SCHOOL_IDENTITY.cbseSchoolCode}).
          </p>

          <div className="mt-4 space-y-2 text-xs text-slate-300">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{SCHOOL_CONTACT_CHANNELS.campusAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
              <span>
                {SCHOOL_CONTACT_CHANNELS.mobileDisplay} / {SCHOOL_CONTACT_CHANNELS.officePhoneDisplay}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
              <span>{SCHOOL_CONTACT_CHANNELS.gmail}</span>
            </p>
          </div>
        </div>

        {/* Column 2: Quick Links (Dedicated Pages) */}
        <div>
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.12em] text-[#FBBF24]">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { page: 'notices' as SchoolPageId, label: 'Notices & Circulars' },
              { page: 'about' as SchoolPageId, label: 'President & Principal Desk' },
              { page: 'gallery' as SchoolPageId, label: 'Photo & Video Gallery' },
              { page: 'faculty' as SchoolPageId, label: 'Faculty & Managing Committee' },
              { page: 'contact' as SchoolPageId, label: 'Helpline & Parent Queries' },
            ].map((item) => (
              <li key={item.page}>
                <button
                  type="button"
                  onClick={() => onNavigatePage(item.page)}
                  className="text-left hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Academics & Campus (Dedicated Pages) */}
        <div>
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.12em] text-[#FBBF24]">
            Academics &amp; Campus
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('academics')}
                className="text-left hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                Academics, CBSE SARAS 7.0 &amp; TC
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('virtual-tour')}
                className="text-left hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                360° Interactive Campus Tour
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigatePage('about')}
                className="text-left hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                Educational Vision &amp; Experience
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onNavigateAdmissions}
                className="text-left hover:text-[#FBBF24] transition-colors font-semibold text-white cursor-pointer"
              >
                Request Admission &amp; Class Fees
              </button>
            </li>
            {onReplayIntro && (
              <li>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="text-left hover:text-[#FBBF24] transition-colors text-[#FBBF24] cursor-pointer"
                >
                  Replay Entrance Showcase
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Column 4: In-House ERP Portal */}
        <div className="bg-slate-800/70 border border-slate-700 p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#FBBF24]">
              In-House School ERP
            </p>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              Access student records, online fees, circulars, and Transfer Certificate verification.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={SCHOOL_IDENTITY.erpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#8B1E2B] hover:bg-[#F59E0B] hover:text-[#0F172A] text-white text-xs font-bold uppercase tracking-[0.08em] transition-colors"
            >
              <span>Open ERP Portal</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onNavigateAdmissions}
              className="inline-flex items-center justify-center px-4 py-2.5 border border-[#F59E0B]/60 text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#0F172A] text-xs font-bold uppercase tracking-[0.08em] transition-colors"
            >
              Request Admission
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800 bg-[#090E1A] py-4 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 Samar Study Hall Sr. Sec. School, Kashipur. All rights reserved.</p>
          <p>Affiliated to CBSE New Delhi · Affiliation No: {SCHOOL_IDENTITY.cbseAffiliationNo}</p>
        </div>
      </div>
    </footer>
  );
}
