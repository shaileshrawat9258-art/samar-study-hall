import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, ChevronLeft, ChevronRight, Film, Images, X } from 'lucide-react';
import {
  GALLERY_ALBUMS,
  GALLERY_CATEGORIES,
  VIDEO_GALLERY_HIGHLIGHTS,
  filterGalleryAlbums,
  type GalleryAlbum,
  type GalleryCategory,
} from '../lib/school';

export function GallerySection() {
  const [galleryMode, setGalleryMode] = useState<'photos' | 'videos'>('photos');
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  const visibleAlbums = filterGalleryAlbums(GALLERY_ALBUMS, category);

  const openAlbum = (album: GalleryAlbum) => {
    setActiveAlbum(album);
    setPhotoIdx(0);
  };

  useEffect(() => {
    if (!activeAlbum) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveAlbum(null);
      if (event.key === 'ArrowRight') {
        setPhotoIdx((prev) => (prev + 1) % activeAlbum.photos.length);
      }
      if (event.key === 'ArrowLeft') {
        setPhotoIdx((prev) => (prev - 1 + activeAlbum.photos.length) % activeAlbum.photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAlbum]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-[#F1F5F9]/68 ssh-slate-pattern text-[#0F172A] py-20 lg:py-24 px-6 lg:px-10 overflow-hidden"
    >
      <div className="relative z-20 max-w-[1320px] mx-auto">
        {/* Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-300"
        >
          <div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B]">
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>Campus Life in Pictures · Official School Gallery</span>
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display font-bold text-[#0F172A] text-balance"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
            >
              Photo &amp; Video Gallery
            </h2>
            <p className="mt-3 max-w-2xl text-base sm:text-[18px] text-slate-700 leading-[1.6]">
              Explore school excursions, Stargazing Nights, Wonder Brains workshops, Class XII Career
              Counselling, Mother&apos;s Day, Earth Day, Report Card celebrations, and sporting laurels.
            </p>
          </div>

          {/* Photo vs Video Mode Toggle */}
          <div className="flex items-center gap-2 self-start lg:self-end">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setGalleryMode('photos')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] border transition-all whitespace-nowrap shrink-0 ${
                galleryMode === 'photos'
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B] shadow-[0_0_20px_rgba(139,30,43,0.3)]'
                  : 'bg-white/90 text-slate-800 border-slate-300 hover:border-[#8B1E2B]'
              }`}
            >
              <Images className="w-4 h-4" aria-hidden="true" />
              <span>Photo Albums ({GALLERY_ALBUMS.length})</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setGalleryMode('videos')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] border transition-all whitespace-nowrap shrink-0 ${
                galleryMode === 'videos'
                  ? 'bg-[#8B1E2B] text-white border-[#8B1E2B] shadow-[0_0_20px_rgba(139,30,43,0.3)]'
                  : 'bg-white/90 text-slate-800 border-slate-300 hover:border-[#8B1E2B]'
              }`}
            >
              <Film className="w-4 h-4" aria-hidden="true" />
              <span>Video Highlights ({VIDEO_GALLERY_HIGHLIGHTS.length})</span>
            </motion.button>
          </div>
        </motion.div>

        {galleryMode === 'photos' ? (
          <>
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter photo gallery albums by category"
              className="mt-7 flex flex-wrap gap-2.5"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative min-h-[42px] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] border transition-all whitespace-nowrap shrink-0 hover:shadow-[0_0_16px_rgba(245,158,11,0.3)] ${
                      active
                        ? 'text-white border-[#0F172A]'
                        : 'bg-white/90 text-slate-800 border-slate-200 hover:border-[#8B1E2B]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-cat-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 bg-[#0F172A]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Asymmetric Curated Album Grid (Lead Spotlight + Glowing Pop-Up Cards) */}
            <div
              data-testid="gallery-albums-grid"
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {visibleAlbums.map((album, idx) => {
                const imgBroken = failedImages[album.id];
                const isLead = idx === 0;
                return (
                  <motion.button
                    key={album.id}
                    type="button"
                    data-testid={`gallery-album-${album.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25) }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onClick={() => openAlbum(album)}
                    className={`ssh-glow-card group text-left bg-white/88 backdrop-blur-sm border border-slate-200 hover:border-[#F59E0B] flex flex-col justify-between overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E2B] ${
                      isLead ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div
                        className={`relative bg-[#0F172A] overflow-hidden ${
                          isLead ? 'h-64 sm:h-72' : 'h-52'
                        }`}
                      >
                        {!imgBroken ? (
                          <img
                            src={album.coverUrl}
                            alt={album.title}
                            loading="lazy"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [album.id]: true }))
                            }
                            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#8B1E2B] text-[#FBBF24] font-display font-bold text-lg px-4 text-center">
                            {album.title}
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-tabular font-semibold uppercase tracking-[0.08em] text-white">
                          <span>{album.category}</span>
                          <span className="text-[#FBBF24]">{album.photoCountLabel}</span>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="font-display font-bold text-lg text-[#0F172A] group-hover:text-[#8B1E2B] transition-colors leading-snug">
                          {album.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {album.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-[0.08em] text-[#8B1E2B]">
                      <span>Open Album ({album.photos.length} Previews)</span>
                      <span
                        aria-hidden="true"
                        className="group-hover:translate-x-1.5 transition-transform"
                      >
                        →
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </>
        ) : (
          /* Video Highlights Archive Grid */
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEO_GALLERY_HIGHLIGHTS.map((vid, idx) => (
              <motion.article
                key={vid.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -7, scale: 1.02 }}
                className="ssh-glow-dark-card bg-[#0F172A]/90 backdrop-blur-sm text-white p-6 border-t-4 border-t-[#8B1E2B] hover:border-[#F59E0B] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tabular text-[#FBBF24]">
                    <span className="uppercase tracking-[0.1em]">{vid.category}</span>
                    <span>{vid.dateLabel}</span>
                  </div>
                  <h3 className="mt-3 font-display font-bold text-xl text-white">
                    {vid.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {vid.description}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-slate-800 text-xs uppercase tracking-[0.1em] text-[#FBBF24]">
                  Samar Study Hall Media Archive
                </p>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Album Lightbox Modal */}
      <AnimatePresence>
        {activeAlbum && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="album-lightbox-title"
            data-testid="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/92 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative w-full max-w-4xl bg-[#0F172A] text-white border border-[#F59E0B]/40 p-5 sm:p-8 shadow-2xl my-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <p className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[#FBBF24]">
                    {activeAlbum.category} · {photoIdx + 1} of {activeAlbum.photos.length} ({activeAlbum.photoCountLabel})
                  </p>
                  <h3
                    id="album-lightbox-title"
                    className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white"
                  >
                    {activeAlbum.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{activeAlbum.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveAlbum(null)}
                  aria-label="Close album viewer"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[#8B1E2B] text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Active Photo Stage */}
              <div className="relative mt-5 bg-black/50 border border-slate-800 aspect-[16/10] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeAlbum.photos[photoIdx]}
                    src={activeAlbum.photos[photoIdx]}
                    alt={`${activeAlbum.title} — photo ${photoIdx + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="max-w-full max-h-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  aria-label="Previous album photo"
                  onClick={() =>
                    setPhotoIdx(
                      (prev) => (prev - 1 + activeAlbum.photos.length) % activeAlbum.photos.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#0F172A]/85 border border-[#F59E0B]/50 text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#0F172A]"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-label="Next album photo"
                  onClick={() => setPhotoIdx((prev) => (prev + 1) % activeAlbum.photos.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#0F172A]/85 border border-[#F59E0B]/50 text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#0F172A]"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Thumbnail Strip */}
              <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-1">
                {activeAlbum.photos.map((photoUrl, idx) => {
                  const selected = idx === photoIdx;
                  return (
                    <button
                      key={photoUrl}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`w-20 h-14 shrink-0 overflow-hidden border-2 transition-all ${
                        selected
                          ? 'border-[#F59E0B] opacity-100 scale-105'
                          : 'border-transparent opacity-60 hover:opacity-90'
                      }`}
                    >
                      <img src={photoUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
