/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Header, type HeaderNavigationIntent } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeDirectorySection } from './components/HomeDirectorySection';
import { PageShellHero } from './components/PageShellHero';
import { NoticesAndPortalsSection } from './components/NoticesAndPortalsSection';
import { AboutAndLeadershipSection } from './components/AboutAndLeadershipSection';
import { VirtualTourSection } from './components/VirtualTourSection';
import { GallerySection } from './components/GallerySection';
import {
  AcademicsAndDisclosureSection,
  type PortalTabId,
} from './components/AcademicsAndDisclosureSection';
import { VisionSection } from './components/VisionSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CommunitySection } from './components/CommunitySection';
import { InvitationQuoteSection } from './components/InvitationQuoteSection';
import { GrandFinaleSection } from './components/GrandFinaleSection';
import { Footer } from './components/Footer';
import { PortfolioModal } from './components/PortfolioModal';
import { ScrollBeaconObject } from './components/ScrollBeaconObject';
import { IntroLandingExperience } from './components/IntroLandingExperience';
import { AdmissionsPage } from './components/AdmissionsPage';
import { ContactQuerySection } from './components/ContactQuerySection';
import { DirectChannelsSection } from './components/DirectChannelsSection';
import { GoogleSheetsProvider } from './components/GoogleSheetsContext';
import {
  SCHOOL_PAGE_PATHS,
  parseSchoolPageFromPath,
  type SchoolPageId,
  type VirtualTourViewpoint,
} from './lib/school';

function getPageFromLocation(): SchoolPageId {
  if (typeof window === 'undefined') return 'home';
  return parseSchoolPageFromPath(window.location.pathname);
}

