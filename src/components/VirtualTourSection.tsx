import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Expand,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  VIRTUAL_TOUR_VIEWPOINTS,
  normalizePanoramaYaw,
  stepTourViewpoint,
  type VirtualTourHotspot,
  type VirtualTourViewpoint,
} from '../lib/school';

export function VirtualTourSection({
  requestedViewId,
}: {
  requestedViewId?: VirtualTourViewpoint['id'];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [panOffsetPct, setPanOffsetPct] = useState(0); // -26% .. +26%
  const [tiltOffsetPct, setTiltOffsetPct] = useState(0); // -5% .. +5%
  const [zoomLevel, setZoomLevel] = useState<1.28 | 1.5 | 1.75>(1.28);
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<VirtualTourHotspot | null>(
    VIRTUAL_TOUR_VIEWPOINTS[0].hotspots[0]
  );
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [mouseLook, setMouseLook] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number; pan: number; tilt: number } | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const viewpoint = VIRTUAL_TOUR_VIEWPOINTS[activeIdx];

  useEffect(() => {
    if (!requestedViewId) return;
    const matchIdx = VIRTUAL_TOUR_VIEWPOINTS.findIndex((v) => v.id === requestedViewId);
    if (matchIdx >= 0) {
      setActiveIdx(matchIdx);
      setPanOffsetPct(0);
      setTiltOffsetPct(0);
      setActiveHotspot(VIRTUAL_TOUR_VIEWPOINTS[matchIdx].hotspots[0]);
    }
  }, [requestedViewId]);

  // Smooth continuous auto-pan when Auto Orbit is active
  useEffect(() => {
    if (!autoOrbit || isDragging) return;
    let rafId = 0;
    let direction = 1;
    let currentPan = panOffsetPct;

    const tick = () => {
      currentPan += 0.08 * direction;
      if (currentPan >= 22) direction = -1;
      if (currentPan <= -22) direction = 1;
      setPanOffsetPct(Number(currentPan.toFixed(2)));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoOrbit, isDragging]);

  const selectViewpoint = (idx: number) => {
    setActiveIdx(idx);
    setPanOffsetPct(0);
    setTiltOffsetPct(0);
    setActiveHotspot(VIRTUAL_TOUR_VIEWPOINTS[idx].hotspots[0]);
  };

  const clampPan = (val: number) => Math.max(-26, Math.min(26, val));
  const clampTilt = (val: number) => Math.max(-5.5, Math.min(5.5, val));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    setAutoOrbit(false);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pan: panOffsetPct,
      tilt: tiltOffsetPct,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (rect) {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMouseLook({ x: nx, y: ny });
    }

    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPanOffsetPct(clampPan(dragStartRef.current.pan + dx * 0.055));
    setTiltOffsetPct(clampTilt(dragStartRef.current.tilt + dy * 0.025));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const headingDeg = Math.round(normalizePanoramaYaw(viewpoint.defaultYawDeg - panOffsetPct * 3.5));

  return (
    <section
      id="virtual-tour"
      data-testid="virtual-tour-section"
      aria-labelledby="virtual-tour-heading"
      className="relative bg-[#0F172A] text-white py-20 lg:py-26 px-6 lg:px-10 border-y border-[#F59E0B]/25 overflow-clip"
    >
      {/* Subtle architectural radial lighting matching Samar Study Hall brand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 15%, rgba(139,30,43,0.34) 0%, rgba(245,158,11,0.12) 45%, transparent 80%)',
        }}
      />

      <div className="relative z-20 max-w-[1340px] mx-auto">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-700/80"
        >
          <div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Immersive 360° Campus Walk · Panoramic Exploration</span>
            </p>
            <h2
              id="virtual-tour-heading"
              className="mt-2 font-display font-bold text-white text-balance"
              style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)', lineHeight: 1.06 }}
            >
              Virtual Campus Tour Gallery
            </h2>
            <p className="mt-3 max-w-2xl text-base sm:text-[18px] text-slate-300 leading-[1.6]">
              Drag across each panoramic viewpoint or click glowing campus markers to inspect our
              Central Research Library, CBSE Science &amp; Robotics Labs, and 2-Acre Sports Grounds.
            </p>
          </div>

          {/* Live Telemetry Compass & Quick Arrows */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div className="px-4 py-2.5 bg-slate-900/90 border border-[#F59E0B]/40 flex items-center gap-3">
              <Compass className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-[0.1em] text-slate-200">
                Heading <strong className="text-[#FBBF24]">{headingDeg}°</strong>
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => selectViewpoint(stepTourViewpoint(activeIdx, -1, VIRTUAL_TOUR_VIEWPOINTS.length))}
              aria-label="Previous panoramic campus viewpoint"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#8B1E2B] text-white border border-[#F59E0B]/40 hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => selectViewpoint(stepTourViewpoint(activeIdx, 1, VIRTUAL_TOUR_VIEWPOINTS.length))}
              aria-label="Next panoramic campus viewpoint"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#8B1E2B] text-white border border-[#F59E0B]/40 hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>

        {/* Main Interactive Panoramic Viewport Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={viewportRef}
              data-testid="virtual-tour-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseLeave={() => setMouseLook({ x: 0, y: 0 })}
              style={{ perspective: '1400px' }}
              className={`relative aspect-[16/9] min-h-[320px] sm:min-h-[420px] bg-slate-950 border-2 border-[#F59E0B]/45 overflow-clip select-none shadow-[0_26px_64px_rgba(0,0,0,0.5)] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <motion.div
                key={viewpoint.id}
                initial={{ opacity: 0.85, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
                style={{
                  transform: `rotateY(${(-mouseLook.x * 2.4).toFixed(2)}deg) rotateX(${(
                    mouseLook.y * 1.8
                  ).toFixed(2)}deg)`,
                  transition: isDragging ? 'none' : 'transform 220ms ease-out',
                }}
              >
                {/* Panoramic Image Canvas with Seamless Pan + Zoom */}
                <div
                  className="relative w-full h-full flex items-center justify-center"
                  style={{
                    transform: `translate3d(${panOffsetPct - mouseLook.x * 2.2}%, ${
                      tiltOffsetPct - mouseLook.y * 1.5
                    }%, 0) scale(${zoomLevel})`,
                    transition: isDragging ? 'none' : 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {!failedImgs[viewpoint.id] ? (
                    <img
                      data-testid="virtual-tour-main-img"
                      src={viewpoint.imageUrl}
                      alt={`${viewpoint.title} — interactive 360 panoramic campus viewpoint`}
                      draggable={false}
                      onError={() =>
                        setFailedImgs((prev) => ({ ...prev, [viewpoint.id]: true }))
                      }
                      className="w-full h-full object-cover object-center pointer-events-none"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#8B1E2B] via-[#0F172A] to-[#6D141F]" />
                  )}

                  {/* Interactive Glowing Campus Hotspot Markers Inside Panorama */}
                  {viewpoint.hotspots.map((spot) => {
                    const selected = activeHotspot?.id === spot.id;
                    const clampedX = Math.min(70, Math.max(28, spot.xPercent));
                    const clampedY = Math.min(60, Math.max(24, spot.yPercent));
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        data-testid={`tour-hotspot-${spot.id}`}
                        aria-label={`Inspect ${spot.label}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspot(spot);
                        }}
                        onMouseEnter={() => setActiveHotspot(spot)}
                        style={{ left: `${clampedX}%`, top: `${clampedY}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 border max-w-[165px] sm:max-w-none transition-all duration-200 ${
                          selected
                            ? 'bg-[#F59E0B] text-[#0F172A] border-white scale-105 shadow-[0_0_26px_rgba(245,158,11,0.9)]'
                            : 'bg-[#0F172A]/88 text-[#FBBF24] border-[#F59E0B] hover:bg-[#8B1E2B] hover:text-white hover:scale-105 shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                        }`}
                      >
                        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] truncate sm:whitespace-nowrap">
                          {spot.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Measured Panorama Top/Bottom Edge Scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0F172A]/80 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F172A]/90 to-transparent"
              />

              {/* Top Overlay Caption */}
              <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-4 text-xs">
                <span className="px-3 py-1 bg-[#8B1E2B]/90 border border-[#F59E0B]/50 font-bold uppercase tracking-[0.12em] text-[#FBBF24]">
                  {viewpoint.locationCode} · Drag to Look Around
                </span>
                <span className="hidden sm:inline font-mono-tabular text-slate-200 bg-[#0F172A]/75 px-3 py-1 border border-slate-700">
                  {viewpoint.capacityLabel}
                </span>
              </div>

              {/* Bottom Interactive Panorama Control Bar */}
              <div className="absolute bottom-3 sm:bottom-4 left-3 right-3 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 z-30">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setPanOffsetPct((p) => clampPan(p + 10))}
                    aria-label="Pan view left"
                    className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#0F172A]/90 border border-slate-600 hover:border-[#F59E0B] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap"
                  >
                    ← Pan Left
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanOffsetPct((p) => clampPan(p - 10))}
                    aria-label="Pan view right"
                    className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#0F172A]/90 border border-slate-600 hover:border-[#F59E0B] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap"
                  >
                    Pan Right →
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoOrbit((prev) => !prev)}
                    aria-pressed={autoOrbit}
                    className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 border text-[10px] sm:text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap transition-colors ${
                      autoOrbit
                        ? 'bg-[#F59E0B] text-[#0F172A] border-[#FBBF24]'
                        : 'bg-[#0F172A]/90 text-[#FBBF24] border-slate-600 hover:border-[#F59E0B]'
                    }`}
                  >
                    {autoOrbit ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause Pan</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Auto-Pan</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Zoom out panoramic view"
                    onClick={() =>
                      setZoomLevel((z) => (z === 1.75 ? 1.5 : z === 1.5 ? 1.28 : 1.28))
                    }
                    className="w-8 h-8 inline-flex items-center justify-center bg-[#0F172A]/90 border border-slate-600 hover:border-[#F59E0B] text-white"
                  >
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="px-2 py-1 bg-[#0F172A]/90 border border-slate-700 font-mono-tabular text-[11px] text-[#FBBF24]">
                    {zoomLevel.toFixed(2)}x
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in panoramic view"
                    onClick={() =>
                      setZoomLevel((z) => (z === 1.28 ? 1.5 : z === 1.5 ? 1.75 : 1.75))
                    }
                    className="w-8 h-8 inline-flex items-center justify-center bg-[#0F172A]/90 border border-slate-600 hover:border-[#F59E0B] text-white"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Reset camera heading"
                    onClick={() => {
                      setPanOffsetPct(0);
                      setTiltOffsetPct(0);
                      setZoomLevel(1.28);
                      setAutoOrbit(false);
                    }}
                    className="w-8 h-8 inline-flex items-center justify-center bg-[#0F172A]/90 border border-slate-600 hover:border-[#F59E0B] text-[#FBBF24]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Active Viewpoint & Hotspot Inspector Panel */}
          <div className="lg:col-span-4 bg-slate-900/82 backdrop-blur-sm border border-slate-700/80 border-t-4 border-t-[#F59E0B] p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_46px_rgba(0,0,0,0.38)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                Viewpoint 0{activeIdx + 1} / 0{VIRTUAL_TOUR_VIEWPOINTS.length}
              </p>
              <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white">
                {viewpoint.title}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-amber-300">
                {viewpoint.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.65] text-slate-300">
                {viewpoint.description}
              </p>

              {/* Active Hotspot Detail Readout */}
              {activeHotspot && (
                <motion.div
                  key={activeHotspot.id}
                  initial={{ opacity: 1, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  data-testid="active-hotspot-inspector"
                  className="mt-6 p-4 bg-[#8B1E2B]/85 border border-[#F59E0B]/55 shadow-[0_0_24px_rgba(245,158,11,0.18)]"
                >
                  <div className="flex items-center gap-2 text-[#FBBF24] text-xs font-bold uppercase tracking-[0.12em]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{activeHotspot.zone}</span>
                  </div>
                  <h4 className="mt-1 font-display font-bold text-lg text-white">
                    {activeHotspot.label}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {activeHotspot.summary}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Hotspot Quick List */}
            <div className="mt-6 pt-5 border-t border-slate-700/80">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-2.5">
                Interactive Zone Markers
              </p>
              <div className="space-y-2">
                {viewpoint.hotspots.map((spot) => {
                  const isCurrent = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot)}
                      className={`w-full text-left px-3.5 py-2.5 text-xs font-semibold border transition-all flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#F59E0B] text-[#0F172A] border-[#FBBF24] shadow-[0_0_16px_rgba(245,158,11,0.4)]'
                          : 'bg-slate-800/75 text-slate-200 border-slate-700 hover:border-[#F59E0B] hover:text-white'
                      }`}
                    >
                      <span>{spot.label}</span>
                      <span className="font-mono-tabular text-[10px] opacity-80">{spot.zone}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Viewpoint Selector Cards (Glowing Pop-Up Cards) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {VIRTUAL_TOUR_VIEWPOINTS.map((vp, idx) => {
            const active = idx === activeIdx;
            return (
              <motion.button
                key={vp.id}
                type="button"
                data-testid={`tour-viewpoint-tab-${vp.id}`}
                onClick={() => selectViewpoint(idx)}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`ssh-glow-dark-card group text-left p-4 border flex items-center gap-4 transition-all ${
                  active
                    ? 'bg-[#8B1E2B]/90 border-[#F59E0B] shadow-[0_0_32px_rgba(245,158,11,0.34)]'
                    : 'bg-slate-900/80 border-slate-700/80 hover:border-[#F59E0B]'
                }`}
              >
                <div className="w-24 h-16 shrink-0 overflow-hidden border border-white/20 bg-slate-950">
                  <img
                    src={vp.imageUrl}
                    alt={vp.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                    0{idx + 1} · {vp.locationCode}
                  </p>
                  <p className="mt-0.5 font-display font-bold text-lg text-white truncate">
                    {vp.title}
                  </p>
                  <p className="text-xs text-slate-300 truncate">{vp.capacityLabel}</p>
                </div>
                <Expand className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
