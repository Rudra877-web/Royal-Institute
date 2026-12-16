import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Expand } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/instituteData';
import type { LightboxSlide } from './ResultsShowcase';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

interface GalleryMasonryProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

export function GalleryMasonry({ onOpenLightbox }: GalleryMasonryProps) {
  const [filter, setFilter] = useState<'all' | 'cricket' | 'picnic'>('all');

  const items = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const handleItemClick = (item: GalleryItem) => {
    const slides: LightboxSlide[] = items.map((g) => ({
      src: g.src,
      caption: g.title,
      subtitle: g.subtitle,
    }));
    const idx = items.findIndex((g) => g.id === item.id);
    onOpenLightbox(slides, Math.max(0, idx));
  };

  return (
    <section
      id="gallery"
      className="theme-surface relative py-20 sm:py-28 bg-[#0E1832] dark:bg-[#070E1F] text-white overflow-hidden scroll-mt-20"
    >
      <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#244B91]/40 dark:bg-[#244B91]/35 blur-[130px]" />
      <div className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-[#D6B46A]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            variants={sectionHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6B46A] mb-3">
              <Camera className="w-4 h-4" />
              <span>Life at Royal Institute</span>
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF9F6]">
              Beyond Textbooks: Cricket, Tours &amp; Celebrations
            </h2>
            <p className="mt-3 text-base text-white/75">
              Authentic moments from our Royal Cricket League tournaments, trophies, and annual
              student picnics—building friendships and energy alongside focused academics.
            </p>
          </motion.div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
            {[
              { id: 'all', label: 'All Moments (14)' },
              { id: 'cricket', label: 'Royal Cricket League (2)' },
              { id: 'picnic', label: 'Annual Picnics (12)' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as 'all' | 'cricket' | 'picnic')}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[#101B35]'
                      : 'bg-white/8 text-white/80 border border-white/15 hover:border-[#D6B46A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#D6B46A] -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          <AnimatePresence>
            {items.map((item) => (
              <motion.figure
                key={item.id}
                layout
                data-cursor="view"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                onClick={() => handleItemClick(item)}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-[#162343] border border-white/12 cursor-pointer shadow-xl"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091124]/90 via-[#091124]/25 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#091124]/85 border border-[#D6B46A]/45 px-2.5 py-1 text-[11px] font-semibold text-[#D6B46A]">
                      {item.badge}
                    </span>
                    <span className="h-8 w-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <figcaption className="font-serif-display text-base font-semibold text-white">
                      {item.title}
                    </figcaption>
                    <p className="text-xs text-white/75 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
