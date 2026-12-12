import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import {
  SCHOOL_IDENTITY,
  computeCursorBearingDeg,
  computeIntroChoreography,
  type IntroChoreographyState,
} from '../lib/school';

interface IntroLandingExperienceProps {
  onEnter: () => void;
  isExiting?: boolean;
}

const AMBIENT_MOTES = [
  { id: 'm1', left: '16%', top: '24%', size: 6, delay: 0, dur: 5.2 },
  { id: 'm2', left: '82%', top: '28%', size: 5, delay: 0.7, dur: 4.8 },
  { id: 'm3', left: '24%', top: '70%', size: 7, delay: 1.2, dur: 6.0 },
  { id: 'm4', left: '76%', top: '72%', size: 6, delay: 0.4, dur: 5.5 },
  { id: 'm5', left: '50%', top: '14%', size: 5, delay: 1.6, dur: 4.6 },
  { id: 'm6', left: '34%', top: '42%', size: 4, delay: 0.9, dur: 5.8 },
  { id: 'm7', left: '68%', top: '40%', size: 4, delay: 1.4, dur: 5.1 },
];

export function IntroLandingExperience({
  onEnter,
  isExiting = false,
}: IntroLandingExperienceProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isExitingRef = useRef(isExiting);
  const [logoFailed, setLogoFailed] = useState(false);
  const [choreo, setChoreo] = useState<IntroChoreographyState>(() => computeIntroChoreography(0));

  useEffect(() => {
    isExitingRef.current = isExiting;
  }, [isExiting]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Frozen progress gate: locks current visual state the instant Enter/Skip begins exiting
  const gatedProgress = useMotionValue(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (!isExitingRef.current) {
        gatedProgress.set(latest);
      }
    });
    return () => unsubscribe();
  }, [gatedProgress, scrollYProgress]);

  const smoothProgress = useSpring(gatedProgress, {
    stiffness: 92,
    damping: 22,
    mass: 0.48,
  });

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      if (!isExitingRef.current) {
        setChoreo(computeIntroChoreography(latest));
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Smooth multi-axis cursor parallax + compass bearing for crest & portal
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const rawCompassDeg = useMotionValue(0);
  const lastAngleRef = useRef(0);

  const tiltX = useSpring(rawTiltX, { stiffness: 120, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 120, damping: 20 });
  const parallaxX = useSpring(rawParallaxX, { stiffness: 90, damping: 24 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 90, damping: 24 });
  const compassDeg = useSpring(rawCompassDeg, { stiffness: 145, damping: 22 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isExitingRef.current) return;
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const nx = (e.clientX - vw / 2) / (vw / 2);
      const ny = (e.clientY - vh / 2) / (vh / 2);

      rawTiltY.set(nx * 20);
      rawTiltX.set(-ny * 16);
      rawParallaxX.set(nx * 14);
      rawParallaxY.set(ny * 10);

      const targetDeg = computeCursorBearingDeg(e.clientX - vw / 2, e.clientY - vh / 2);
      const delta = ((targetDeg - lastAngleRef.current + 540) % 360) - 180;
      const nextAngle = lastAngleRef.current + delta;
      lastAngleRef.current = nextAngle;
      rawCompassDeg.set(nextAngle);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [rawCompassDeg, rawParallaxX, rawParallaxY, rawTiltX, rawTiltY]);

  // Warm Limestone Parchment -> Crimson Solare Dusk -> Deep Midnight Navy
  const backdropColor = useTransform(
    smoothProgress,
    [0, 0.28, 0.64, 1],
    ['#F3EDE2', '#641723', '#231320', '#0F172A']
  );

  const haloOpacity = useTransform(smoothProgress, [0, 0.35, 0.78, 1], [0.58, 0.88, 1, 0.96]);

  // Clean top title motion: only school name ("Samar Study Hall")
  const topCopyOpacity = useTransform(smoothProgress, [0, 0.16, 0.28], [1, 0.85, 0]);
  const topCopyY = useTransform(smoothProgress, [0, 0.28], [0, -52]);

  // Larger Dropping Crest descent into center of the Celestial Arch Seal
  const logoDropY = useTransform(
    smoothProgress,
    [0, 0.22, 0.55, 0.82, 1],
    [-162, -108, -28, 0, 0]
  );
  const logoScale = useTransform(
    smoothProgress,
    [0, 0.25, 0.58, 0.82, 1],
    [1.14, 1.08, 0.98, 0.9, 0.9]
  );
  const logoOrbitRotate = useTransform(smoothProgress, [0, 0.86, 1], [0, 360, 360]);

  // Sculpted Arch Portal & Concentric Circular Astrolabe kinematics (replaces square box)
  const portalY = useTransform(smoothProgress, [0, 0.28, 0.74, 1], [142, 48, 0, -10]);
  const portalScale = useTransform(smoothProgress, [0, 0.35, 0.82, 1], [0.84, 0.98, 1.04, 1.06]);
  const outerAstrolabeRotate = useTransform(smoothProgress, [0, 1], [-45, 165]);
  const innerBezelRotate = useTransform(smoothProgress, [0, 1], [90, -120]);
  const petalSpreadScale = useTransform(smoothProgress, [0, 0.45, 0.82, 1], [0.76, 1.08, 0.99, 0.99]);
  const archAuraScale = useTransform(smoothProgress, [0, 0.4, 0.85, 1], [0.82, 1.02, 1.08, 1.1]);

  // Bottom scroll prompt vs unlocked Enter button
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.7, 0.84], [1, 0.82, 0]);
  const enterOpacity = useTransform(smoothProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const enterY = useTransform(smoothProgress, [0.8, 0.92, 1], [32, 0, 0]);

  const scrollToFraction = (fraction: number) => {
    const track = trackRef.current;
    if (!track || isExiting) return;
    const maxScroll = track.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: Math.max(0, Math.round(maxScroll * fraction)),
      behavior: 'smooth',
    });
  };

  const triggerExitTransition = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    onEnter();
  };

  const isLightBackdrop = choreo.progressPct < 18;

  return (
    <div
      ref={trackRef}
      data-testid="intro-landing-experience"
      className={
        isExiting
          ? 'fixed inset-0 z-[80] w-full h-screen pointer-events-none overflow-hidden'
          : 'relative h-[330vh] w-full selection:bg-[#8B1E2B] selection:text-white'
      }
    >
      {/* Full-Viewport Portal Stage (animates out cleanly as a blooming portal on Enter) */}
      <motion.div
        style={{ backgroundColor: backdropColor }}
        initial={false}
        animate={
          isExiting
            ? {
                scale: 1.24,
                opacity: 0,
                filter: 'blur(8px)',
              }
            : {
                scale: 1,
                opacity: 1,
                filter: 'blur(0px)',
              }
        }
        transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
        className={`${
          isExiting ? 'relative h-screen' : 'sticky top-0 h-screen'
        } w-full overflow-clip flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8`}
      >
        {/* Expanding Golden Radiant Iris Flash on Enter */}
        {isExiting && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.75)_0%,rgba(245,158,11,0.38)_45%,transparent_75%)] z-50"
          />
        )}

        {/* Ambient Solare Light Field */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: haloOpacity, x: parallaxX, y: parallaxY }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(96vw,880px)] h-[min(96vw,880px)] rounded-full blur-3xl"
            style={{
              background: isLightBackdrop
                ? 'radial-gradient(circle, rgba(245,158,11,0.38) 0%, rgba(139,30,43,0.12) 52%, transparent 74%)'
                : 'radial-gradient(circle, rgba(245,158,11,0.32) 0%, rgba(139,30,43,0.38) 48%, transparent 74%)',
            }}
          />
        </motion.div>

        {/* Floating Golden Motion Particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              style={{ left: mote.left, top: mote.top, width: mote.size, height: mote.size }}
              animate={{
                y: [-16, 14, -16],
                opacity: [0.25, 0.85, 0.25],
                scale: [0.85, 1.35, 0.85],
              }}
              transition={{
                duration: mote.dur,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full ${
                isLightBackdrop ? 'bg-[#B45309]/55' : 'bg-[#FBBF24]/70'
              } shadow-[0_0_12px_rgba(245,158,11,0.6)]`}
            />
          ))}
        </div>

        {/* Clean Minimal Top Navigation */}
        <header className="relative z-30 w-full max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em]">
            {[
              { label: '01 Drop', pct: 0, threshold: 0 },
              { label: '02 Portal', pct: 0.48, threshold: 24 },
              { label: '03 Enter', pct: 0.98, threshold: 82 },
            ].map((step) => {
              const active = choreo.progressPct >= step.threshold;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => scrollToFraction(step.pct)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isLightBackdrop
                      ? active
                        ? 'text-[#8B1E2B]'
                        : 'text-stone-500 hover:text-stone-900'
                      : active
                      ? 'text-[#FBBF24]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {step.label}
                </button>
              );
            })}
          </div>

          <p
            className={`hidden md:block font-display font-bold text-sm lg:text-base tracking-[0.16em] uppercase whitespace-nowrap ${
              isLightBackdrop ? 'text-stone-900' : 'text-white'
            }`}
          >
            Samar Study Hall
          </p>

          <button
            type="button"
            data-testid="intro-skip-button"
            onClick={triggerExitTransition}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              isLightBackdrop
                ? 'border-stone-800/30 text-stone-900 hover:bg-[#8B1E2B] hover:text-white hover:border-[#8B1E2B]'
                : 'border-[#F59E0B]/45 text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#0F172A]'
            }`}
          >
            <span>Skip</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </header>

        {/* Central Spatial Stage: Clean Title + Larger Dropping Crest + Sculpted Arch & Astrolabe Seal */}
        <div
          className="relative z-20 flex-1 w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center"
          style={{ perspective: '1400px' }}
        >
          {/* Normal Minimal Intro Heading: Only School Name */}
          <motion.div
            style={{ opacity: topCopyOpacity, y: topCopyY }}
            className="pointer-events-none absolute top-[3%] sm:top-[5%] text-center px-4 max-w-2xl"
          >
            <h1
              className="font-display font-bold text-[#1A1614] text-balance tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.5rem)', lineHeight: 1.04 }}
            >
              Samar Study Hall
            </h1>
          </motion.div>

          {/* Sculpted Celestial Arch & Concentric Circular Seal Sanctuary (Target Portal) */}
          <motion.div
            data-testid="intro-crest-box"
            style={{
              y: portalY,
              scale: portalScale,
              transformStyle: 'preserve-3d',
            }}
            className="relative mt-14 sm:mt-16 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] flex items-center justify-center"
          >
            {/* Towering Casa-di-Solare Golden Dome Arch Silhouette (fades softly at base) */}
            <motion.div
              aria-hidden="true"
              style={{
                scale: archAuraScale,
                x: parallaxX,
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 96%)',
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 96%)',
              }}
              className="pointer-events-none absolute -top-12 sm:-top-16 inset-x-6 sm:inset-x-8 -bottom-2 rounded-t-full border-2 border-[#F59E0B]/70 bg-gradient-to-b from-[#F59E0B]/28 via-[#8B1E2B]/18 to-transparent shadow-[0_0_72px_rgba(245,158,11,0.3)]"
            />

            {/* Secondary Inner Cathedral Arch Contour */}
            <div
              aria-hidden="true"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 94%)',
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 94%)',
              }}
              className="pointer-events-none absolute -top-6 sm:-top-8 inset-x-12 sm:inset-x-14 bottom-4 rounded-t-full border border-[#FBBF24]/45"
            />

            {/* Sunburst Celestial Rays SVG Rotating Gently Behind Portal */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-4 sm:-inset-6 opacity-55"
            >
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {Array.from({ length: 24 }).map((_, i) => {
                  const angle = i * 15;
                  return (
                    <line
                      key={angle}
                      x1="200"
                      y1="14"
                      x2="200"
                      y2={i % 2 === 0 ? '48' : '34'}
                      stroke={isLightBackdrop ? '#8B1E2B' : '#FBBF24'}
                      strokeWidth={i % 2 === 0 ? '2' : '1'}
                      strokeOpacity={i % 2 === 0 ? '0.65' : '0.35'}
                      transform={`rotate(${angle} 200 200)`}
                    />
                  );
                })}
              </svg>
            </motion.div>

            {/* Outer Scroll-Driven Astrolabe Compass Bezel */}
            <motion.div
              style={{ rotate: outerAstrolabeRotate, scale: petalSpreadScale }}
              className="pointer-events-none absolute inset-2 sm:inset-3 rounded-full border-2 border-[#F59E0B]/60 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.22)]"
            >
              <span className="absolute -top-2 w-3.5 h-3.5 rotate-45 bg-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
              <span className="absolute -bottom-2 w-3.5 h-3.5 rotate-45 bg-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
              <span className="absolute -left-2 w-3 h-3 rotate-45 bg-[#FBBF24]" />
              <span className="absolute -right-2 w-3 h-3 rotate-45 bg-[#FBBF24]" />
            </motion.div>

            {/* Counter-Rotating Crimson & Gold Inner Dial Ring */}
            <motion.div
              style={{ rotate: innerBezelRotate, scale: petalSpreadScale }}
              className="pointer-events-none absolute inset-7 sm:inset-9 rounded-full border-[3px] border-dashed border-[#FBBF24]/70"
            />

            {/* Circular Velvet Seal Cradle Chamber (Smooth Round Sanctuary Fitting the Crest) */}
            <div
              className={`relative w-[228px] h-[228px] sm:w-[296px] sm:h-[296px] rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
                choreo.portalLocked
                  ? 'bg-[#0F172A]/90 border-[#FBBF24] shadow-[0_28px_72px_rgba(0,0,0,0.68),0_0_64px_rgba(245,158,11,0.52)]'
                  : 'bg-[#1D1017]/88 border-[#F59E0B]/60 shadow-[0_24px_60px_rgba(0,0,0,0.48)]'
              }`}
            >
              {/* Glowing Inner Ring Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full border border-[#F59E0B]/40"
                style={{
                  background: choreo.portalLocked
                    ? 'radial-gradient(circle, rgba(245,158,11,0.32) 0%, rgba(139,30,43,0.34) 54%, rgba(15,23,42,0.94) 100%)'
                    : 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, rgba(139,30,43,0.22) 55%, rgba(15,23,42,0.78) 100%)',
                }}
              />

              {/* Pulsing Lock Confirmation Aura When Seated */}
              {choreo.portalLocked && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.9, 0.55] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-4 rounded-full border-2 border-[#FBBF24]/60 shadow-[0_0_40px_rgba(251,191,36,0.45)]"
                />
              )}
            </div>

            {/* Large Dropping Official School Crest Assembly */}
            <motion.div
              data-testid="intro-dropping-crest"
              initial={{ y: -200, scale: 0.82, opacity: 0.92 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center z-[35]"
            >
              <motion.div
                style={{
                  y: logoDropY,
                  scale: logoScale,
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center"
              >
                {/* Rotating Gold Compass Alignment Ring */}
                <motion.div
                  style={{ rotate: logoOrbitRotate }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-[#F59E0B]/85"
                />

                {/* Smooth Cursor-Tracking Directional Pointer Ring */}
                <motion.div
                  style={{ rotate: compassDeg }}
                  className="absolute -inset-3 rounded-full border border-[#FBBF24]/75 flex items-start justify-center"
                >
                  <span className="-mt-2.5 block w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[13px] border-b-[#F59E0B] drop-shadow-[0_0_8px_rgba(245,158,11,0.85)]" />
                </motion.div>

                {/* Larger Official Samar Study Hall Crest Medallion */}
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full p-[6px] ssh-crest-ring shadow-[0_24px_56px_rgba(15,23,42,0.52)]">
                  <div className="w-full h-full rounded-full bg-white border-2 border-[#8B1E2B] flex items-center justify-center p-3 overflow-hidden">
                    {!logoFailed ? (
                      <img
                        src={SCHOOL_IDENTITY.logoUrl}
                        alt="Samar Study Hall school crest"
                        onError={() => setLogoFailed(true)}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-display font-bold text-4xl text-[#8B1E2B]">SSH</span>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* End-of-Scroll "Enter" Reveal Panel */}
          <motion.div
            style={{ opacity: enterOpacity, y: enterY }}
            className={`mt-6 sm:mt-8 text-center transition-all ${
              choreo.enterUnlocked && !isExiting ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <p className="font-display text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-[#FBBF24]">
              Samar Study Hall
            </p>
            <div className="mt-3 flex items-center justify-center">
              <motion.button
                type="button"
                data-testid="intro-enter-button"
                onClick={triggerExitTransition}
                whileHover={{
                  scale: 1.07,
                  y: -3,
                  boxShadow: '0 0 42px rgba(245, 158, 11, 0.78)',
                }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-3 px-11 py-4 bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0F172A] font-display font-bold text-base sm:text-lg tracking-[0.16em] uppercase border-2 border-white/85 shadow-[0_18px_44px_rgba(245,158,11,0.45)] cursor-pointer whitespace-nowrap"
              >
                <span>Enter</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Discovery Prompt */}
        <footer className="relative z-30 w-full max-w-[1360px] mx-auto flex flex-col items-center gap-3">
          <motion.button
            type="button"
            style={{ opacity: scrollCueOpacity }}
            onClick={() => scrollToFraction(Math.min(1, choreo.progressPct / 100 + 0.36))}
            className={`group flex flex-col items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer ${
              isLightBackdrop ? 'text-stone-800' : 'text-[#FBBF24]'
            }`}
          >
            <span>
              {choreo.phase === 'drop'
                ? 'Scroll to discover'
                : choreo.phase === 'descend'
                ? 'Keep scrolling'
                : 'Ready to enter'}
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className={`w-9 h-9 rounded-full inline-flex items-center justify-center border ${
                isLightBackdrop
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                  : 'bg-[#F59E0B]/20 text-[#FBBF24] border-[#F59E0B]'
              }`}
            >
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </motion.span>
          </motion.button>

          {/* Hairline Journey Progress Track */}
          <div className="w-48 sm:w-64 flex items-center gap-3">
            <Compass
              className={`w-3.5 h-3.5 shrink-0 ${
                isLightBackdrop ? 'text-[#8B1E2B]' : 'text-[#FBBF24]'
              }`}
              aria-hidden="true"
            />
            <div
              className={`flex-1 h-[2px] overflow-hidden ${
                isLightBackdrop ? 'bg-stone-900/15' : 'bg-white/20'
              }`}
            >
              <div
                className="h-full bg-[#F59E0B] transition-all duration-150"
                style={{ width: `${choreo.progressPct}%` }}
              />
            </div>
            <span
              className={`font-mono-tabular text-[11px] font-bold ${
                isLightBackdrop ? 'text-stone-700' : 'text-slate-300'
              }`}
            >
              {choreo.progressPct}%
            </span>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