function shouldShowIntroInitially(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.location.search.includes('autostart=1')) return false;
  return parseSchoolPageFromPath(window.location.pathname) === 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<SchoolPageId>(getPageFromLocation);
  const [showIntroGate, setShowIntroGate] = useState<boolean>(shouldShowIntroInitially);
  const [introExiting, setIntroExiting] = useState(false);
  const exitTimerRef = useRef<number | null>(null);

  const [showcaseOpen, setShowcaseOpen] = useState(false);
  const [portalTab, setPortalTab] = useState<PortalTabId>('academics');
  const [requestedTourView, setRequestedTourView] = useState<
    VirtualTourViewpoint['id'] | undefined
  >(undefined);
  const [directoryTab, setDirectoryTab] = useState<'people' | 'smc' | 'cabinets'>('people');

  useEffect(() => {
    const onPopState = () => {
      const next = getPageFromLocation();
      setCurrentPage(next);
      setShowIntroGate(false);
      setIntroExiting(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  const navigateToPage = (
    pageId: SchoolPageId,
    options?: {
      portalTab?: PortalTabId;
      tourViewId?: VirtualTourViewpoint['id'];
      directoryTab?: 'people' | 'smc' | 'cabinets';
    }
  ) => {
    if (options?.portalTab) setPortalTab(options.portalTab);
    if (options?.tourViewId) setRequestedTourView(options.tourViewId);
    if (options?.directoryTab) setDirectoryTab(options.directoryTab);

    const targetPath = SCHOOL_PAGE_PATHS[pageId] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    setShowIntroGate(false);
    setIntroExiting(false);
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleEnterHome = () => {
    if (introExiting) return;
    setIntroExiting(true);
    setCurrentPage('home');
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(() => {
      setShowIntroGate(false);
      setIntroExiting(false);
    }, 900);
  };

  const handleReplayIntro = () => {
    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentPage('home');
    setIntroExiting(false);
    setShowIntroGate(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleHeaderIntent = (intent: HeaderNavigationIntent) => {
    navigateToPage(intent.page, {
      portalTab: intent.portalTab,
      tourViewId: intent.tourViewId,
      directoryTab: intent.directoryTab,
    });
  };

  const renderIntroOnly = showIntroGate && !introExiting && currentPage === 'home';

  const renderDedicatedPage = () => {
    switch (currentPage) {
      case 'admissions':
        return <AdmissionsPage onBackToSchool={() => navigateToPage('home')} />;

      case 'about':
        return (
          <>
            <PageShellHero
              pageId="about"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <AboutAndLeadershipSection />
            <VisionSection />
            <ExperienceSection />
          </>
        );

      case 'notices':
        return (
          <>
            <PageShellHero
              pageId="notices"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <NoticesAndPortalsSection
              onRequestAdmission={() => navigateToPage('admissions')}
              onJumpToDisclosure={() =>
                navigateToPage('academics', { portalTab: 'cbse' })
              }
              onJumpToTC={() =>
                navigateToPage('academics', { portalTab: 'tc' })
              }
            />
          </>
        );

      case 'academics':
        return (
          <>
            <PageShellHero
              pageId="academics"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <AcademicsAndDisclosureSection
              activeTab={portalTab}
              onTabChange={setPortalTab}
            />
          </>
        );

      case 'virtual-tour':
        return (
          <>
            <PageShellHero
              pageId="virtual-tour"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <VirtualTourSection requestedViewId={requestedTourView} />
          </>
        );

      case 'gallery':
        return (
          <>
            <PageShellHero
              pageId="gallery"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <GallerySection />
          </>
        );

      case 'faculty':
        return (
          <>
            <PageShellHero
              pageId="faculty"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <CommunitySection
              activeDirectoryTab={directoryTab}
              onDirectoryTabChange={setDirectoryTab}
            />
          </>
        );

      case 'contact':
        return (
          <>
            <PageShellHero
              pageId="contact"
              onBackHome={() => navigateToPage('home')}
              onNavigatePage={(p) => navigateToPage(p)}
            />
            <ContactQuerySection />
            <DirectChannelsSection />
          </>
        );

      case 'home':
      default:
        return (
          <>
            <HeroSection
              onRequestAdmission={() => navigateToPage('admissions')}
              onOpenVirtualTour={() => navigateToPage('virtual-tour')}
              onOpenNotices={() => navigateToPage('notices')}
            />
            <HomeDirectorySection onNavigatePage={(p) => navigateToPage(p)} />
            <InvitationQuoteSection />
            <GrandFinaleSection
              onRequestAdmission={() => navigateToPage('admissions')}
              onOpenShowcase={() => setShowcaseOpen(true)}
              onOpenAcademics={() =>
                navigateToPage('academics', { portalTab: 'cbse' })
              }
            />
          </>
        );
    }
  };

  return (
    <GoogleSheetsProvider>
      {showIntroGate && currentPage === 'home' && (
        <IntroLandingExperience onEnter={handleEnterHome} isExiting={introExiting} />
      )}

      {!renderIntroOnly && (
        <motion.div
          initial={introExiting ? { opacity: 0, scale: 0.968, y: 24 } : false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-clip"
        >
          {/* Persistent 3D Cursor-Following School Crest Across ALL Pages & Routes */}
          <ScrollBeaconObject />

          <Header
            currentPage={currentPage}
            onNavigateIntent={handleHeaderIntent}
            onNavigateHome={() => navigateToPage('home')}
            onNavigateAdmissions={() => navigateToPage('admissions')}
          />

          <AnimatePresence mode="wait">
            <motion.main
              key={currentPage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              {renderDedicatedPage()}
            </motion.main>
          </AnimatePresence>

          <Footer
            onNavigatePage={(p) => navigateToPage(p)}
            onNavigateAdmissions={() => navigateToPage('admissions')}
            onReplayIntro={handleReplayIntro}
          />

          <PortfolioModal
            open={showcaseOpen}
            onClose={() => setShowcaseOpen(false)}
            onRequestAdmission={() => {
              setShowcaseOpen(false);
              navigateToPage('admissions');
            }}
          />
        </motion.div>
      )}
    </GoogleSheetsProvider>
  );
}
