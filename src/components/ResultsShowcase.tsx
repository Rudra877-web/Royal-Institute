import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ZoomIn, Sparkles, Flame } from 'lucide-react';
import { VERIFIED_RESULTS, ResultPoster } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

export interface LightboxSlide {
  src: string;
  caption: string;
  subtitle?: string;
}

interface ResultsShowcaseProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

const YEAR_FILTERS = ['All', '2026', '2025', '2024'] as const;
const CATEGORY_FILTERS = [
  'All',
  'Board & Chemistry',
  'NEET / JEE / GUJCET',
  'Std. 11th Toppers',
] as const;

export function ResultsShowcase({ onOpenLightbox }: ResultsShowcaseProps) {
  const [selectedYear, setSelectedYear] = useState<(typeof YEAR_FILTERS)[number]>('All');
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORY_FILTERS)[number]>('All');

  const filteredResults = useMemo(() => {
    return VERIFIED_RESULTS.filter((item) => {
      const yearOk = selectedYear === 'All' || item.year === selectedYear;
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      return yearOk && catOk;
    });
  }, [selectedYear, selectedCategory]);

  const handleOpenPoster = (poster: ResultPoster) => {
    const slides: LightboxSlide[] = filteredResults.map((r) => ({
      src: r.src,
      caption: r.title,
      subtitle: r.subtitle,
    }));
    const idx = filteredResults.findIndex((r) => r.id === poster.id);
    onOpenLightbox(slides, Math.max(0, idx));
  };

  const handleOpenCrashCourse = () => {
    onOpenLightbox(
      [
        {
          src: '/assets/pic.Ch/ads/Crash Course.jpeg',
          caption: 'Std. 11th–12th Science & Chemistry Crash Course (JEE • NEET • Boards)',
          subtitle:
            'Parikh Sir (M.Sc., B.Ed.) • Orange Mall, Chandkheda & Urja Complex, Motera • 98986 67790',
        },
      ],
      0
    );
  };

  return (
    <section
      id="results"
      className="theme-surface relative py-20 sm:py-28 bg-[#F3EFE6] dark:bg-[#091124] text-[#202633] dark:text-[#E4E7F0] border-t border-[#101B35]/10 dark:border-white/10 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            variants={sectionHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] dark:text-[#D6B46A] mb-3">
              <Award className="w-4 h-4 text-[#D6B46A]" />
              <span>Verified Board &amp; Entrance Results</span>
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35] dark:text-[#FAF9F6]">
              Royal Stars — Proven Academic Outcomes
            </h2>
            <p className="mt-3 text-base text-[#202633]/80 dark:text-white/75">
              Authentic Board, NEET, JEE Mains, GUJCET &amp; School Topper result sheets from
              Parikh Sir’s batches. Click any result sheet to inspect full details.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-3"
          >
            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#101B35] dark:bg-[#16264B] text-white px-5 py-3.5 shadow-lg border border-[#D6B46A]/35">
              <Sparkles className="w-5 h-5 text-[#D6B46A] shrink-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-bold text-[#D6B46A]">Verified: </span>
                <span>99/100 Chem • 621 NEET • 97.76 PR JEE • 97.41 PR GSEB</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenCrashCourse}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#D6B46A]/55 bg-white dark:bg-[#121F3D] px-4 py-3.5 text-xs font-bold text-[#101B35] dark:text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#101B35] transition-colors cursor-pointer shadow-xs"
            >
              <Flame className="w-4 h-4 text-[#C49A45]" />
              <span>12th Crash Course Poster</span>
            </button>
          </motion.div>
        </div>

        {/* Verified Toppers Infinite Marquee (Pauses on Hover) */}
        <div
          className="marquee-wrapper relative overflow-hidden mb-10 rounded-2xl border border-[#101B35]/10 dark:border-[#D4AF37]/25 bg-white/80 dark:bg-[#101B35]/75 py-3"
          aria-label="Verified student toppers marquee"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#F3EFE6] dark:from-[#091124] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#F3EFE6] dark:from-[#091124] to-transparent" />
          <div className="marquee-track items-center gap-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-4 shrink-0 pr-4">
                {VERIFIED_RESULTS.flatMap((poster) =>
                  poster.highlights.map((h) => ({ ...h, year: poster.year, id: poster.id }))
                ).map((item, idx) => (
                  <div
                    key={`${dup}-${item.id}-${item.name}-${idx}`}
                    className="inline-flex items-center gap-2.5 rounded-xl border border-[#101B35]/10 dark:border-white/12 bg-[#FAF9F6] dark:bg-[#0D1730] px-4 py-2 text-xs whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                    <span className="font-bold text-[#101B35] dark:text-white">{item.name}</span>
                    <span className="font-semibold text-[#9E7827] dark:text-[#F5D77A]">
                      {item.score}
                    </span>
                    <span className="text-[#202633]/65 dark:text-white/55">
                      • {item.exam} ({item.year})
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Animated Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#101B35]/10 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter results by year">
            {YEAR_FILTERS.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white dark:text-[#101B35]'
                      : 'bg-white dark:bg-[#121F3D] text-[#202633]/80 dark:text-white/80 border border-[#101B35]/12 dark:border-white/12 hover:border-[#244B91] dark:hover:border-[#D6B46A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="resultsYearPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#101B35] dark:bg-[#D6B46A] -z-0"
                    />
                  )}
                  <span className="relative z-10">
                    {year === 'All' ? 'All Years (7)' : `Year ${year}`}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter results by category">
            {CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white/85 dark:bg-[#121F3D] text-[#202633]/75 dark:text-white/75 border border-[#101B35]/10 dark:border-white/12 hover:border-[#244B91] dark:hover:border-[#D6B46A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="resultsCatPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#244B91] -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Grid */}
        {filteredResults.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#121F3D] border border-[#101B35]/10 dark:border-white/10 p-12 text-center">
            <p className="text-[#101B35] dark:text-white font-semibold">
              No result sheets match that exact year &amp; category combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedYear('All');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#101B35] dark:bg-[#D6B46A] text-white dark:text-[#101B35] text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredResults.map((poster) => (
                <motion.article
                  key={poster.id}
                  layout
                  data-cursor="zoom"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  onClick={() => handleOpenPoster(poster)}
                  className="theme-surface group cursor-pointer rounded-3xl bg-white dark:bg-[#121F3D] border border-[#101B35]/10 dark:border-white/10 overflow-hidden shadow-[0_14px_40px_rgba(16,27,53,0.07)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.38)] hover:shadow-[0_24px_60px_rgba(16,27,53,0.14)] dark:hover:border-[#D6B46A]/45 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/4.6] overflow-hidden bg-[#101B35]/5 dark:bg-[#091124]">
                    <img
                      src={poster.src}
                      alt={poster.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between bg-gradient-to-b from-[#091124]/75 to-transparent">
                      <span className="rounded-lg bg-[#101B35]/90 text-[#D6B46A] border border-[#D6B46A]/45 px-2.5 py-1 text-xs font-bold">
                        {poster.year}
                      </span>
                      <span className="rounded-lg bg-white/95 text-[#101B35] px-2.5 py-1 text-[11px] font-semibold">
                        {poster.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#101B35]/88 text-white px-3 py-1.5 text-xs font-medium backdrop-blur-md group-hover:bg-[#D6B46A] group-hover:text-[#101B35] transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Inspect Sheet</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-display text-lg font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-snug">
                        {poster.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#202633]/75 dark:text-white/70">
                        {poster.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#101B35]/8 dark:border-white/10 grid grid-cols-2 gap-2">
                      {poster.highlights.map((h) => (
                        <div
                          key={`${poster.id}-${h.name}`}
                          className="rounded-xl bg-[#FAF9F6] dark:bg-[#0D1730] px-3 py-2 border border-[#101B35]/8 dark:border-white/10"
                        >
                          <div className="text-[11px] font-semibold text-[#244B91] dark:text-[#5D89DB] truncate">
                            {h.exam}
                          </div>
                          <div className="text-xs font-bold text-[#101B35] dark:text-white truncate mt-0.5">
                            {h.name} •{' '}
                            <span className="text-[#9E7827] dark:text-[#D6B46A]">{h.score}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
