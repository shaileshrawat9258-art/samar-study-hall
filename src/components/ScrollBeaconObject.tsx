import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import {
  LOGO_WATERMARK_OPACITY_RANGE,
  POP_OVERLAY_SELECTOR,
  POP_TRIGGER_SELECTOR,
  SCHOOL_IDENTITY,
  computeCursorBearingDeg,
  shouldHideScrollLogo,
} from '../lib/school';

/**
 * Kinetic 3D School Crest Watermark Medallion.
 * Houses the official Samar Study Hall crest logo behind translucent architectural sections
 * at a light watermark intensity so foreground popped icons & explanations stay effortless to read,
 * and automatically hides whenever the user hovers a popped icon/card or opens a popup overlay.
 */
export function ScrollBeaconObject() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [isHoveringPopTarget, setIsHoveringPopTarget] = useState(false);
  const [hasActiveOverlay, setHasActiveOverlay] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.45,
  });

  // Smooth spring-damped cursor direction tracking (position + 3D look + directional needle)
  const rawPointerTiltY = useMotionValue(0);
  const rawPointerTiltX = useMotionValue(0);
  const rawDriftX = useMotionValue(0);
  const rawDriftY = useMotionValue(0);
  const rawCompassDeg = useMotionValue(0);
  const lastAngleRef = useRef(0);

  const pointerTiltX = useSpring(rawPointerTiltX, { stiffness: 120, damping: 20, mass: 0.4 });
  const pointerTiltY = useSpring(rawPointerTiltY, { stiffness: 120, damping: 20, mass: 0.4 });
  const driftX = useSpring(rawDriftX, { stiffness: 95, damping: 22, mass: 0.55 });
  const driftY = useSpring(rawDriftY, { stiffness: 95, damping: 22, mass: 0.55 });
  const compassDeg = useSpring(rawCompassDeg, { stiffness: 140, damping: 22, mass: 0.35 });

  useEffect(() => {
    const syncPointerHoverPop = (eventTarget: EventTarget | null) => {
      if (eventTarget && eventTarget instanceof Element) {
        const hitPopTrigger = Boolean(eventTarget.closest(POP_TRIGGER_SELECTOR));
        setIsHoveringPopTarget(hitPopTrigger);
        return;
      }
      setIsHoveringPopTarget(false);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') {
        syncPointerHoverPop(event.target);

        const vw = window.innerWidth || 1440;
        const vh = window.innerHeight || 900;
        const dx = event.clientX - vw / 2;
        const dy = event.clientY - vh / 2;
        const nx = dx / (vw / 2);
        const ny = dy / (vh / 2);

        rawDriftX.set(nx * 88);
        rawDriftY.set(ny * 54);
        rawPointerTiltY.set(nx * 24);
        rawPointerTiltX.set(-ny * 22);

        const targetDeg = computeCursorBearingDeg(dx, dy);
        const delta = ((targetDeg - lastAngleRef.current + 540) % 360) - 180;
        const nextAngle = lastAngleRef.current + delta;
        lastAngleRef.current = nextAngle;
        rawCompassDeg.set(nextAngle);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      syncPointerHoverPop(event.target);
    };

    const handlePointerOut = (event: PointerEvent) => {
      const next = event.relatedTarget;
      if (next && next instanceof Element) {
        setIsHoveringPopTarget(Boolean(next.closest(POP_TRIGGER_SELECTOR)));
      } else {
        setIsHoveringPopTarget(false);
      }
    };

    const handleWindowLeave = () => {
      setIsHoveringPopTarget(false);
    };

    const checkActiveOverlays = () => {
      setHasActiveOverlay(Boolean(document.querySelector(POP_OVERLAY_SELECTOR)));
    };

    checkActiveOverlays();
    const observer = new MutationObserver(checkActiveOverlays);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });
    document.addEventListener('mouseleave', handleWindowLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('mouseleave', handleWindowLeave);
    };
  }, [rawCompassDeg, rawDriftX, rawDriftY, rawPointerTiltX, rawPointerTiltY]);

  const isLogoHidden = shouldHideScrollLogo({ isHoveringPopTarget, hasActiveOverlay });

  // Multi-axis scroll rotation blended seamlessly with pointer aim
  const scrollRotateX = useTransform(
    smoothProgress,
    [0, 0.16, 0.35, 0.55, 0.78, 1],
    [4, 22, -18, 22, -16, 6]
  );
  const scrollRotateY = useTransform(
    smoothProgress,
    [0, 0.2, 0.42, 0.65, 0.85, 1],
    [0, -28, 32, -26, 24, 0]
  );
  const outerRingRotate = useTransform(smoothProgress, [0, 1], [0, 460]);
  const gimbalRotate = useTransform(smoothProgress, [0, 1], [18, -380]);
  const crestTilt = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, 10, -10, 12, 0]);
  const objectScale = useTransform(
    smoothProgress,
    [0, 0.2, 0.5, 0.8, 1],
    [0.95, 1.06, 1.12, 1.04, 0.95]
  );

  // Subtle lighter watermark intensity so foreground icons & text read effortlessly
  const objectOpacity = useTransform(
    smoothProgress,
    [0, 0.2, 0.5, 0.8, 1],
    [...LOGO_WATERMARK_OPACITY_RANGE]
  );

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-beacon-object"
      data-hidden-by-pop={isLogoHidden ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-[15] flex items-center justify-center overflow-hidden"
      style={{ perspective: '1300px' }}
    >
      {/* Faint central axis hairline */}
      <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#8B1E2B]/10 to-transparent" />

      <motion.div
        animate={{
          opacity: isLogoHidden ? 0 : 1,
          scale: isLogoHidden ? 0.92 : 1,
        }}
        transition={{
          duration: isLogoHidden ? 0.14 : 0.26,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex items-center justify-center"
      >
        <motion.div
          style={{
            opacity: objectOpacity,
            scale: objectScale,
            x: driftX,
            y: driftY,
            rotateX: pointerTiltX,
            rotateY: pointerTiltY,
            transformStyle: 'preserve-3d',
          }}
          className="relative flex items-center justify-center will-change-transform"
        >
          <motion.div
            data-testid="school-logo-3d-core"
            style={{
              rotateX: scrollRotateX,
              rotateY: scrollRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-60 h-60 sm:w-76 sm:h-76 lg:w-[330px] lg:h-[330px] flex items-center justify-center"
          >
            {/* Soft Atmospheric Crimson & Gold Aura (kept light & diffused) */}
            <div
              className="absolute -inset-6 rounded-full opacity-35 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,158,11,0.34) 0%, rgba(139,30,43,0.22) 54%, transparent 78%)',
                transform: 'translateZ(-40px)',
              }}
            />

            {/* Layer 1 (-22px): Soft Orbital Octagon */}
            <motion.svg
              style={{ rotate: outerRingRotate, transform: 'translateZ(-22px)' }}
              viewBox="0 0 220 220"
              fill="none"
              className="absolute inset-0 w-full h-full"
            >
              <circle
                cx="110"
                cy="110"
                r="102"
                stroke="#8B1E2B"
                strokeOpacity="0.45"
                strokeWidth="1.8"
                strokeDasharray="8 6"
              />
              <circle
                cx="110"
                cy="110"
                r="90"
                stroke="#F59E0B"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
              <polygon
                points="110,8 180,38 212,110 180,182 110,212 40,182 8,110 40,38"
                stroke="#F59E0B"
                strokeOpacity="0.65"
                strokeWidth="1.4"
                fill="#0F172A"
                fillOpacity="0.06"
              />
              <circle cx="110" cy="8" r="4" fill="#F59E0B" fillOpacity="0.7" />
              <circle cx="110" cy="212" r="4" fill="#F59E0B" fillOpacity="0.7" />
              <circle cx="8" cy="110" r="4" fill="#8B1E2B" fillOpacity="0.7" />
              <circle cx="212" cy="110" r="4" fill="#8B1E2B" fillOpacity="0.7" />
            </motion.svg>

            {/* Layer 2 (+10px): Soft Cursor-Following Directional Pointer Ring */}
            <motion.div
              data-testid="logo-cursor-pointer-ring"
              style={{
                rotate: compassDeg,
                transform: 'translateZ(10px)',
              }}
              className="absolute inset-1 rounded-full border border-[#FBBF24]/50 flex items-start justify-center"
            >
              <span
                className="-mt-2 block w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[12px] border-b-[#F59E0B]/85"
              />
            </motion.div>

            {/* Layer 3 (+18px): 3D Tilted Gyroscope Orbit */}
            <motion.div
              style={{
                rotate: gimbalRotate,
                transform: 'translateZ(18px) rotateX(60deg)',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-6 rounded-full border border-[#F59E0B]/55"
            />

            {/* Layer 4 (+42px): Lighter Official Samar Study Hall School Crest */}
            <motion.div
              style={{ rotate: crestTilt, transform: 'translateZ(42px)' }}
              className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-[5px] ssh-crest-ring opacity-90 shadow-[0_14px_32px_rgba(15,23,42,0.18)]"
            >
              <div className="w-full h-full rounded-full bg-white/90 border border-[#8B1E2B]/65 flex items-center justify-center p-3 overflow-hidden">
                {!logoFailed ? (
                  <img
                    src={SCHOOL_IDENTITY.logoUrl}
                    alt="Samar Study Hall Rotating 3D Emblem"
                    onError={() => setLogoFailed(true)}
                    className="w-full h-full object-contain opacity-85"
                  />
                ) : (
                  <span className="font-display font-bold text-3xl text-[#8B1E2B]/80">SSH</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
